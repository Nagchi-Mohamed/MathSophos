import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer-core";
import { getPuppeteerOptions } from "@/lib/puppeteer-config";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export const maxDuration = 60; // Set max execution time to 60s for Vercel
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const ficheId = searchParams.get("id");

  if (!ficheId) {
    return new NextResponse("Missing fiche ID", { status: 400 });
  }

  const session = await auth();
  if (!session?.user) {
    const fiche = await prisma.pedagogicalSheet.findUnique({
      where: { id: ficheId },
      select: { isPublic: true },
    });
    if (!fiche?.isPublic) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
  }

  // Construct absolute origin using forwarded headers first on Vercel
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const protocol =
    req.headers.get("x-forwarded-proto") ||
    (process.env.NODE_ENV === "development" ? "http" : "https");
  const origin = `${protocol}://${host}`;

  const customizationKeys = [
    "teacherName",
    "schoolName",
    "schoolYear",
    "subject",
    "textbook",
    "gradeLevel",
    "stream",
    "semester",
    "lessonTitle",
    "duration",
  ] as const;
  const customizationParams = new URLSearchParams();
  customizationKeys.forEach((key) => {
    if (searchParams.has(key)) {
      customizationParams.set(key, searchParams.get(key) || "");
    }
  });
  const url = `${origin}/print/fiche/${ficheId}${customizationParams.size ? `?${customizationParams.toString()}` : ""}`;

  let browser;

  try {
    const options = await getPuppeteerOptions();
    browser = await puppeteer.launch(options);

    const page = await browser.newPage();

    await page.setViewport({ width: 1200, height: 1600, deviceScaleFactor: 2 });

    // Forward cookies safely via `url` (avoids Chromium ProtocolError when setting `domain` on `__Host-` cookies)
    if (host) {
      for (const c of req.cookies.getAll()) {
        try {
          await page.setCookie({
            name: c.name,
            value: c.value,
            url: origin,
            path: "/",
          });
        } catch {
          // /print/* routes are public in middleware, so non-essential cookies can be skipped safely
        }
      }
    }

    await page.emulateMediaFeatures([
      { name: "prefers-color-scheme", value: "light" },
    ]);
    await page.emulateMediaType("print");

    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });

    await page.evaluate(async () => {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      document.body.classList.remove("dark");
      document.body.classList.add("light");

      const root = document.querySelector(
        ".fiche-document-root",
      ) as HTMLElement | null;
      if (root) {
        root.style.setProperty("background", "#ffffff", "important");
        root.style.setProperty("color", "#111111", "important");
        root.querySelectorAll(".katex, .katex *").forEach((element) => {
          (element as HTMLElement).style.setProperty(
            "color",
            "#111111",
            "important",
          );
        });
      }

      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });
    });

    await page
      .waitForFunction(
        () => {
          const root = document.querySelector(".fiche-document-root");
          if (!root || !root.querySelector(".a4-page-sheet")) {
            return false;
          }
          if (root.getAttribute("data-pagination-done") === "false") {
            return false;
          }
          if (
            document.querySelectorAll('.fiche-document-root [data-katex-done="false"]')
              .length > 0
          ) {
            return false;
          }
          const elements = Array.from(
            document.querySelectorAll(".fiche-document-root .katex"),
          );
          if (elements.length === 0) return true;
          return elements.every((element) => {
            const style = getComputedStyle(element);
            return style.visibility !== "hidden" && Number(style.opacity) > 0;
          });
        },
        { timeout: 10000 },
      )
      .catch(() => undefined);

    const pdfBuffer = await page.pdf({
      preferCSSPageSize: true,
      printBackground: true,
      margin: {
        top: "0px",
        bottom: "0px",
        left: "0px",
        right: "0px",
      },
    });

    await browser.close();

    return new NextResponse(Buffer.from(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="fiche-${ficheId}.pdf"`,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("PDF Generation Error:", message, error);
    if (browser) await browser.close().catch(() => {});
    return NextResponse.json(
      { error: "Failed to generate PDF", details: message },
      { status: 500 },
    );
  }
}
