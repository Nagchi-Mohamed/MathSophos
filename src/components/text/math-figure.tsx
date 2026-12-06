"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  MathFigureSpec,
  renderMathFigureSvg,
  toGeoGebraCommands,
  tryParseMathFigureSpec,
} from "@/lib/math-figure-svg";
import { Compass, X } from "lucide-react";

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

  useEffect(() => {
    if (!ggbOpen || !parsed || !supportsGgb) return;
    let cancelled = false;
    setGgbLoading(true);
    setGgbError(null);

    const commands = toGeoGebraCommands(parsed);

    loadGeoGebraScript()
      .then(() => {
        if (cancelled || !window.GGBApplet || !containerRef.current) return;
        containerRef.current.innerHTML = "";
        const app = new window.GGBApplet(
          {
            id: `ggb_${ggbId}`,
            appName: parsed.type === "plot" ? "graphing" : "geometry",
            width: 560,
            height: 360,
            showToolBar: true,
            showAlgebraInput: false,
            showMenuBar: false,
            enableShiftDragZoom: true,
            showZoomButtons: true,
            language: "fr",
            appletOnLoad: (api: any) => {
              if (!cancelled && api && typeof api.evalCommand === "function") {
                try {
                  api.setGridVisible?.(true);
                  api.setAxesVisible?.(parsed.type === "plot", parsed.type === "plot");
                  for (const cmd of commands) {
                    api.evalCommand(cmd);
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
    };
  }, [ggbOpen, parsed, supportsGgb, ggbId]);

  if (!svgHtml || !parsed) {
    return null;
  }

  return (
    <figure
      className={`my-5 flex flex-col items-center justify-center break-inside-avoid ${className}`}
    >
      {!ggbOpen ? (
        <div
          className="w-full flex justify-center"
          dangerouslySetInnerHTML={{ __html: svgHtml }}
        />
      ) : (
        <div className="w-full max-w-[580px] rounded-xl border border-blue-200 dark:border-blue-800 bg-white p-2 shadow-sm">
          <div className="flex items-center justify-between px-2 pb-2 text-xs text-slate-600">
            <span className="font-semibold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-blue-600" />
              GeoGebra Interactif — Déplacez ou zoomez la figure
            </span>
            <button
              type="button"
              onClick={() => setGgbOpen(false)}
              className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-slate-600 hover:bg-slate-100"
            >
              <X className="w-3.5 h-3.5" />
              Fermer
            </button>
          </div>
          {ggbLoading && (
            <div className="h-[360px] flex items-center justify-center text-xs text-slate-500">
              Chargement de GeoGebra...
            </div>
          )}
          {ggbError && (
            <div className="p-4 text-xs text-red-600 text-center">{ggbError}</div>
          )}
          <div
            id={`ggb_container_${ggbId}`}
            ref={containerRef}
            className={ggbLoading ? "hidden" : "w-full overflow-x-auto flex justify-center"}
          />
        </div>
      )}

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 max-w-xl">
        {parsed.caption && (
          <figcaption className="text-xs md:text-sm text-center text-muted-foreground italic">
            {parsed.caption}
          </figcaption>
        )}
        {supportsGgb && !ggbOpen && (
          <button
            type="button"
            onClick={() => setGgbOpen(true)}
            className="print:hidden inline-flex items-center gap-1 rounded-full border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/40 px-2.5 py-0.5 text-[11px] font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
            title="Ouvrir cette construction dans GeoGebra interactif"
          >
            <Compass className="w-3 h-3" />
            GeoGebra interactif
          </button>
        )}
      </div>
    </figure>
  );
}
