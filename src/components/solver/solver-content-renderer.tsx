"use client";

import { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";
import rehypeKatex from "rehype-katex";
import { latexPreprocessor } from "@/lib/latex-preprocessor";
import { normalizeNagchiAnswerBlocks } from "@/lib/nagchi-answer-format";
import { cn } from "@/lib/utils";
import { MathFigure } from "@/components/text/math-figure";
import { VariationTable } from "@/components/text/variation-table";
import { convertVariationTablesToFences } from "@/lib/variation-table-parser";
import "katex/dist/katex.min.css";

interface SolverContentRendererProps {
  content: string;
}

/**
 * Solver Content Renderer
 * Renders AI solutions with Markdown and LaTeX support.
 * Uses ReactMarkdown with the same preprocessing as lessons but with a simpler,
 * chat-friendly visual style (no heavy section boxing).
 */
export function SolverContentRenderer({ content }: SolverContentRendererProps) {
  // Pre-process content to normalize delimiters
  const processedContent = useMemo(() => {
    if (!content) return "";
    const visibleContent = content
      .replace(/(?:<!--\s*)?\[\[(?:FIGURE_TRIGGER|FIGURE_REQUEST)\s*:[\s\S]*?\]\](?:\s*-->)?/gi, "")
      .replace(/\n{3,}/g, "\n\n");
    return convertVariationTablesToFences(
      normalizeNagchiAnswerBlocks(latexPreprocessor.normalizeDelimiters(visibleContent))
    );
  }, [content]);

  return (
    <div className="solver-content w-full overflow-hidden text-base text-slate-900 dark:text-slate-100">
      <ReactMarkdown
        remarkPlugins={[remarkMath, remarkGfm, remarkBreaks]}
        rehypePlugins={[rehypeRaw, rehypeKatex]}
        components={{
          // Custom components to match the chat/solver aesthetic
          p: ({ node, ...props }) => (
            <p
              className="mb-3 leading-relaxed text-slate-900 dark:text-slate-100"
              {...props}
            />
          ),

          ul: ({ node, ...props }) => (
            <ul
              className="list-disc pl-6 mb-3 space-y-1 text-slate-900 dark:text-slate-100"
              {...props}
            />
          ),

          ol: ({ node, ...props }) => (
            <ol
              className="list-decimal pl-6 mb-3 space-y-1 text-slate-900 dark:text-slate-100"
              {...props}
            />
          ),

          li: ({ node, ...props }) => <li className="" {...props} />,

          h1: ({ node, ...props }) => (
            <h1
              className="text-xl font-bold mb-3 mt-4 text-blue-800 dark:text-blue-200"
              {...props}
            />
          ),

          h2: ({ node, ...props }) => (
            <h2
              className="text-lg font-bold mb-2 mt-3 text-blue-800 dark:text-blue-200"
              {...props}
            />
          ),

          h3: ({ node, ...props }) => (
            <h3 className="text-base font-bold mb-2 mt-2" {...props} />
          ),

          blockquote: ({ node, ...props }) => (
            <blockquote
              className="border-l-4 border-primary/50 pl-4 py-1 my-3 bg-muted/50 rounded-r italic"
              {...props}
            />
          ),

          table: ({ node, ...props }) => (
            <div className="overflow-x-auto my-4 rounded-lg border border-border shadow-sm">
              <table className="min-w-full divide-y divide-border" {...props} />
            </div>
          ),

          th: ({ node, ...props }) => (
            <th
              className="px-4 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider bg-muted"
              {...props}
            />
          ),

          td: ({ node, ...props }) => (
            <td
              className="px-4 py-2 whitespace-nowrap text-sm border-t border-border"
              {...props}
            />
          ),

          code: ({ node, className, children, ...props }: any) => {
            const match = /language-(\w+)/.exec(className || "");
            const lang = match?.[1]?.toLowerCase();
            const rawCode = (Array.isArray(children) ? children.join("") : String(children ?? "")).replace(/\n$/, "");
            if (lang === "mathfigure" || lang === "figure") {
              return <MathFigure spec={rawCode} />;
            }
            if (lang === "variationtable") {
              return <VariationTable spec={rawCode} />;
            }
            const isInline = !match;
            return isInline ? (
              <code
                className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono text-primary"
                {...props}
              >
                {children}
              </code>
            ) : (
              <div className="relative rounded-lg overflow-hidden my-3 bg-muted/50 border border-border">
                <div className="absolute top-0 right-0 px-2 py-1 text-xs text-muted-foreground bg-muted border-b border-l rounded-bl">
                  {match?.[1] || "text"}
                </div>
                <pre className="p-4 overflow-x-auto">
                  <code
                    className={cn("text-sm font-mono", className)}
                    {...props}
                  >
                    {children}
                  </code>
                </pre>
              </div>
            );
          },

          pre: ({ node, children, ...props }: any) => {
            const childClass = String(node?.children?.[0]?.properties?.className || "");
            if (childClass.includes("language-mathfigure") || childClass.includes("language-figure") || childClass.includes("language-variationtable")) {
              return <>{children}</>;
            }
            return <pre {...props}>{children}</pre>;
          },

          a: ({ node, ...props }) => (
            <a
              className="text-blue-800 hover:underline font-medium dark:text-blue-200"
              {...props}
            />
          ),

          strong: ({ node, ...props }) => (
            <strong
              className="font-bold text-slate-900 dark:text-slate-100"
              {...props}
            />
          ),

          // Protect math blocks from translation
          span: ({ node, className, ...props }: any) => {
            if (className?.includes("katex")) {
              return (
                <span className={cn(className, "notranslate")} {...props} />
              );
            }
            return <span className={className} {...props} />;
          },
          div: ({ node, className, ...props }: any) => {
            if (className?.includes("katex")) {
              return (
                <div className={cn(className, "notranslate")} {...props} />
              );
            }
            if (className?.includes("nagchi-answer")) {
              return (
                <div
                  className={cn(
                    className,
                    "my-1.5 pl-1 text-[#1546b8] dark:text-sky-300 font-serif italic",
                    "[&_p]:text-[#1546b8] [&_p]:dark:text-sky-300 [&_p]:mb-1.5 [&_p]:leading-snug",
                    "[&_ul]:text-[#1546b8] [&_ul]:dark:text-sky-300 [&_ol]:text-[#1546b8] [&_ol]:dark:text-sky-300 [&_li]:mb-0.5",
                    "[&_strong]:text-[#1546b8] [&_strong]:dark:text-sky-200",
                    "[&_.katex]:text-[#1546b8] [&_.katex]:dark:text-sky-300 [&_.katex]:not-italic",
                    "[&_.katex-display]:my-1.5"
                  )}
                  {...props}
                />
              );
            }
            return <div className={className} {...props} />;
          },
        }}
      >
        {processedContent}
      </ReactMarkdown>
    </div>
  );
}
