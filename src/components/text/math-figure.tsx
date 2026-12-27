"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { renderMathCaptionHtml } from "@/lib/math-caption";
import {
  getMathFigureBounds,
  MathFigureSpec,
  renderMathFigureSvg,
  toGeoGebraCommands,
  tryParseMathFigureSpec,
} from "@/lib/math-figure-svg";
import { Compass, Pause, Play, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";

function renderCaptionHtml(caption: string): string {
  return renderMathCaptionHtml(caption);
}

interface MathFigureProps {
  spec: MathFigureSpec | string;
  className?: string;
}

declare global {
  interface Window {
    GGBApplet?: new (params: Record<string, any>, allowUpscale?: boolean) => {
      inject: (id: string) => void;
    };
  }
}

function loadGeoGebraScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject();
  if (window.GGBApplet) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src*="deployggb.js"]');
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("GeoGebra load failed")));
      return;
    }
    const script = document.createElement("script");
    script.src = "https://www.geogebra.org/apps/deployggb.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Impossible de charger GeoGebra"));
    document.head.appendChild(script);
  });
}

export function MathFigure({ spec, className = "" }: MathFigureProps) {
  const [ggbOpen, setGgbOpen] = useState(false);
  const [ggbLoading, setGgbLoading] = useState(false);
  const [ggbError, setGgbError] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const ggbApiRef = useRef<any>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const ggbId = useId().replace(/[:]/g, "_");
  const containerRef = useRef<HTMLDivElement>(null);

  const parsed = useMemo(
    () => (typeof spec === "string" ? tryParseMathFigureSpec(spec) : spec),
    [spec]
  );

  const svgHtml = useMemo(
    () => (parsed ? renderMathFigureSvg(parsed) : null),
    [parsed]
  );

  const supportsGgb = parsed?.type === "geometry" || parsed?.type === "plot";
  const animSpec =
    parsed && (parsed.type === "geometry" || parsed.type === "plot")
      ? parsed.animation
      : undefined;
  const ggbCommandsPreview = useMemo(
    () => (parsed && supportsGgb ? toGeoGebraCommands(parsed) : []),
    [parsed, supportsGgb]
  );
  const hasAnimation = Boolean(
    animSpec ||
      ggbCommandsPreview.some((cmd) => /Slider\(|SetAnimating\(/i.test(cmd))
  );
  const captionHtml = useMemo(
    () => (parsed?.caption ? renderCaptionHtml(parsed.caption) : ""),
    [parsed?.caption]
  );

  useEffect(() => {
    if (!ggbOpen || !parsed || !supportsGgb) return;
    let cancelled = false;
    setGgbLoading(true);
    setGgbError(null);
    setIsAnimating(false);
    ggbApiRef.current = null;

    const commands = toGeoGebraCommands(parsed);
    const bounds = getMathFigureBounds(parsed);

    loadGeoGebraScript()
      .then(() => {
        if (cancelled || !window.GGBApplet || !containerRef.current) return;
        containerRef.current.innerHTML = "";
        const availableWidth =
          containerRef.current.clientWidth ||
          Math.max(280, Math.min(window.innerWidth - 48, 660));
        const appletWidth = Math.max(280, Math.min(660, Math.floor(availableWidth)));
        const appletHeight = Math.round(appletWidth * (390 / 660));
        const app = new window.GGBApplet(
          {
            id: `ggb_${ggbId}`,
            appName: parsed.type === "plot" ? "graphing" : "geometry",
            perspective: "G",
            width: appletWidth,
            height: appletHeight,
            showToolBar: false,
            showToolBarHelp: false,
            showAlgebraInput: false,
            showAlgebraView: false,
            showMenuBar: false,
            showSuggestionButtons: false,
            allowStyleBar: false,
            enableLabelDrags: true,
            enableShiftDragZoom: true,
            showZoomButtons: true,
            showResetIcon: true,
            showFullscreenButton: true,
            borderColor: "#e2e8f0",
            language: "fr",
            appletOnLoad: (api: any) => {
              if (!cancelled && api && typeof api.evalCommand === "function") {
                ggbApiRef.current = api;
                try {
                  api.setPerspective?.("G");
                  api.setGridVisible?.(true);
                  const showAxes = parsed.type === "plot" || Boolean((parsed as any).showAxes);
                  api.setAxesVisible?.(showAxes, showAxes);
                  for (const cmd of commands) {
                    const ok = api.evalCommand(cmd);
                    if (ok === false) {
                      console.warn("[MathFigure] GeoGebra rejected command:", cmd);
                    }
                  }
                  // Polish live GeoGebra object legibility (clear colors, dashed lines, readable points/labels)
                  const hexToRgb = (hex?: string): [number, number, number] | null => {
                    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
                    if (!m) return null;
                    const n = parseInt(m[1], 16);
                    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
                  };
                  const allNames: string[] = typeof api.getAllObjectNames === "function" ? api.getAllObjectNames() : [];
                  for (const name of allNames) {
                    const objType = String(api.getObjectType?.(name) || "").toLowerCase();
                    if (objType === "function") {
                      api.setLineThickness?.(name, 6);
                      api.setLabelVisible?.(name, true);
                      api.setLabelStyle?.(name, 0); // clean short name (e.g. f) instead of giant equation overlapping curve
                    } else if (objType === "line") {
                      if (parsed.type === "plot") {
                        api.setLineThickness?.(name, 4);
                        api.setLineStyle?.(name, 2); // dashed for plot asymptotes / tangents
                        api.setLabelVisible?.(name, true);
                        api.setLabelStyle?.(name, 2); // value (e.g. y = 4/e, x = 0)
                      } else {
                        api.setLineThickness?.(name, 3);
                        api.setLabelVisible?.(name, false); // keep geometry canvas uncluttered
                      }
                    } else if (objType === "point") {
                      api.setPointSize?.(name, 4);
                      api.setLabelVisible?.(name, true);
                      api.setLabelStyle?.(name, 0); // concise name (M, I, A) — avoids overlapping "(1/e, 4/e)"
                    } else if (objType === "segment" || objType === "vector") {
                      api.setLineThickness?.(name, 5);
                    }
                  }
                  if (parsed.type === "plot") {
                    const fNames = allNames.filter((n) => String(api.getObjectType?.(n) || "").toLowerCase() === "function");
                    (parsed.functions || []).forEach((f, idx) => {
                      const rgb = hexToRgb(f.color || "#2563eb");
                      if (rgb && fNames[idx]) api.setColor?.(fNames[idx], rgb[0], rgb[1], rgb[2]);
                    });
                    (parsed.points || []).forEach((pt) => {
                      const rgb = hexToRgb(pt.color);
                      const cleanName = pt.label?.match(/^([A-Za-z][A-Za-z0-9_']*)/)?.[1];
                      if (rgb && cleanName && allNames.includes(cleanName)) {
                        api.setColor?.(cleanName, rgb[0], rgb[1], rgb[2]);
                      }
                    });
                  }
                  if (typeof api.setCoordSystem === "function") {
                    api.setCoordSystem(bounds[0], bounds[1], bounds[2], bounds[3]);
                  }
                  const sliderName = animSpec?.slider?.replace(/[^a-zA-Z0-9_]/g, "");
                  if (sliderName && typeof api.setAnimating === "function") {
                    api.setAnimating(sliderName, true);
                    if (Number.isFinite(animSpec?.speed) && typeof api.setAnimationSpeed === "function") {
                      api.setAnimationSpeed(sliderName, Number(animSpec?.speed));
                    }
                    if (animSpec?.autoPlay !== false && typeof api.startAnimation === "function") {
                      api.startAnimation();
                      setIsAnimating(true);
                    }
                  }
                } catch (err) {
                  console.warn("[MathFigure] GeoGebra command error:", err);
                }
              }
              if (!cancelled) setGgbLoading(false);
            },
          },
          true
        );
        app.inject(`ggb_container_${ggbId}`);
      })
      .catch(() => {
        if (!cancelled) {
          setGgbError("GeoGebra nécessite une connexion internet active.");
          setGgbLoading(false);
        }
      });

    return () => {
      cancelled = true;
      try {
        ggbApiRef.current?.stopAnimation?.();
      } catch {
        // ignore cleanup error
      }
      ggbApiRef.current = null;
    };
  }, [ggbOpen, parsed, supportsGgb, ggbId, hasAnimation, animSpec]);

  const toggleAnimation = () => {
    const api = ggbApiRef.current;
    if (!api) return;
    try {
      const sliderName = animSpec?.slider?.replace(/[^a-zA-Z0-9_]/g, "");
      if (isAnimating) {
        api.stopAnimation?.();
        setIsAnimating(false);
      } else {
        if (sliderName) api.setAnimating?.(sliderName, true);
        api.startAnimation?.();
        setIsAnimating(true);
      }
    } catch (err) {
      console.warn("[MathFigure] toggleAnimation error:", err);
    }
  };

  if (!svgHtml || !parsed) {
    return null;
  }

  const clampZoom = (z: number) => Math.min(4, Math.max(0.5, Number(z.toFixed(2))));

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel: React.WheelEventHandler<HTMLDivElement> = (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    setZoom((prev) => clampZoom(prev + delta));
  };

  const handlePointerDown: React.PointerEventHandler<HTMLDivElement> = (e) => {
    if (zoom <= 1) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove: React.PointerEventHandler<HTMLDivElement> = (e) => {
    if (!dragRef.current.active) return;
    setPan({
      x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
    });
  };

  const handlePointerUp: React.PointerEventHandler<HTMLDivElement> = () => {
    dragRef.current.active = false;
  };

  return (
    <figure
      className={`my-5 flex flex-col items-center justify-center break-inside-avoid ${className}`}
    >
      {!ggbOpen ? (
        <div className="w-full max-w-[580px] flex flex-col items-center">
          <div
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`w-full overflow-hidden rounded-lg flex justify-center select-none ${
              zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""
            }`}
            title={zoom > 1 ? "Glisser pour déplacer • Ctrl+Molette pour zoomer" : "Utilisez + / − pour zoomer"}
          >
            <div
              className="w-full flex justify-center transition-transform duration-100 ease-out origin-center"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              }}
              dangerouslySetInnerHTML={{ __html: svgHtml }}
            />
          </div>
        </div>
      ) : (
        <div className="w-full max-w-[700px] rounded-xl border border-blue-200 dark:border-blue-800 bg-white p-2 shadow-sm overflow-hidden">
          <div className="flex flex-wrap items-center justify-between px-2 pb-2 text-xs text-slate-600 gap-2">
            <span className="font-semibold flex items-center gap-1.5 min-w-0 break-words">
              <Compass className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              {hasAnimation
                ? animSpec?.description || "Animation GeoGebra interactive"
                : "GeoGebra Interactif — Molette / boutons pour zoomer et déplacer"}
            </span>
            <div className="inline-flex items-center gap-1.5 shrink-0">
              {hasAnimation && !ggbLoading && !ggbError && (
                <button
                  type="button"
                  onClick={toggleAnimation}
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-emerald-700 hover:bg-emerald-100 font-medium"
                >
                  {isAnimating ? (
                    <>
                      <Pause className="w-3 h-3" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" />
                      Animer
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => setGgbOpen(false)}
                className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-slate-600 hover:bg-slate-100"
              >
                <X className="w-3.5 h-3.5" />
                Fermer
              </button>
            </div>
          </div>
          {ggbLoading && (
            <div className="h-[380px] flex items-center justify-center text-xs text-slate-500">
              Chargement de GeoGebra...
            </div>
          )}
          {ggbError && (
            <div className="p-4 text-xs text-red-600 text-center">{ggbError}</div>
          )}
          <div
            id={`ggb_container_${ggbId}`}
            ref={containerRef}
            className={ggbLoading ? "hidden" : "w-full overflow-x-auto rounded-lg flex justify-center"}
          />
        </div>
      )}

      <div className="mt-2 flex flex-wrap items-center justify-center gap-2 max-w-xl">
        {parsed.caption && (
          <figcaption
            className="text-xs md:text-sm text-center text-muted-foreground italic mr-1"
            dangerouslySetInnerHTML={{ __html: captionHtml }}
          />
        )}

        {!ggbOpen && (
          <div className="print:hidden inline-flex items-center whitespace-nowrap shrink-0 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-900/70 px-1.5 py-0.5 text-[11px] text-slate-700 dark:text-slate-300 shadow-xs">
            <button
              type="button"
              onClick={() => setZoom((z) => clampZoom(z - 0.25))}
              disabled={zoom <= 0.5}
              className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40"
              aria-label="Zoom arrière"
              title="Zoom arrière"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 font-mono text-[10px] min-w-[38px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => clampZoom(z + 0.25))}
              disabled={zoom >= 4}
              className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40"
              aria-label="Zoom avant"
              title="Zoom avant"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {(zoom !== 1 || pan.x !== 0 || pan.y !== 0) && (
              <button
                type="button"
                onClick={handleResetView}
                className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-blue-600 dark:text-blue-400"
                aria-label="Réinitialiser le zoom"
                title="Réinitialiser (100%)"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        )}

        {supportsGgb && !ggbOpen && (
          <button
            type="button"
            onClick={() => setGgbOpen(true)}
            className={`print:hidden inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              hasAnimation
                ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
                : "border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50"
            }`}
            title={
              hasAnimation
                ? "Lancer l'animation interactive dans GeoGebra"
                : "Ouvrir cette construction dans GeoGebra interactif"
            }
          >
            {hasAnimation ? (
              <Play className="w-3 h-3" />
            ) : (
              <Compass className="w-3 h-3" />
            )}
            {hasAnimation ? "Animation GeoGebra" : "GeoGebra interactif"}
          </button>
        )}
      </div>
    </figure>
  );
}
