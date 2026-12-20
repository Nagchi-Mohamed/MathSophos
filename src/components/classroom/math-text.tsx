"use client";

import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: "text"; value: string }
  | { kind: "inline"; value: string }
  | { kind: "display"; value: string };

function splitMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^\n$]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: "text", value: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      segments.push({ kind: "display", value: match[1].trim() });
    } else if (match[2] !== undefined) {
      segments.push({ kind: "inline", value: match[2].trim() });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: "text", value: input.slice(lastIndex) });
  }

  return segments;
}

export function MathText({ text, className }: MathTextProps) {
  const rendered = useMemo(() => {
    if (!text.includes("$")) return null;
    const segments = splitMathSegments(text);
    return segments.map((seg, idx) => {
      if (seg.kind === "text") {
        return <span key={idx}>{seg.value}</span>;
      }
      const html = katex.renderToString(seg.value, {
        displayMode: seg.kind === "display",
        throwOnError: false,
        strict: false,
        trust: false,
      });
      if (seg.kind === "display") {
        return (
          <span
            key={idx}
            className="block my-1.5 overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      return (
        <span
          key={idx}
          className="inline-block align-middle mx-0.5"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    });
  }, [text]);

  if (!rendered) {
    return <span className={className}>{text}</span>;
  }

  return <span className={className}>{rendered}</span>;
}
