"use client";

import React, { useMemo } from "react";
import {
  MathFigureSpec,
  renderMathFigureSvg,
  tryParseMathFigureSpec,
} from "@/lib/math-figure-svg";

interface MathFigureProps {
  spec: MathFigureSpec | string;
  className?: string;
}

export function MathFigure({ spec, className = "" }: MathFigureProps) {
  const parsed = useMemo(
    () => (typeof spec === "string" ? tryParseMathFigureSpec(spec) : spec),
    [spec]
  );

  const svgHtml = useMemo(
    () => (parsed ? renderMathFigureSvg(parsed) : null),
    [parsed]
  );

  if (!svgHtml || !parsed) {
    return null;
  }

  return (
    <figure
      className={`my-5 flex flex-col items-center justify-center break-inside-avoid ${className}`}
    >
      <div
        className="w-full flex justify-center"
        dangerouslySetInnerHTML={{ __html: svgHtml }}
      />
      {parsed.caption && (
        <figcaption className="mt-2 text-xs md:text-sm text-center text-muted-foreground italic max-w-xl">
          {parsed.caption}
        </figcaption>
      )}
    </figure>
  );
}
