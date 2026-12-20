"use client";

import { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import rehypeKatex from "rehype-katex";
import { latexPreprocessor } from "@/lib/latex-preprocessor";
import { FICHE_KATEX_MACROS } from "@/lib/katex-macros";
import { cn } from "@/lib/utils";
import "katex/dist/katex.min.css";

interface SuperieurMathTextProps {
  content: string;
  className?: string;
}

/**
 * Lightweight, strict KaTeX + Markdown renderer for Supérieur reference entries,
 * exercises, hints, and proofs (zero heavy section boxing).
 */
export function SuperieurMathText({ content, className }: SuperieurMathTextProps) {
  const normalized = useMemo(() => {
    if (!content) return "";
    return latexPreprocessor.normalizeDelimiters(content);
  }, [content]);

  return (
    <div className={cn("superieur-math leading-relaxed break-words [&_.katex-display]:overflow-x-auto [&_.katex-display]:py-1", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath, remarkBreaks]}
        rehypePlugins={[
          [
            rehypeKatex,
            {
              strict: false,
              throwOnError: false,
              macros: {
                "\\implies": "\\Rightarrow",
                "\\iff": "\\Leftrightarrow",
                ...FICHE_KATEX_MACROS,
              },
            },
          ],
        ]}
        components={{
          p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
          ul: ({ node, ...props }) => <ul className="list-disc pl-5 mb-2 space-y-1" {...props} />,
          ol: ({ node, ...props }) => <ol className="list-decimal pl-5 mb-2 space-y-1" {...props} />,
          strong: ({ node, ...props }) => <strong className="font-semibold text-foreground" {...props} />,
          span: ({ node, className: spanClass, ...props }: any) => (
            <span className={spanClass?.includes("katex") ? cn(spanClass, "notranslate") : spanClass} {...props} />
          ),
        }}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
}
