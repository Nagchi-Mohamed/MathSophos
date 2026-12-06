"use client";

import { useEffect, useRef } from "react";
import { latexPreprocessor } from "@/lib/latex-preprocessor";
import { formatFicheHtmlText } from "@/lib/latex-repair";
import 'katex/dist/katex.min.css';

interface FicheContentRendererProps {
  content: string;
}

export function FicheContentRenderer({ content }: FicheContentRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const cleanText = formatFicheHtmlText(content || "");
  const rawContent = cleanText ? latexPreprocessor.normalizeLatex(cleanText) : '';

  const processedContent = rawContent
    ? rawContent
      // Fix HTML entities
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      // Convert LaTeX \includegraphics to HTML img tags
      .replace(/\\includegraphics(?:\[([^\]]*)\])?\{([^}]+)\}/g, (match: string, options: string, imagePath: string) => {
        let widthStyle = 'width: 100%;';
        if (options) {
          const widthMatch = options.match(/width\s*=\s*([\d.]+)\\linewidth/);
          if (widthMatch) {
            const percentage = parseFloat(widthMatch[1]) * 100;
            widthStyle = `width: ${percentage}%;`;
          }
        }
        return `<img src="${imagePath}" alt="Image" style="${widthStyle} height: auto; display: block; margin: 15px auto;" />`;
      })
      // Strip display math wrappers around arrays/tabulars
      .replace(/(?:\$\$|\\\[)\s*(\\begin\{(?:array|tabular)\}[\s\S]*?\\end\{(?:array|tabular)\})\s*(?:\$\$|\\\])/g, '$1')
      // Convert LaTeX arrays/tabulars to styled responsive HTML tables
      .replace(/\\begin\{(array|tabular)\}(?:\{.*?\})?([\s\S]*?)\\end\{\1\}/g, (match: string, env: string, tableContent: string) => {
        const rows = tableContent.split('\\\\').filter((r: string) => r.replace(/\\hline/g, '').trim());

        if (rows.length === 0) return match;

        const htmlRows = rows.map((row: string, rIdx: number) => {
          let cleanRow = row.replace(/\\hline/g, '').trim();
          if (!cleanRow) return '';
          const cols = cleanRow.split('&');
          const tag = rIdx === 0 && env === 'tabular' ? 'th' : 'td';
          return `<tr class="${rIdx === 0 && env === 'tabular' ? 'bg-primary/10 font-semibold' : 'even:bg-muted/30'}">` + cols.map((col: string) => {
            const cContent = col.trim();
            const finalContent = (env === 'array' && cContent) ? `$${cContent}$` : cContent;
            return `<${tag} style="border: 1px solid var(--border); padding: 8px 12px; text-align: center;">${finalContent}</${tag}>`;
          }).join('') + '</tr>';
        }).join('');

        return `<div style="overflow-x:auto; margin: 14px 0;"><table style="border-collapse: collapse; width: 100%; border: 1px solid var(--border); border-radius: 8px; overflow: hidden;"><tbody>${htmlRows}</tbody></table></div>`;
      })
    : '';

  useEffect(() => {
    if (!containerRef.current || !processedContent) return;

    const renderMath = async () => {
      try {
        const renderMathInElement = (await import('katex/dist/contrib/auto-render.min.js')).default;

        if (containerRef.current) {
          renderMathInElement(containerRef.current, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false },
              { left: '\\[', right: '\\]', display: true },
              { left: '\\(', right: '\\)', display: false }
            ],
            throwOnError: false,
            errorColor: '#cc0000',
            maxExpand: 10000,
            trust: true,
            strict: false,
          });
        }
      } catch (error) {
        console.error('Error rendering KaTeX:', error);
      }
    };

    const timer = setTimeout(renderMath, 30);
    return () => clearTimeout(timer);
  }, [processedContent]);

  return (
    <div
      ref={containerRef}
      className="fiche-content text-foreground [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_img]:rounded-lg [&_img]:border [&_img]:border-border"
      dangerouslySetInnerHTML={{ __html: processedContent }}
    />
  );
}
