"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import katex from "katex";
import { FICHE_KATEX_MACROS } from "@/lib/katex-macros";
import {
  tryParseVariationTable,
  VariationArrowKind,
  VariationTableData,
  VariationVertPos,
} from "@/lib/variation-table-parser";

function InlineKatex({ latex, className = "" }: { latex: string; className?: string }) {
  const html = useMemo(() => {
    const src = String(latex || "").trim();
    if (!src) return "";
    try {
      return katex.renderToString(src, {
        displayMode: false,
        throwOnError: false,
        strict: false,
        macros: FICHE_KATEX_MACROS,
      });
    } catch {
      return src;
    }
  }, [latex]);

  if (!html) return null;
  return (
    <span
      className={`notranslate tabular-nums ${className}`}
      translate="no"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function posToFrac(pos: VariationVertPos | undefined, fallback: number): number {
  if (pos === "top") return 0.22;
  if (pos === "bot") return 0.78;
  if (pos === "mid") return 0.5;
  return fallback;
}

/**
 * Aspect-locked SVG slope vector measured via ResizeObserver so arrowheads NEVER stretch
 * on wide desktop intervals or narrow compact PDF columns, and anchor precisely to node heights.
 */
function SlopeArrow({
  kind,
  startPos,
  endPos,
  compact = false,
  light = false,
}: {
  kind: VariationArrowKind;
  startPos?: VariationVertPos;
  endPos?: VariationVertPos;
  compact?: boolean;
  light?: boolean;
}) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({
    w: compact ? 104 : 140,
    h: compact ? 72 : 98,
  });

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 8 && rect.height > 8) {
        setSize((prev) =>
          Math.abs(prev.w - rect.width) < 1 && Math.abs(prev.h - rect.height) < 1
            ? prev
            : { w: rect.width, h: rect.height }
        );
      }
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (kind === "none") return <div ref={boxRef} className="w-full h-full" />;

  const isUp = kind === "up";
  const isFlat = kind === "flat";
  const strokeClass = isUp
    ? light
      ? "stroke-emerald-700"
      : "stroke-emerald-600 dark:stroke-emerald-400"
    : isFlat
      ? light
        ? "stroke-amber-700"
        : "stroke-amber-600 dark:stroke-amber-400"
      : light
        ? "stroke-rose-700"
        : "stroke-rose-600 dark:stroke-rose-400";
  const fillClass = isUp
    ? light
      ? "fill-emerald-700"
      : "fill-emerald-600 dark:fill-emerald-400"
    : isFlat
      ? light
        ? "fill-amber-700"
        : "fill-amber-600 dark:fill-amber-400"
      : light
        ? "fill-rose-700"
        : "fill-rose-600 dark:fill-rose-400";

  const { w, h } = size;
  const padX = Math.max(8, Math.min(14, w * 0.08));
  const x1 = padX;
  const x2 = w - padX;
  const y1 = h * posToFrac(startPos, isUp ? 0.78 : isFlat ? 0.5 : 0.22);
  const y2 = h * posToFrac(endPos, isUp ? 0.22 : isFlat ? 0.5 : 0.78);

  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLen = compact ? 8 : 9.5;
  const spread = Math.PI / 6.5;
  const ax1 = x2 - headLen * Math.cos(angle - spread);
  const ay1 = y2 - headLen * Math.sin(angle - spread);
  const ax2 = x2 - headLen * Math.cos(angle + spread);
  const ay2 = y2 - headLen * Math.sin(angle + spread);
  // Shorten line slightly so rounded stroke cap never pokes past arrow tip
  const lx2 = x2 - (headLen * 0.55) * Math.cos(angle);
  const ly2 = y2 - (headLen * 0.55) * Math.sin(angle);

  return (
    <div ref={boxRef} className="w-full h-full">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-full block overflow-visible"
        aria-hidden="true"
      >
        <line
          x1={x1}
          y1={y1}
          x2={lx2}
          y2={ly2}
          strokeWidth={compact ? 1.8 : 2.15}
          strokeLinecap="round"
          className={strokeClass}
        />
        <polygon
          points={`${x2.toFixed(1)},${y2.toFixed(1)} ${ax1.toFixed(1)},${ay1.toFixed(1)} ${ax2.toFixed(1)},${ay2.toFixed(1)}`}
          className={fillClass}
        />
      </svg>
    </div>
  );
}

function DoubleBarGuide({
  title = "Valeur interdite / Asymptote verticale",
  light = false,
}: {
  title?: string;
  light?: boolean;
}) {
  const barCls = light ? "bg-slate-600" : "bg-slate-500/80 dark:bg-slate-400/85";
  return (
    <span
      title={title}
      aria-label={title}
      className="inline-flex h-full items-stretch justify-center gap-[5px]"
    >
      <span className={`w-[1.5px] ${barCls}`} />
      <span className={`w-[1.5px] ${barCls}`} />
    </span>
  );
}

function SingleBarGuide({ light = false }: { light?: boolean }) {
  const barCls = light ? "bg-slate-400" : "bg-slate-400/65 dark:bg-slate-500/65";
  return (
    <span aria-hidden="true" className="inline-flex h-full items-stretch justify-center">
      <span className={`w-[1px] ${barCls}`} />
    </span>
  );
}

function posAlignClass(pos?: VariationVertPos): string {
  if (pos === "top") return "items-start pt-1.5";
  if (pos === "bot") return "items-end pb-1.5";
  return "items-center";
}

interface VariationTableProps {
  spec: VariationTableData | string;
  compact?: boolean;
  /** Force crisp light academic paper palette (used inside white A4 print/PDF previews). */
  theme?: "auto" | "light";
  className?: string;
}

export function VariationTable({
  spec,
  compact = false,
  theme = "auto",
  className = "",
}: VariationTableProps) {
  const data = useMemo(() => tryParseVariationTable(spec), [spec]);
  const [hoverCol, setHoverCol] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [fade, setFade] = useState<{ left: boolean; right: boolean }>({ left: false, right: false });
  const light = theme === "light";

  const updateFade = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const left = el.scrollLeft > 2;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    setFade((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
  }, []);

  useEffect(() => {
    updateFade();
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateFade);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateFade, data]);

  if (!data || data.nodes.length < 2) return null;

  const N = data.nodes.length;
  const colWidths: string[] = [compact ? "minmax(60px, 76px)" : "minmax(84px, 100px)"];
  for (let i = 0; i < N; i++) {
    const node = data.nodes[i];
    const hasBothLimits = node.isDiscontinuity && Boolean(node.leftVal) && Boolean(node.rightVal);
    if (compact) {
      colWidths.push(hasBothLimits ? "minmax(78px, auto)" : "minmax(42px, auto)");
    } else {
      colWidths.push(hasBothLimits ? "minmax(112px, auto)" : "minmax(62px, auto)");
    }
    if (i < N - 1) {
      colWidths.push(compact ? "minmax(48px, 1fr)" : "minmax(72px, 1fr)");
    }
  }
  const gridTemplateColumns = colWidths.join(" ");

  const isHighlighted = (trackIdx: number) => !light && hoverCol !== null && hoverCol === trackIdx;
  const colHoverCls = (trackIdx: number) =>
    isHighlighted(trackIdx)
      ? "bg-sky-500/[0.08] dark:bg-sky-400/[0.09] transition-colors duration-150"
      : "transition-colors duration-150";

  const surfaceCls = light
    ? "border border-slate-400 bg-white text-slate-900 shadow-none rounded-lg"
    : "border border-slate-300/80 dark:border-white/10 bg-gradient-to-b from-slate-50/95 to-white dark:from-[#141c24] dark:to-[#1c2532] shadow-sm dark:shadow-[0_8px_28px_rgba(0,0,0,0.32)] rounded-[14px] print:rounded-md print:border-slate-500 print:shadow-none print:bg-none print:bg-white";
  const borderLineCls = light ? "border-slate-300" : "border-slate-300/80 dark:border-white/10";
  const stickyHeaderCls = light
    ? "border-r border-slate-400 bg-slate-100 text-slate-800"
    : "border-r border-slate-300/90 dark:border-white/15 bg-slate-100/95 dark:bg-[#1a2430]/95 text-slate-600 dark:text-slate-300 print:bg-slate-100 print:text-slate-800";
  const nodeTextCls = light ? "text-slate-900" : "text-slate-900 dark:text-slate-100 print:text-slate-900";

  return (
    <div
      role="region"
      aria-label={data.ariaSummary}
      className={`my-3.5 mx-auto w-full max-w-full relative break-inside-avoid ${className}`}
    >
      <span className="sr-only">{data.ariaSummary}</span>

      {/* Dynamic scroll fade masks when table overflows horizontally */}
      {fade.left && (
        <div
          className={`pointer-events-none absolute inset-y-0 left-0 w-5 z-20 print:hidden ${
            light
              ? "rounded-l-lg bg-gradient-to-r from-white/90 to-transparent"
              : "rounded-l-[14px] bg-gradient-to-r from-white/85 dark:from-[#141c24]/90 to-transparent"
          }`}
        />
      )}
      {fade.right && (
        <div
          className={`pointer-events-none absolute inset-y-0 right-0 w-6 z-20 print:hidden ${
            light
              ? "rounded-r-lg bg-gradient-to-l from-white/90 to-transparent"
              : "rounded-r-[14px] bg-gradient-to-l from-white/85 dark:from-[#141c24]/90 to-transparent"
          }`}
        />
      )}

      <div
        ref={scrollRef}
        onScroll={updateFade}
        className={`w-full overflow-x-auto ${surfaceCls} ${compact ? "text-[0.82em]" : "text-[0.92em]"}`}
      >
        <div className="grid w-full min-w-max" style={{ gridTemplateColumns }}>
          {/* ================= ROW 1: x (Domain & Critical Points) ================= */}
          <div
            className={`sticky left-0 z-10 flex items-center justify-center border-b ${borderLineCls} ${stickyHeaderCls} font-semibold ${
              compact ? "py-1.5 px-2" : "py-3 px-3"
            }`}
          >
            <InlineKatex latex={data.xLabelLatex} />
          </div>

          {data.nodes.map((node, i) => {
            const nodeTrack = 1 + i * 2;
            const intTrack = nodeTrack + 1;
            return (
              <React.Fragment key={`x-${i}`}>
                <div
                  onMouseEnter={() => setHoverCol(nodeTrack)}
                  onMouseLeave={() => setHoverCol(null)}
                  className={`flex items-center justify-center border-b ${borderLineCls} ${nodeTextCls} font-semibold ${
                    compact ? "py-1.5 px-2" : "py-3 px-2.5"
                  } ${colHoverCls(nodeTrack)}`}
                >
                  <InlineKatex latex={node.xLatex} />
                </div>
                {i < N - 1 && (
                  <div
                    onMouseEnter={() => setHoverCol(intTrack)}
                    onMouseLeave={() => setHoverCol(null)}
                    className={`border-b ${borderLineCls} ${colHoverCls(intTrack)}`}
                  />
                )}
              </React.Fragment>
            );
          })}

          {/* ================= SIGN ROWS (f'(x), factors, position, etc.) ================= */}
          {data.signRows.map((sRow, rIdx) => {
            const isLastRow = !data.hasVariationRow && rIdx === data.signRows.length - 1;
            const rowBorder = isLastRow ? "" : `border-b ${borderLineCls}`;
            return (
              <React.Fragment key={`srow-${rIdx}`}>
                <div
                  className={`sticky left-0 z-10 flex items-center justify-center ${rowBorder} ${stickyHeaderCls} font-medium ${
                    compact ? "py-1.5 px-2" : "py-2.5 px-3"
                  }`}
                >
                  <InlineKatex latex={sRow.labelLatex} />
                </div>

                {data.nodes.map((_node, i) => {
                  const nodeTrack = 1 + i * 2;
                  const intTrack = nodeTrack + 1;
                  const mk = sRow.nodeMarkers[i];
                  const sign = i < N - 1 ? sRow.intervalSigns[i] : "";
                  const isPos = sign === "+";
                  const isNeg = sign === "-";
                  const isZeroInt = sign === "0";
                  const intTint = isPos
                    ? light
                      ? "bg-emerald-50/70"
                      : "bg-emerald-500/[0.06] dark:bg-emerald-400/[0.07]"
                    : isNeg
                      ? light
                        ? "bg-rose-50/70"
                        : "bg-rose-500/[0.06] dark:bg-rose-400/[0.07]"
                      : isZeroInt
                        ? light
                          ? "bg-amber-50/80"
                          : "bg-amber-400/[0.08]"
                        : "";

                  return (
                    <React.Fragment key={`s-${rIdx}-${i}`}>
                      <div
                        onMouseEnter={() => setHoverCol(nodeTrack)}
                        onMouseLeave={() => setHoverCol(null)}
                        className={`flex items-stretch justify-center ${rowBorder} ${
                          compact ? "min-h-[30px] px-1" : "min-h-[42px] px-2"
                        } ${colHoverCls(nodeTrack)}`}
                      >
                        {mk === "||" ? (
                          <DoubleBarGuide light={light} />
                        ) : mk === "|" ? (
                          <SingleBarGuide light={light} />
                        ) : mk === "0" ? (
                          <span
                            className={`self-center inline-flex items-center justify-center rounded-full font-bold leading-none px-2 py-1 text-[0.88em] ${
                              light
                                ? "border border-amber-500/60 bg-amber-50 text-amber-900"
                                : "border border-amber-500/40 bg-amber-100/90 text-amber-800 dark:border-amber-400/35 dark:bg-amber-400/15 dark:text-amber-300"
                            }`}
                          >
                            0
                          </span>
                        ) : mk ? (
                          <span className={`self-center ${nodeTextCls}`}>
                            <InlineKatex latex={mk} />
                          </span>
                        ) : null}
                      </div>

                      {i < N - 1 && (
                        <div
                          onMouseEnter={() => setHoverCol(intTrack)}
                          onMouseLeave={() => setHoverCol(null)}
                          className={`flex items-center justify-center text-center ${rowBorder} ${intTint} ${
                            isHighlighted(intTrack) ? "ring-1 ring-inset ring-sky-400/30" : ""
                          } ${compact ? "py-1 px-1" : "py-2 px-2"}`}
                        >
                          {isPos ? (
                            <span
                              className={`font-bold text-[1.12em] leading-none ${
                                light ? "text-emerald-700" : "text-emerald-700 dark:text-emerald-400"
                              }`}
                            >
                              +
                            </span>
                          ) : isNeg ? (
                            <span
                              className={`font-bold text-[1.18em] leading-none ${
                                light ? "text-rose-700" : "text-rose-700 dark:text-rose-400"
                              }`}
                            >
                              −
                            </span>
                          ) : isZeroInt ? (
                            <span
                              className={`inline-flex items-center justify-center rounded-full font-bold leading-none px-2 py-0.5 text-[0.86em] ${
                                light
                                  ? "border border-amber-500/60 bg-amber-50 text-amber-900"
                                  : "border border-amber-500/40 bg-amber-100/90 text-amber-800 dark:border-amber-400/35 dark:bg-amber-400/15 dark:text-amber-300"
                              }`}
                            >
                              0
                            </span>
                          ) : sign ? (
                            <span className={`text-[0.88em] leading-snug ${nodeTextCls}`}>
                              <InlineKatex latex={sign} />
                            </span>
                          ) : null}
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </React.Fragment>
            );
          })}

          {/* ================= VARIATION ROW (f(x) with aspect-locked SVG arrows) ================= */}
          {data.hasVariationRow && (
            <>
              <div
                className={`sticky left-0 z-10 flex items-center justify-center ${stickyHeaderCls} font-semibold ${
                  compact ? "py-2 px-2" : "py-3.5 px-3"
                }`}
              >
                <InlineKatex latex={data.variationLabelLatex || "f(x)"} />
              </div>

              {data.nodes.map((node, i) => {
                const nodeTrack = 1 + i * 2;
                const intTrack = nodeTrack + 1;
                const interval = i < N - 1 ? data.intervals[i] : null;
                const nextNode = i < N - 1 ? data.nodes[i + 1] : null;
                const intTint =
                  interval?.arrow === "up"
                    ? light
                      ? "bg-emerald-50/40"
                      : "bg-emerald-500/[0.04] dark:bg-emerald-400/[0.05]"
                    : interval?.arrow === "down"
                      ? light
                        ? "bg-rose-50/40"
                        : "bg-rose-500/[0.04] dark:bg-rose-400/[0.05]"
                      : "";
                const extremumBadgeCls = node.isLocalMax
                  ? light
                    ? "rounded-md px-1.5 py-0.5 bg-emerald-50 border border-emerald-400/60 text-emerald-900"
                    : "rounded-lg px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 dark:bg-emerald-400/12 dark:border-emerald-400/30 dark:text-emerald-200"
                  : node.isLocalMin
                    ? light
                      ? "rounded-md px-1.5 py-0.5 bg-rose-50 border border-rose-400/60 text-rose-900"
                      : "rounded-lg px-2 py-0.5 bg-rose-500/10 border border-rose-500/25 text-rose-800 dark:bg-rose-400/12 dark:border-rose-400/30 dark:text-rose-200"
                    : `px-1 py-0.5 ${nodeTextCls}`;

                const rowHeight = compact ? "min-h-[78px]" : "min-h-[108px]";

                return (
                  <React.Fragment key={`v-${i}`}>
                    <div
                      onMouseEnter={() => setHoverCol(nodeTrack)}
                      onMouseLeave={() => setHoverCol(null)}
                      className={`flex ${rowHeight} ${colHoverCls(nodeTrack)} ${
                        node.isDiscontinuity
                          ? "items-stretch justify-center px-1.5 gap-1.5"
                          : `justify-center px-2 py-2 ${posAlignClass(node.leftPos)}`
                      }`}
                    >
                      {node.isDiscontinuity ? (
                        <>
                          <div className={`flex flex-1 justify-end pr-1 py-2 ${posAlignClass(node.leftPos)}`}>
                            {node.leftVal ? (
                              <span className={`whitespace-nowrap font-medium ${nodeTextCls}`}>
                                <InlineKatex latex={node.leftVal} />
                              </span>
                            ) : null}
                          </div>
                          <DoubleBarGuide title="Asymptote verticale / Discontinuité" light={light} />
                          <div className={`flex flex-1 justify-start pl-1 py-2 ${posAlignClass(node.rightPos)}`}>
                            {node.rightVal ? (
                              <span className={`whitespace-nowrap font-medium ${nodeTextCls}`}>
                                <InlineKatex latex={node.rightVal} />
                              </span>
                            ) : null}
                          </div>
                        </>
                      ) : node.leftVal ? (
                        <span className={`whitespace-nowrap font-medium ${extremumBadgeCls}`}>
                          <InlineKatex latex={node.leftVal} />
                        </span>
                      ) : null}
                    </div>

                    {interval && (
                      <div
                        onMouseEnter={() => setHoverCol(intTrack)}
                        onMouseLeave={() => setHoverCol(null)}
                        className={`relative ${rowHeight} py-2 px-1 ${intTint} ${
                          isHighlighted(intTrack) ? "bg-sky-500/[0.08] dark:bg-sky-400/[0.09]" : ""
                        }`}
                      >
                        <SlopeArrow
                          kind={interval.arrow}
                          startPos={node.rightPos}
                          endPos={nextNode?.leftPos}
                          compact={compact}
                          light={light}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
