"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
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
  if (pos === "top") return 0.2;
  if (pos === "bot") return 0.8;
  if (pos === "mid") return 0.5;
  return fallback;
}

/**
 * Aspect-locked SVG slope vector measured via offsetWidth/offsetHeight (unscaled CSS pixels)
 * so arrowheads NEVER stretch on wide intervals or distort when the parent table auto-scales.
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
    w: compact ? 64 : 88,
    h: compact ? 54 : 76,
  });

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => {
      // Use offsetWidth/offsetHeight so ancestor CSS transform: scale(...) never distorts the viewBox
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w > 6 && h > 6) {
        setSize((prev) =>
          Math.abs(prev.w - w) < 1 && Math.abs(prev.h - h) < 1 ? prev : { w, h }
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
      : "stroke-emerald-600 dark:stroke-emerald-400 print:stroke-emerald-700"
    : isFlat
      ? light
        ? "stroke-amber-700"
        : "stroke-amber-600 dark:stroke-amber-400 print:stroke-amber-700"
      : light
        ? "stroke-rose-700"
        : "stroke-rose-600 dark:stroke-rose-400 print:stroke-rose-700";
  const fillClass = isUp
    ? light
      ? "fill-emerald-700"
      : "fill-emerald-600 dark:fill-emerald-400 print:fill-emerald-700"
    : isFlat
      ? light
        ? "fill-amber-700"
        : "fill-amber-600 dark:fill-amber-400 print:fill-amber-700"
      : light
        ? "fill-rose-700"
        : "fill-rose-600 dark:fill-rose-400 print:fill-rose-700";

  const { w, h } = size;
  const padX = Math.max(4, Math.min(10, w * 0.1));
  const x1 = padX;
  const x2 = Math.max(x1 + 8, w - padX);
  const y1 = h * posToFrac(startPos, isUp ? 0.78 : isFlat ? 0.5 : 0.22);
  const y2 = h * posToFrac(endPos, isUp ? 0.22 : isFlat ? 0.5 : 0.78);

  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLen = Math.min(compact ? 7.5 : 8.5, Math.max(5.5, (x2 - x1) * 0.28));
  const spread = Math.PI / 6.5;
  const ax1 = x2 - headLen * Math.cos(angle - spread);
  const ay1 = y2 - headLen * Math.sin(angle - spread);
  const ax2 = x2 - headLen * Math.cos(angle + spread);
  const ay2 = y2 - headLen * Math.sin(angle + spread);
  // Shorten line slightly so rounded stroke cap never pokes past the arrow tip
  const lx2 = x2 - headLen * 0.55 * Math.cos(angle);
  const ly2 = y2 - headLen * 0.55 * Math.sin(angle);

  return (
    <div ref={boxRef} className="w-full h-full">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-full block"
        aria-hidden="true"
      >
        <line
          x1={x1}
          y1={y1}
          x2={lx2}
          y2={ly2}
          strokeWidth={compact ? 1.7 : 2}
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
  const barCls = light ? "bg-slate-600" : "bg-slate-500/80 dark:bg-slate-400/85 print:bg-slate-700";
  return (
    <span
      title={title}
      aria-label={title}
      className="inline-flex h-full items-stretch justify-center gap-[4px]"
    >
      <span className={`w-[1.5px] ${barCls}`} />
      <span className={`w-[1.5px] ${barCls}`} />
    </span>
  );
}

function SingleBarGuide({ light = false }: { light?: boolean }) {
  const barCls = light ? "bg-slate-400" : "bg-slate-400/65 dark:bg-slate-500/65 print:bg-slate-500";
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
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [fit, setFit] = useState<{ scale: number; height: number | null }>({ scale: 1, height: null });
  const light = theme === "light";

  // Automatically shrink wide tables proportionally to fit their container (screen, mobile, OR A4 print)
  // with ZERO horizontal scrollbars ever!
  const measureFit = useCallback(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const containerW = outer.clientWidth;
    const naturalW = inner.offsetWidth;
    const naturalH = inner.offsetHeight;
    if (containerW <= 0 || naturalW <= 0 || naturalH <= 0) return;

    const nextScale = naturalW > containerW ? Math.floor((containerW / naturalW) * 1000) / 1000 : 1;
    const nextHeight = nextScale < 1 ? Math.ceil(naturalH * nextScale) : null;

    setFit((prev) => {
      if (Math.abs(prev.scale - nextScale) < 0.005 && prev.height === nextHeight) return prev;
      return { scale: nextScale, height: nextHeight };
    });
  }, []);

  useLayoutEffect(() => {
    measureFit();
  }, [measureFit, data, compact]);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measureFit();
          })
        : null;
    ro?.observe(outer);
    ro?.observe(inner);

    const onPrintChange = () => {
      try {
        flushSync(() => measureFit());
      } catch {
        measureFit();
      }
    };
    window.addEventListener("beforeprint", onPrintChange);
    window.addEventListener("afterprint", onPrintChange);
    const printMql = typeof window.matchMedia === "function" ? window.matchMedia("print") : null;
    printMql?.addEventListener?.("change", onPrintChange);

    // Re-check once fonts/KaTeX glyphs finish loading
    const fontsReady = (document as Document & { fonts?: { ready?: Promise<unknown> } }).fonts?.ready;
    fontsReady?.then?.(() => measureFit());

    return () => {
      ro?.disconnect();
      window.removeEventListener("beforeprint", onPrintChange);
      window.removeEventListener("afterprint", onPrintChange);
      printMql?.removeEventListener?.("change", onPrintChange);
    };
  }, [measureFit]);

  if (!data || data.nodes.length < 2) return null;

  const N = data.nodes.length;
  const isDense = N >= 6;
  const isMedium = N === 5;

  // Compact, proportional tracks so typical 3–6 node tables fit cleanly at scale = 1 without scrollbars
  const headerTrack = compact
    ? "minmax(38px, 56px)"
    : isDense
      ? "minmax(44px, 60px)"
      : "minmax(52px, 74px)";
  const intervalTrack = compact
    ? "minmax(20px, 1fr)"
    : isDense
      ? "minmax(24px, 1fr)"
      : "minmax(30px, 1fr)";

  const colWidths: string[] = [headerTrack];
  for (let i = 0; i < N; i++) {
    colWidths.push("auto");
    if (i < N - 1) colWidths.push(intervalTrack);
  }
  const gridTemplateColumns = colWidths.join(" ");

  const fontSizeCls = compact
    ? isDense
      ? "text-[0.72em]"
      : isMedium
        ? "text-[0.76em]"
        : "text-[0.82em]"
    : isDense
      ? "text-[0.78em]"
      : isMedium
        ? "text-[0.83em]"
        : "text-[0.9em]";

  const isHighlighted = (trackIdx: number) => !light && hoverCol !== null && hoverCol === trackIdx;
  const colHoverCls = (trackIdx: number) =>
    isHighlighted(trackIdx)
      ? "bg-sky-500/[0.08] dark:bg-sky-400/[0.09] print:bg-transparent transition-colors duration-150"
      : "transition-colors duration-150";

  const surfaceCls = light
    ? "border border-slate-400 bg-white text-slate-900 shadow-none rounded-lg [print-color-adjust:exact] [-webkit-print-color-adjust:exact]"
    : "border border-slate-300/80 dark:border-white/10 bg-gradient-to-b from-slate-50/95 to-white dark:from-[#141c24] dark:to-[#1c2532] shadow-sm dark:shadow-[0_8px_28px_rgba(0,0,0,0.32)] rounded-[14px] print:rounded-md print:border-slate-500 print:shadow-none print:bg-none print:bg-white print:text-slate-900 [print-color-adjust:exact] [-webkit-print-color-adjust:exact]";
  const borderLineCls = light
    ? "border-slate-300"
    : "border-slate-300/80 dark:border-white/10 print:border-slate-400";
  const headerColCls = light
    ? "border-r border-slate-400 bg-slate-100 text-slate-800"
    : "border-r border-slate-300/90 dark:border-white/15 bg-slate-100/95 dark:bg-[#1a2430]/95 text-slate-600 dark:text-slate-300 print:border-slate-500 print:bg-slate-100 print:text-slate-800";
  const nodeTextCls = light ? "text-slate-900" : "text-slate-900 dark:text-slate-100 print:text-slate-900";

  const padCellX = compact || isDense ? "px-1" : "px-1.5";
  const padHeaderX = compact || isDense ? "px-1.5" : "px-2.5";

  return (
    <div
      ref={outerRef}
      role="region"
      aria-label={data.ariaSummary}
      className={`variation-table-root my-3.5 mx-auto w-full max-w-full overflow-hidden print:overflow-visible break-inside-avoid [break-inside:avoid] [page-break-inside:avoid] not-italic ${className}`}
      style={fit.height !== null ? { height: `${fit.height}px` } : undefined}
    >
      <span className="sr-only">{data.ariaSummary}</span>

      <div
        ref={innerRef}
        className={`${surfaceCls} ${fontSizeCls} ${light ? "" : "print:text-[0.8em]"}`}
        style={{
          minWidth: "100%",
          width: fit.scale < 1 ? "max-content" : "100%",
          transform: fit.scale < 1 ? `scale(${fit.scale})` : undefined,
          transformOrigin: "top left",
        }}
      >
        <div className="grid w-full" style={{ gridTemplateColumns }}>
          {/* ================= ROW 1: x (Domain & Critical Points) ================= */}
          <div
            className={`flex items-center justify-center border-b ${borderLineCls} ${headerColCls} font-semibold ${
              compact ? "py-1.5" : isDense ? "py-2" : "py-2.5"
            } ${padHeaderX}`}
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
                  className={`flex items-center justify-center border-b ${borderLineCls} ${nodeTextCls} font-semibold whitespace-nowrap ${
                    compact ? "py-1.5" : isDense ? "py-2" : "py-2.5"
                  } ${padCellX} ${colHoverCls(nodeTrack)}`}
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
                  className={`flex items-center justify-center text-center ${rowBorder} ${headerColCls} font-medium ${
                    compact ? "py-1" : "py-2"
                  } ${padHeaderX}`}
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
                      : "bg-emerald-500/[0.06] dark:bg-emerald-400/[0.07] print:bg-emerald-50/70"
                    : isNeg
                      ? light
                        ? "bg-rose-50/70"
                        : "bg-rose-500/[0.06] dark:bg-rose-400/[0.07] print:bg-rose-50/70"
                      : isZeroInt
                        ? light
                          ? "bg-amber-50/80"
                          : "bg-amber-400/[0.08] print:bg-amber-50/80"
                        : "";

                  return (
                    <React.Fragment key={`s-${rIdx}-${i}`}>
                      <div
                        onMouseEnter={() => setHoverCol(nodeTrack)}
                        onMouseLeave={() => setHoverCol(null)}
                        className={`flex items-stretch justify-center ${rowBorder} ${
                          compact ? "min-h-[28px]" : "min-h-[36px]"
                        } ${padCellX} ${colHoverCls(nodeTrack)}`}
                      >
                        {mk === "||" ? (
                          <DoubleBarGuide light={light} />
                        ) : mk === "|" ? (
                          <SingleBarGuide light={light} />
                        ) : mk === "0" ? (
                          <span
                            className={`self-center inline-flex items-center justify-center rounded-full font-bold leading-none px-1.5 py-0.5 text-[0.86em] ${
                              light
                                ? "border border-amber-500/60 bg-amber-50 text-amber-900"
                                : "border border-amber-500/40 bg-amber-100/90 text-amber-800 dark:border-amber-400/35 dark:bg-amber-400/15 dark:text-amber-300 print:border-amber-600 print:bg-amber-50 print:text-amber-900"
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
                            isHighlighted(intTrack) ? "ring-1 ring-inset ring-sky-400/30 print:ring-0" : ""
                          } ${compact ? "py-1 px-0.5" : "py-1.5 px-1"}`}
                        >
                          {isPos ? (
                            <span
                              className={`font-bold text-[1.12em] leading-none ${
                                light
                                  ? "text-emerald-700"
                                  : "text-emerald-700 dark:text-emerald-400 print:text-emerald-700"
                              }`}
                            >
                              +
                            </span>
                          ) : isNeg ? (
                            <span
                              className={`font-bold text-[1.18em] leading-none ${
                                light ? "text-rose-700" : "text-rose-700 dark:text-rose-400 print:text-rose-700"
                              }`}
                            >
                              −
                            </span>
                          ) : isZeroInt ? (
                            <span
                              className={`inline-flex items-center justify-center rounded-full font-bold leading-none px-1.5 py-0.5 text-[0.86em] ${
                                light
                                  ? "border border-amber-500/60 bg-amber-50 text-amber-900"
                                  : "border border-amber-500/40 bg-amber-100/90 text-amber-800 dark:border-amber-400/35 dark:bg-amber-400/15 dark:text-amber-300 print:border-amber-600 print:bg-amber-50 print:text-amber-900"
                              }`}
                            >
                              0
                            </span>
                          ) : sign ? (
                            <span className={`max-w-[160px] text-[0.84em] leading-snug whitespace-normal break-words ${nodeTextCls}`}>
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
                className={`flex items-center justify-center ${headerColCls} font-semibold ${
                  compact ? "py-1.5" : "py-2.5"
                } ${padHeaderX}`}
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
                      : "bg-emerald-500/[0.04] dark:bg-emerald-400/[0.05] print:bg-emerald-50/40"
                    : interval?.arrow === "down"
                      ? light
                        ? "bg-rose-50/40"
                        : "bg-rose-500/[0.04] dark:bg-rose-400/[0.05] print:bg-rose-50/40"
                      : "";
                const extremumBadgeCls = node.isLocalMax
                  ? light
                    ? "rounded-md px-1.5 py-0.5 bg-emerald-50 border border-emerald-400/60 text-emerald-900"
                    : "rounded-lg px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 dark:bg-emerald-400/12 dark:border-emerald-400/30 dark:text-emerald-200 print:rounded-md print:bg-emerald-50 print:border-emerald-500 print:text-emerald-900"
                  : node.isLocalMin
                    ? light
                      ? "rounded-md px-1.5 py-0.5 bg-rose-50 border border-rose-400/60 text-rose-900"
                      : "rounded-lg px-1.5 py-0.5 bg-rose-500/10 border border-rose-500/25 text-rose-800 dark:bg-rose-400/12 dark:border-rose-400/30 dark:text-rose-200 print:rounded-md print:bg-rose-50 print:border-rose-500 print:text-rose-900"
                    : `px-1 py-0.5 ${nodeTextCls}`;

                const rowHeight = compact
                  ? "min-h-[64px]"
                  : isDense
                    ? "min-h-[76px]"
                    : isMedium
                      ? "min-h-[84px]"
                      : "min-h-[92px]";

                return (
                  <React.Fragment key={`v-${i}`}>
                    <div
                      onMouseEnter={() => setHoverCol(nodeTrack)}
                      onMouseLeave={() => setHoverCol(null)}
                      className={`flex ${rowHeight} ${colHoverCls(nodeTrack)} ${
                        node.isDiscontinuity
                          ? "items-stretch justify-center px-1 gap-1"
                          : `justify-center ${padCellX} py-1.5 ${posAlignClass(node.leftPos)}`
                      }`}
                    >
                      {node.isDiscontinuity ? (
                        <>
                          <div className={`flex flex-1 justify-end pr-0.5 py-1.5 ${posAlignClass(node.leftPos)}`}>
                            {node.leftVal ? (
                              <span className={`whitespace-nowrap font-medium ${nodeTextCls}`}>
                                <InlineKatex latex={node.leftVal} />
                              </span>
                            ) : null}
                          </div>
                          <DoubleBarGuide title="Asymptote verticale / Discontinuité" light={light} />
                          <div className={`flex flex-1 justify-start pl-0.5 py-1.5 ${posAlignClass(node.rightPos)}`}>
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
                        className={`relative ${rowHeight} py-1.5 px-0.5 ${intTint} ${
                          isHighlighted(intTrack) ? "bg-sky-500/[0.08] dark:bg-sky-400/[0.09] print:bg-transparent" : ""
                        }`}
                      >
                        <SlopeArrow
                          kind={interval.arrow}
                          startPos={node.rightPos}
                          endPos={nextNode?.leftPos}
                          compact={compact || isDense}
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
