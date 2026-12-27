"use client";

import { useMemo } from "react";
import katex from "katex";
import { latexPreprocessor } from "@/lib/latex-preprocessor";
import { formatFicheHtmlText } from "@/lib/latex-repair";
import { FICHE_KATEX_MACROS } from "@/lib/katex-macros";
import "katex/dist/katex.min.css";

interface FicheContentRendererProps {
  content: string;
}

const KNOWN_HTML_BLOCK_OR_TAG_RE =
  /<svg\b[\s\S]*?<\/svg>|<\/?(?:figure|figcaption|span|strong|em|u|b|i|code|br|p|div|table|thead|tbody|tr|th|td|ul|ol|li|img)\b[^>]*\/?>/gi;

const MATH_DELIMITER_RE =
  /\$\$([\s\S]*?)\$\$|\\\[([\s\S]*?)\\\]|\$([^$\n]+?)\$|\\\(([\s\S]*?)\\\)/g;

export function renderMathInFicheHtml(html: string): string {
  if (!html) return "";

  const protectedTags: string[] = [];
  const masked = html.replace(KNOWN_HTML_BLOCK_OR_TAG_RE, (tag) => {
    const idx = protectedTags.length;
    protectedTags.push(tag);
    return `__MS_HTML_TAG_${idx}__`;
  });

  const withKatex = masked.replace(
    MATH_DELIMITER_RE,
    (match, displayDollar, displayBracket, inlineDollar, inlineParen) => {
      const isDisplay =
        displayDollar !== undefined || displayBracket !== undefined;
      const expr = (
        displayDollar ??
        displayBracket ??
        inlineDollar ??
        inlineParen ??
        ""
      ).trim();
      if (!expr) return match;
      try {
        return katex.renderToString(expr, {
          displayMode: isDisplay,
          throwOnError: false,
          errorColor: "#cc0000",
          macros: FICHE_KATEX_MACROS,
          maxExpand: 10000,
          strict: false,
          trust: true,
        });
      } catch {
        return match;
      }
    }
  );

  return withKatex.replace(
    /__MS_HTML_TAG_(\d+)__/g,
    (_, idx) => protectedTags[Number(idx)] || ""
  );
}

export function FicheContentRenderer({ content }: FicheContentRendererProps) {
  const renderedHtml = useMemo(() => {
    const cleanText = formatFicheHtmlText(content || "");
    const rawContent = cleanText
      ? latexPreprocessor.normalizeLatex(cleanText)
      : "";

    if (!rawContent) return "";

    const preKatex = rawContent
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(
        /\\includegraphics(?:\[([^\]]*)\])?\{([^}]+)\}/g,
        (match: string, options: string, imagePath: string) => {
          let widthStyle = "width: 100%;";
          if (options) {
            const widthMatch = options.match(
              /width\s*=\s*([\d.]+)\\linewidth/
            );
            if (widthMatch) {
              const percentage = parseFloat(widthMatch[1]) * 100;
              widthStyle = `width: ${percentage}%;`;
            }
          }
          return `<img src="${imagePath}" alt="Image" style="${widthStyle} height: auto; display: block; margin: 10px auto;" />`;
        }
      )
      .replace(
        /(?:\$\$|\$|\\\[|\\\()\s*(\\begin\{(?:array|tabular)\}[\s\S]*?\\end\{(?:array|tabular)\})\s*(?:\$\$|\$|\\\]|\\\))/g,
        "$1"
      )
      .replace(
        /\\begin\{(array|tabular)\}(?:\{.*?\})?([\s\S]*?)\\end\{\1\}/g,
        (match: string, env: string, tableContent: string) => {
          const rows = tableContent
            .split("\\\\")
            .filter((r: string) => r.replace(/\\hline/g, "").trim());

          if (rows.length === 0) return match;

          const htmlRows = rows
            .map((row: string, rIdx: number) => {
              const cleanRow = row.replace(/\\hline/g, "").trim();
              if (!cleanRow) return "";
              const cols = cleanRow.split("&");
              const tag = rIdx === 0 && env === "tabular" ? "th" : "td";
              return (
                `<tr class="${
                  rIdx === 0 && env === "tabular"
                    ? "bg-primary/10 font-semibold"
                    : "even:bg-muted/30"
                }">` +
                cols
                  .map((col: string) => {
                    const cContent = col.trim();
                    const finalContent =
                      env === "array" && cContent ? `$${cContent}$` : cContent;
                    return `<${tag} style="border: 1px solid var(--border); padding: 4px 8px; text-align: center;">${finalContent}</${tag}>`;
                  })
                  .join("") +
                "</tr>"
              );
            })
            .join("");

          return `<div class="fiche-inline-table-wrap" style="overflow: visible; max-width: 100%; margin: 6px 0;"><table style="border-collapse: collapse; width: 100%; table-layout: auto; border: 1px solid var(--border); border-radius: 6px; overflow: hidden;"><tbody>${htmlRows}</tbody></table></div>`;
        }
      );

    return renderMathInFicheHtml(preKatex);
  }, [content]);

  return (
    <div
      data-katex-done="true"
      className="fiche-content text-foreground [&_p]:mb-1.5 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4 [&_img]:rounded-lg [&_img]:border [&_img]:border-border"
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
}
