import "@/app/globals.css";
import { Inter, Tinos, Gelasio } from "next/font/google";
import { Metadata } from "next";
// import { MathJaxRegistry } from "@/components/mathjax-registry"

const inter = Inter({ subsets: ["latin"] });
const tinos = Tinos({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-devoir-serif",
  display: "swap",
});
const gelasio = Gelasio({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-devoir-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NAGCHI ACADEMY — Impression PDF",
  robots: "noindex, nofollow",
};

export default function PrintLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${inter.className} ${tinos.variable} ${gelasio.variable} min-h-screen bg-white text-black`}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          html,
          body {
            background: #ffffff !important;
            color: #111111 !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          body > header {
            display: none !important;
          }

          body > div {
            min-height: 0 !important;
          }

          .fiche-document-root {
            background: #ffffff !important;
            color: #111111 !important;
          }

          .fiche-document-root .katex,
          .fiche-document-root .katex * {
            color: #111111 !important;
          }

          @page {
            size: A4;
            margin: 0;
          }

          /* Crisp Solver-AI-grade A4 sheet preview + double cadre for Lessons, Chapters & Series */
          @media screen {
            body:has(.print-sheet-shell) {
              background: #e2e8f0 !important;
              padding: 16px 0 32px !important;
            }
            #pdf-border-red,
            #pdf-border-black {
              display: none !important;
            }
            .print-sheet-shell {
              width: 210mm;
              max-width: 210mm;
              min-height: 297mm;
              margin: 0 auto;
              background: #ffffff;
              box-shadow: 0 10px 30px rgba(15, 23, 42, 0.2);
              position: relative;
              overflow-x: hidden;
              text-rendering: geometricPrecision;
              -webkit-font-smoothing: antialiased;
            }
            .print-sheet-shell::before {
              content: "";
              position: absolute;
              inset: 2.5mm;
              border: 0.9pt solid #dc2626;
              pointer-events: none;
              z-index: 50;
            }
            .print-sheet-shell::after {
              content: "";
              position: absolute;
              inset: 5mm;
              border: 0.9pt solid #000000;
              pointer-events: none;
              z-index: 51;
            }
            .print-sheet-table {
              width: 100%;
              border-collapse: collapse;
              table-layout: fixed;
            }
            .print-sheet-spacer-top,
            .print-sheet-spacer-bottom {
              height: 0;
            }
            .print-sheet-cell {
              padding: 11mm 11mm 12mm 11mm;
              vertical-align: top;
              overflow-wrap: break-word;
            }
          }

          @media print {
            * {
              print-color-adjust: exact !important;
              -webkit-print-color-adjust: exact !important;
              box-sizing: border-box;
            }

            html, body {
              margin: 0 !important;
              padding: 0 !important;
              background-color: white !important;
              color: #111111 !important;
              overflow: visible !important;
              overflow-x: visible !important;
              overflow-y: visible !important;
              max-width: none !important;
              text-rendering: geometricPrecision;
              -webkit-font-smoothing: antialiased;
            }

            html:not(:has(.fiche-document-root)):not(:has(.devoir-document-root)),
            body:not(:has(.fiche-document-root)):not(:has(.devoir-document-root)) {
              width: 210mm;
              min-height: 297mm;
            }

            .fiche-document-root,
            .fiche-document-root .katex,
            .fiche-document-root .katex * {
              color: #111111 !important;
            }

            /* Legacy fallback padding ONLY when page doesn't render .print-sheet-shell */
            body:not(:has(.fiche-document-root)):not(:has(.devoir-document-root)):not(:has(.print-sheet-shell)) {
              padding: 11mm !important;
              position: relative;
            }

            .print-sheet-shell {
              width: 210mm;
              max-width: 210mm;
              margin: 0;
              padding: 0;
              background: #ffffff;
              box-shadow: none;
              overflow: visible;
            }
            .print-sheet-table {
              width: 100%;
              border-collapse: collapse;
              table-layout: fixed;
            }
            .print-sheet-table thead {
              display: table-header-group;
            }
            .print-sheet-table tfoot {
              display: table-footer-group;
            }
            .print-sheet-spacer-top {
              height: 11mm;
            }
            .print-sheet-spacer-bottom {
              height: 11mm;
            }
            .print-sheet-cell {
              padding: 0 11mm;
              vertical-align: top;
              overflow-wrap: break-word;
            }

            body:has(.devoir-document-root) #pdf-border-red,
            body:has(.devoir-document-root) #pdf-border-black,
            body:has(.fiche-document-root) #pdf-border-red,
            body:has(.fiche-document-root) #pdf-border-black {
              display: none !important;
            }

            /* Crisp Solver-AI Red Outer Cadre: 2.5mm from A4 edge */
            #pdf-border-red {
              display: block !important;
              position: fixed;
              top: 2.5mm;
              left: 2.5mm;
              right: 2.5mm;
              bottom: 2.5mm;
              border: 0.9pt solid #dc2626;
              z-index: 9999;
              pointer-events: none;
            }

            /* Crisp Solver-AI Black Inner Cadre: 5mm from A4 edge */
            #pdf-border-black {
              display: block !important;
              position: fixed;
              top: 5mm;
              left: 5mm;
              right: 5mm;
              bottom: 5mm;
              border: 0.9pt solid #000000;
              z-index: 9998;
              pointer-events: none;
            }

            /* Prevent splitting of important elements (never lock outer multi-page layout tables!) */
            img, figure, .break-inside-avoid, .katex-display,
            table:not(.devoir-layout-table):not(.print-sheet-table) {
              page-break-inside: avoid !important;
              break-inside: avoid !important;
            }

            /* Hide header/footer generated by browser */
            @page {
              margin: 0;
            }
          }
        `,
        }}
      />
      {/* Bundled katex@0.16.25 CSS is already imported via globals.css; only keep matching auto-render fallback */}
      <script
        defer
        src="https://cdn.jsdelivr.net/npm/katex@0.16.25/dist/katex.min.js"
        crossOrigin="anonymous"
      ></script>
      <script
        defer
        src="https://cdn.jsdelivr.net/npm/katex@0.16.25/dist/contrib/auto-render.min.js"
        crossOrigin="anonymous"
      ></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
          document.addEventListener("DOMContentLoaded", function() {
            if (window.renderMathInElement) {
              renderMathInElement(document.body, {
                delimiters: [
                  {left: '$$', right: '$$', display: true},
                  {left: '$', right: '$', display: false},
                  {left: '\\\\(', right: '\\\\)', display: false},
                  {left: '\\\\[', right: '\\\\]', display: true}
                ],
                throwOnError : false
              });
            } else {
               // Fallback if DOMContentLoaded fired before script loaded
               window.onload = function() {
                  if (window.renderMathInElement) {
                    renderMathInElement(document.body, {
                      delimiters: [
                         {left: '$$', right: '$$', display: true},
                         {left: '$', right: '$', display: false},
                         {left: '\\\\(', right: '\\\\)', display: false},
                         {left: '\\\\[', right: '\\\\]', display: true}
                      ],
                      throwOnError : false
                    });
                  }
               }
            }
          });
        `,
        }}
      />
      <div id="pdf-border-red"></div>
      <div id="pdf-border-black"></div>
      {children}
    </div>
  );
}
