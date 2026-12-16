"use client";

import React from "react";
import { ExampleBlock as ExampleBlockType } from "@/types/textbook";
import MarkdownRenderer from "@/components/markdown-renderer";
import { Lightbulb, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ExampleBlockProps {
  block: ExampleBlockType;
  children?: React.ReactNode;
}

export function ExampleBlock({ block, children }: ExampleBlockProps) {
  return (
    <div className="my-6 rounded-xl border border-amber-300 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 shadow-sm overflow-hidden transition-all break-inside-avoid">
      <div className="bg-amber-100/70 dark:bg-amber-900/40 px-5 py-2.5 border-b border-amber-200 dark:border-amber-900/60 flex items-center justify-between">
        <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-bold text-sm tracking-wide uppercase">
          <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>EXEMPLE {block.number ? `${block.number}` : ""}</span>
          {block.title && (
            <span className="font-semibold text-amber-800 dark:text-amber-300 normal-case flex items-center gap-1">
              <span>—</span>
              <MarkdownRenderer
                content={block.title}
                className="inline [&>p]:inline"
              />
            </span>
          )}
        </div>
      </div>
      <div className="p-5 text-foreground/90 leading-relaxed font-serif text-base md:text-lg relative clearfix">
        {children ?? <MarkdownRenderer content={block.problem} />}
      </div>

      {(block.hints?.length || block.solution) && (
        <div className="border-t border-amber-200/80 dark:border-amber-900/40 bg-amber-50/20 dark:bg-amber-950/10 p-4">
          <div className="flex flex-wrap gap-2">
            {block.hints && block.hints.length > 0 && (
              <details className="group">
                <summary className="flex list-none cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100/60 dark:text-amber-300 dark:hover:bg-amber-900/40 [&::-webkit-details-marker]:hidden">
                  <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                  Voir les indications
                </summary>
                <div className="mt-3 p-4 rounded-lg bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/50 text-slate-900 dark:text-slate-100 font-serif text-sm md:text-base">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2">
                    Indications :
                  </p>
                  <ol className="list-decimal pl-5 space-y-2">
                    {block.hints.map((hint, index) => (
                      <li key={index}>
                        <MarkdownRenderer content={hint} />
                      </li>
                    ))}
                  </ol>
                </div>
              </details>
            )}
            {block.solution && (
              <details className="group">
                <summary className="flex list-none cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100/60 dark:text-amber-300 dark:hover:bg-amber-900/40 [&::-webkit-details-marker]:hidden">
                  <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                  Voir la solution de l'exemple
                </summary>
                <div className="mt-3 p-4 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-amber-200/80 dark:border-amber-800/50 text-slate-900 dark:text-slate-100 font-serif text-sm md:text-base shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2">
                    Solution :
                  </p>
                  <MarkdownRenderer content={block.solution} />
                </div>
              </details>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
