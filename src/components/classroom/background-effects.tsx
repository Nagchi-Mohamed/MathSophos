"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  X,
  Upload,
  Droplets,
  Image as ImageIcon,
  Ban,
  Sun,
  Loader2,
  Check,
  Sliders,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { NagchiRedEmblemIcon } from "@/components/ui/math-sophos-logo";

export type BackgroundEffectType = "none" | "studio" | "blur" | "image";
export type SegmentationQuality = "fast" | "balanced" | "high";

export interface BackgroundEffectConfig {
  type: BackgroundEffectType;
  blurAmount: number; // 4..24
  edgeBlur: number; // 1..8
  brightness: number; // 75..135
  contrast: number; // 80..130
  imageSrc: string | null;
  presetId: string | null;
  quality: SegmentationQuality;
}

export const DEFAULT_BG_EFFECT: BackgroundEffectConfig = {
  type: "none",
  blurAmount: 12,
  edgeBlur: 3,
  brightness: 104,
  contrast: 103,
  imageSrc: null,
  presetId: null,
  quality: "balanced",
};

interface PresetDef {
  id: string;
  label: string;
  render: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
}

const PRESET_DEFS: PresetDef[] = [
  {
    id: "nagchi-academy",
    label: "Nagchi Academy",
    render: (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#050b1d");
      grad.addColorStop(0.5, "#0f1e3d");
      grad.addColorStop(1, "#1e1b4b");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural grid
      ctx.strokeStyle = "rgba(148,163,184,0.09)";
      ctx.lineWidth = 1;
      const step = Math.round(w / 24);
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Warm gold & indigo bokeh orbs
      const g1 = ctx.createRadialGradient(w * 0.16, h * 0.22, 10, w * 0.16, h * 0.22, w * 0.34);
      g1.addColorStop(0, "rgba(250,204,21,0.22)");
      g1.addColorStop(1, "rgba(250,204,21,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const g2 = ctx.createRadialGradient(w * 0.84, h * 0.72, 10, w * 0.84, h * 0.72, w * 0.38);
      g2.addColorStop(0, "rgba(99,102,241,0.32)");
      g2.addColorStop(1, "rgba(99,102,241,0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Subtle watermark wordmark
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.font = `700 ${Math.round(w * 0.026)}px Georgia, serif`;
      ctx.fillText("NAGCHI MATH ACADEMY", w * 0.04, h * 0.1);
    },
  },
  {
    id: "math-chalkboard",
    label: "Tableau Maths",
    render: (ctx, w, h) => {
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.05, w * 0.5, h * 0.5, w * 0.65);
      grad.addColorStop(0, "#1c4a38");
      grad.addColorStop(1, "#0d241c");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Faint chalk formulas
      ctx.fillStyle = "rgba(241,245,249,0.16)";
      ctx.font = `italic ${Math.round(w * 0.028)}px Georgia, serif`;
      ctx.fillText("e^{iπ} + 1 = 0", w * 0.06, h * 0.18);
      ctx.fillText("∫ f(x) dx = F(b) − F(a)", w * 0.62, h * 0.22);
      ctx.fillText("Σ 1/n² = π²/6", w * 0.07, h * 0.76);
      ctx.fillText("Δ = b² − 4ac", w * 0.72, h * 0.78);
      ctx.font = `${Math.round(w * 0.02)}px Georgia, serif`;
      ctx.fillText("f'(a) = lim [f(x)−f(a)]/(x−a)", w * 0.05, h * 0.44);
      ctx.fillText("∀ε > 0, ∃N ∈ ℕ", w * 0.73, h * 0.48);

      // Faint sine curve
      ctx.strokeStyle = "rgba(253,224,71,0.18)";
      ctx.lineWidth = Math.max(1.5, w * 0.002);
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = h * 0.88 + Math.sin((x / w) * Math.PI * 6) * (h * 0.05);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Subtle chalkboard wood frame bottom
      ctx.fillStyle = "rgba(120,72,36,0.65)";
      ctx.fillRect(0, h - Math.max(8, h * 0.022), w, Math.max(8, h * 0.022));
    },
  },
  {
    id: "modern-office",
    label: "Bureau Moderne",
    render: (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#1e293b");
      grad.addColorStop(0.55, "#334155");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Window soft light panes
      ctx.fillStyle = "rgba(224,242,254,0.18)";
      ctx.fillRect(w * 0.06, h * 0.08, w * 0.24, h * 0.56);
      ctx.fillRect(w * 0.70, h * 0.08, w * 0.24, h * 0.56);
      ctx.strokeStyle = "rgba(15,23,42,0.55)";
      ctx.lineWidth = Math.max(2, w * 0.006);
      ctx.strokeRect(w * 0.06, h * 0.08, w * 0.24, h * 0.56);
      ctx.strokeRect(w * 0.70, h * 0.08, w * 0.24, h * 0.56);

      // Soft ambient glow
      const glow = ctx.createRadialGradient(w * 0.18, h * 0.3, 10, w * 0.18, h * 0.3, w * 0.45);
      glow.addColorStop(0, "rgba(186,230,253,0.22)");
      glow.addColorStop(1, "rgba(186,230,253,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "library-warm",
    label: "Bibliothèque",
    render: (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#24160f");
      grad.addColorStop(1, "#120a07");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Stylized blurred bookshelves
      const bookColors = ["#7c2d12", "#1e3a8a", "#14532d", "#713f12", "#4c1d95", "#3f3f46", "#881337"];
      const shelves = 4;
      const shelfH = h / shelves;
      for (let s = 0; s < shelves; s++) {
        const yBase = (s + 1) * shelfH - 6;
        let x = 8;
        let idx = s * 13;
        while (x < w - 12) {
          const bw = Math.max(8, Math.round(w * (0.018 + ((idx * 7) % 5) * 0.005)));
          const bh = shelfH * (0.58 + ((idx * 3) % 5) * 0.07);
          ctx.fillStyle = bookColors[idx % bookColors.length];
          ctx.globalAlpha = 0.55;
          ctx.fillRect(x, yBase - bh, bw - 2, bh);
          x += bw;
          idx++;
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#3e2723";
        ctx.fillRect(0, yBase, w, 6);
      }

      // Warm reading lamp vignette
      const lamp = ctx.createRadialGradient(w * 0.25, h * 0.2, 10, w * 0.5, h * 0.45, w * 0.72);
      lamp.addColorStop(0, "rgba(251,191,36,0.22)");
      lamp.addColorStop(0.55, "rgba(0,0,0,0.38)");
      lamp.addColorStop(1, "rgba(0,0,0,0.72)");
      ctx.fillStyle = lamp;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "night-sky",
    label: "Ciel Nocturne",
    render: (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w * 0.4, h);
      grad.addColorStop(0, "#020617");
      grad.addColorStop(0.5, "#0c1535");
      grad.addColorStop(1, "#312e81");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Aurora ribbons
      const a1 = ctx.createRadialGradient(w * 0.72, h * 0.28, 10, w * 0.72, h * 0.28, w * 0.35);
      a1.addColorStop(0, "rgba(56,189,248,0.24)");
      a1.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = a1;
      ctx.fillRect(0, 0, w, h);

      const a2 = ctx.createRadialGradient(w * 0.24, h * 0.66, 10, w * 0.24, h * 0.66, w * 0.35);
      a2.addColorStop(0, "rgba(192,132,252,0.20)");
      a2.addColorStop(1, "rgba(192,132,252,0)");
      ctx.fillStyle = a2;
      ctx.fillRect(0, 0, w, h);

      // Deterministic subtle stars
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      for (let i = 0; i < 60; i++) {
        const sx = ((i * 197 + 43) % 997) / 997 * w;
        const sy = ((i * 313 + 71) % 991) / 991 * (h * 0.75);
        const r = (i % 3 === 0 ? 1.8 : 1.0) * (w / 640);
        ctx.beginPath();
        ctx.arc(sx, sy, Math.min(2.4, r), 0, Math.PI * 2);
        ctx.fill();
      }
    },
  },
  {
    id: "studio-emerald",
    label: "Studio Émeraude",
    render: (ctx, w, h) => {
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.38, w * 0.04, w * 0.5, h * 0.5, w * 0.7);
      grad.addColorStop(0, "#134e4a");
      grad.addColorStop(0.55, "#0f2933");
      grad.addColorStop(1, "#060e14");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const accent = ctx.createRadialGradient(w * 0.8, h * 0.2, 8, w * 0.8, h * 0.2, w * 0.32);
      accent.addColorStop(0, "rgba(45,212,191,0.20)");
      accent.addColorStop(1, "rgba(45,212,191,0)");
      ctx.fillStyle = accent;
      ctx.fillRect(0, 0, w, h);
    },
  },
];

function generatePresetDataUrl(presetId: string, w = 640, h = 360): string | null {
  if (typeof document === "undefined") return null;
  const def = PRESET_DEFS.find((p) => p.id === presetId);
  if (!def) return null;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  def.render(ctx, w, h);
  return c.toDataURL("image/jpeg", 0.88);
}

// Singleton BodyPix model cache so re-opening the modal is instant
let bodyPixModulePromise: Promise<any> | null = null;
let bodyPixModelPromise: Promise<any> | null = null;

async function loadBodyPixModel() {
  if (!bodyPixModelPromise) {
    bodyPixModelPromise = (async () => {
      if (!bodyPixModulePromise) {
        bodyPixModulePromise = Promise.all([
          import("@tensorflow/tfjs"),
          import("@tensorflow-models/body-pix"),
        ]).then(async ([tf, bodyPix]) => {
          await tf.ready().catch(() => null);
          return bodyPix;
        });
      }
      const bodyPix = await bodyPixModulePromise;
      return bodyPix.load({
        architecture: "MobileNetV1",
        outputStride: 16,
        multiplier: 0.75,
        quantBytes: 2,
      });
    })().catch((err) => {
      bodyPixModelPromise = null;
      throw err;
    });
  }
  return bodyPixModelPromise;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | HTMLCanvasElement,
  cw: number,
  ch: number
) {
  const iw = img instanceof HTMLImageElement ? img.naturalWidth || img.width : img.width;
  const ih = img instanceof HTMLImageElement ? img.naturalHeight || img.height : img.height;
  if (!iw || !ih) return;
  const scale = Math.max(cw / iw, ch / ih);
  const sw = iw * scale;
  const sh = ih * scale;
  const sx = (cw - sw) / 2;
  const sy = (ch - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh);
}

/**
 * Shared live canvas renderer for both the modal preview AND the persistent
 * LiveKit background processor so effects stay active after closing the modal.
 */
export async function renderBackgroundFrame(params: {
  video: HTMLVideoElement;
  outputCanvas: HTMLCanvasElement;
  maskCanvas: HTMLCanvasElement;
  config: BackgroundEffectConfig;
  bgElement: HTMLImageElement | HTMLCanvasElement | null;
  model: any | null;
}) {
  const { video, outputCanvas, maskCanvas, config, bgElement, model } = params;
  const w = video.videoWidth || 640;
  const h = video.videoHeight || 360;
  if (outputCanvas.width !== w) outputCanvas.width = w;
  if (outputCanvas.height !== h) outputCanvas.height = h;
  const ctx = outputCanvas.getContext("2d");
  if (!ctx) return;

  const filterStr = `brightness(${config.brightness}%) contrast(${config.contrast}%)`;

  if (config.type === "none") {
    ctx.filter = "none";
    ctx.drawImage(video, 0, 0, w, h);
    return;
  }

  if (config.type === "studio") {
    ctx.filter = filterStr;
    ctx.drawImage(video, 0, 0, w, h);
    ctx.filter = "none";
    // Subtle studio rim vignette
    const v = ctx.createRadialGradient(w / 2, h * 0.42, Math.min(w, h) * 0.25, w / 2, h / 2, Math.max(w, h) * 0.72);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(5,10,25,0.45)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
    return;
  }

  // Blur or Virtual Image with real BodyPix segmentation
  if (model) {
    const internalResolution =
      config.quality === "high" ? "high" : config.quality === "balanced" ? "medium" : "low";
    const segmentation = await model.segmentPerson(video, {
      flipHorizontal: false,
      internalResolution,
      segmentationThreshold: 0.68,
    });

    if (config.type === "blur") {
      // Draw crisp foreground person onto maskCanvas, blurred full frame on outputCanvas
      const bodyPix = await bodyPixModulePromise;
      if (bodyPix?.drawBokehEffect) {
        ctx.filter = filterStr;
        bodyPix.drawBokehEffect(
          outputCanvas,
          video,
          segmentation,
          Math.max(4, Math.min(24, config.blurAmount)),
          Math.max(1, Math.min(8, config.edgeBlur)),
          false
        );
        ctx.filter = "none";
        return;
      }
    }

    if (config.type === "image" && bgElement) {
      if (maskCanvas.width !== w) maskCanvas.width = w;
      if (maskCanvas.height !== h) maskCanvas.height = h;
      const mctx = maskCanvas.getContext("2d");
      if (mctx) {
        const maskImg = mctx.createImageData(w, h);
        const segData = segmentation.data;
        const d = maskImg.data;
        // Build person alpha mask
        for (let i = 0; i < segData.length; i++) {
          const p = i * 4;
          d[p] = 255;
          d[p + 1] = 255;
          d[p + 2] = 255;
          d[p + 3] = segData[i] ? 255 : 0;
        }
        mctx.clearRect(0, 0, w, h);
        mctx.putImageData(maskImg, 0, 0);

        // Soft feather the person edge using canvas filter on composite
        ctx.save();
        ctx.clearRect(0, 0, w, h);
        // Step 1: draw masked person
        ctx.filter = filterStr;
        ctx.drawImage(video, 0, 0, w, h);
        ctx.filter = "none";
        ctx.globalCompositeOperation = "destination-in";
        ctx.filter = `blur(${Math.max(1, config.edgeBlur)}px)`;
        ctx.drawImage(maskCanvas, 0, 0, w, h);
        ctx.filter = "none";
        // Step 2: paint virtual background behind the person
        ctx.globalCompositeOperation = "destination-over";
        drawCoverImage(ctx, bgElement, w, h);
        ctx.restore();
        return;
      }
    }
  }

  // Graceful lightweight fallback if AI model is still loading or unavailable
  if (config.type === "blur") {
    ctx.save();
    ctx.filter = `blur(${Math.min(14, config.blurAmount)}px) ${filterStr}`;
    ctx.drawImage(video, 0, 0, w, h);
    ctx.filter = "none";
    ctx.restore();
  } else if (config.type === "image" && bgElement) {
    ctx.save();
    drawCoverImage(ctx, bgElement, w, h);
    ctx.globalAlpha = 0.88;
    ctx.filter = filterStr;
    ctx.drawImage(video, 0, 0, w, h);
    ctx.restore();
  } else {
    ctx.filter = filterStr;
    ctx.drawImage(video, 0, 0, w, h);
    ctx.filter = "none";
  }
}

/**
 * Persistent LiveKit video background processor hook.
 * Replaces the published local camera MediaStreamTrack with the processed canvas
 * stream track so ALL participants see the effect live, even after closing the modal.
 */
export function useBackgroundEffectProcessor(params: {
  localParticipant: any;
  isCameraEnabled: boolean;
  config: BackgroundEffectConfig;
}) {
  const { localParticipant, isCameraEnabled, config } = params;
  const originalTrackRef = useRef<MediaStreamTrack | null>(null);
  const canvasStreamRef = useRef<MediaStream | null>(null);
  const rafActiveRef = useRef(false);
  const [aiStatus, setAiStatus] = useState<"idle" | "loading" | "ready" | "fallback">("idle");
  const modelRef = useRef<any | null>(null);
  const bgElementRef = useRef<HTMLImageElement | HTMLCanvasElement | null>(null);
  const configRef = useRef(config);
  configRef.current = config;

  // Keep background image element in sync
  useEffect(() => {
    if (config.type !== "image" || !config.imageSrc) {
      bgElementRef.current = null;
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      bgElementRef.current = img;
    };
    img.src = config.imageSrc;
  }, [config.type, config.imageSrc]);

  useEffect(() => {
    if (!localParticipant || !isCameraEnabled) return;

    const getCameraLocalTrack = () => {
      const pubs = Array.from(localParticipant.videoTrackPublications?.values?.() || []) as any[];
      const camPub = pubs.find((p) => p.source === "camera" || p.trackName === "camera");
      return camPub?.track || null;
    };

    const restoreOriginalTrack = async () => {
      rafActiveRef.current = false;
      const localTrack = getCameraLocalTrack();
      if (originalTrackRef.current && localTrack?.replaceTrack) {
        try {
          await localTrack.replaceTrack(originalTrackRef.current, false);
        } catch {
          // Ignore if track already stopped
        }
      }
      if (canvasStreamRef.current) {
        canvasStreamRef.current.getTracks().forEach((t) => t.stop());
        canvasStreamRef.current = null;
      }
    };

    if (config.type === "none") {
      void restoreOriginalTrack();
      setAiStatus("idle");
      return;
    }

    let cancelled = false;
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;

    const outputCanvas = document.createElement("canvas");
    const maskCanvas = document.createElement("canvas");

    const start = async () => {
      const localTrack = getCameraLocalTrack();
      if (!localTrack || !localTrack.mediaStreamTrack) return;

      // Save the raw camera track once (never overwrite it with our processed canvas track!)
      if (!originalTrackRef.current || originalTrackRef.current.readyState === "ended") {
        originalTrackRef.current = localTrack.mediaStreamTrack;
      }

      const sourceTrack = originalTrackRef.current;
      if (!sourceTrack) return;
      video.srcObject = new MediaStream([sourceTrack]);
      await video.play().catch(() => null);
      if (cancelled) return;

      // Load BodyPix lazily only for blur / virtual image
      if ((configRef.current.type === "blur" || configRef.current.type === "image") && !modelRef.current) {
        setAiStatus("loading");
        try {
          modelRef.current = await loadBodyPixModel();
          if (!cancelled) setAiStatus("ready");
        } catch (err) {
          console.warn("BodyPix fallback:", err);
          if (!cancelled) setAiStatus("fallback");
        }
      } else if (configRef.current.type === "studio") {
        setAiStatus("ready");
      }

      if (cancelled) return;

      // Draw first frame before capturing stream
      await renderBackgroundFrame({
        video,
        outputCanvas,
        maskCanvas,
        config: configRef.current,
        bgElement: bgElementRef.current,
        model: modelRef.current,
      });

      const stream = outputCanvas.captureStream(24);
      canvasStreamRef.current = stream;
      const processedTrack = stream.getVideoTracks()[0];
      if (processedTrack && localTrack.replaceTrack) {
        try {
          await localTrack.replaceTrack(processedTrack, false);
        } catch (err) {
          console.warn("replaceTrack failed:", err);
        }
      }

      rafActiveRef.current = true;
      let busy = false;
      const loop = () => {
        if (cancelled || !rafActiveRef.current) return;
        if (!busy && video.readyState >= 2) {
          busy = true;
          renderBackgroundFrame({
            video,
            outputCanvas,
            maskCanvas,
            config: configRef.current,
            bgElement: bgElementRef.current,
            model: modelRef.current,
          })
            .catch(() => null)
            .finally(() => {
              busy = false;
            });
        }
        setTimeout(() => requestAnimationFrame(loop), 45);
      };
      requestAnimationFrame(loop);
    };

    void start();

    return () => {
      cancelled = true;
      rafActiveRef.current = false;
      video.srcObject = null;
      if (canvasStreamRef.current) {
        canvasStreamRef.current.getTracks().forEach((t) => t.stop());
        canvasStreamRef.current = null;
      }
    };
  }, [localParticipant, isCameraEnabled, config.type]);

  return { aiStatus, isActive: config.type !== "none" };
}

interface BackgroundEffectsProps {
  videoTrack: MediaStreamTrack | null;
  activeConfig: BackgroundEffectConfig;
  aiStatus: "idle" | "loading" | "ready" | "fallback";
  onApply: (config: BackgroundEffectConfig) => void;
  onClose: () => void;
}

export function BackgroundEffects({
  videoTrack,
  activeConfig,
  aiStatus,
  onApply,
  onClose,
}: BackgroundEffectsProps) {
  const [draft, setDraft] = useState<BackgroundEffectConfig>(activeConfig);
  const [previewAiState, setPreviewAiState] = useState<"idle" | "loading" | "ready" | "fallback">("idle");
  const [customImages, setCustomImages] = useState<string[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const modelRef = useRef<any | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const draftRef = useRef(draft);
  draftRef.current = draft;

  // Generate crisp built-in preset thumbnails once on client
  const presets = useMemo(
    () =>
      PRESET_DEFS.map((p) => ({
        id: p.id,
        label: p.label,
        thumb: generatePresetDataUrl(p.id, 320, 180),
        full: generatePresetDataUrl(p.id, 960, 540),
      })),
    []
  );

  // Sync preview background image element
  useEffect(() => {
    if (draft.type !== "image" || !draft.imageSrc) {
      bgImgRef.current = null;
      return;
    }
    const img = new Image();
    img.onload = () => {
      bgImgRef.current = img;
    };
    img.src = draft.imageSrc;
  }, [draft.type, draft.imageSrc]);

  // Live preview camera stream + real-time canvas rendering
  useEffect(() => {
    if (!videoTrack || !videoRef.current) return;
    const video = videoRef.current;
    video.srcObject = new MediaStream([videoTrack]);
    video.play().catch(() => null);
    if (!maskCanvasRef.current) {
      maskCanvasRef.current = document.createElement("canvas");
    }

    let cancelled = false;
    let busy = false;

    const tick = () => {
      if (cancelled || !canvasRef.current || !videoRef.current) return;
      if (!busy && videoRef.current.readyState >= 2) {
        busy = true;
        renderBackgroundFrame({
          video: videoRef.current,
          outputCanvas: canvasRef.current,
          maskCanvas: maskCanvasRef.current!,
          config: draftRef.current,
          bgElement: bgImgRef.current,
          model: modelRef.current,
        })
          .catch(() => null)
          .finally(() => {
            busy = false;
          });
      }
      setTimeout(() => requestAnimationFrame(tick), 60);
    };
    requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      video.srcObject = null;
    };
  }, [videoTrack]);

  // Lazy-load BodyPix when user previews blur or virtual image
  useEffect(() => {
    if (draft.type !== "blur" && draft.type !== "image") return;
    if (modelRef.current) {
      setPreviewAiState("ready");
      return;
    }
    let cancelled = false;
    setPreviewAiState("loading");
    loadBodyPixModel()
      .then((m) => {
        if (!cancelled) {
          modelRef.current = m;
          setPreviewAiState("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setPreviewAiState("fallback");
      });
    return () => {
      cancelled = true;
    };
  }, [draft.type]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Veuillez sélectionner une image valide (JPG, PNG, WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      if (!dataUrl) return;
      setCustomImages((prev) => [dataUrl, ...prev.slice(0, 3)]);
      setDraft((d) => ({ ...d, type: "image", imageSrc: dataUrl, presetId: null }));
    };
    reader.readAsDataURL(file);
  };

  const handleApply = useCallback(() => {
    if (draft.type === "image" && !draft.imageSrc) {
      const first = presets[0]?.full;
      if (first) {
        const next = { ...draft, imageSrc: first, presetId: presets[0].id };
        onApply(next);
        toast.success("Arrière-plan virtuel appliqué en direct !");
        onClose();
        return;
      }
      toast.error("Veuillez choisir ou importer une image.");
      return;
    }
    onApply(draft);
    if (draft.type === "none") {
      toast.info("Effet d'arrière-plan désactivé.");
    } else if (draft.type === "blur") {
      toast.success("Flou d'arrière-plan activé en direct !");
    } else if (draft.type === "studio") {
      toast.success("Éclairage Studio activé en direct !");
    } else {
      toast.success("Arrière-plan virtuel activé en direct !");
    }
    onClose();
  }, [draft, presets, onApply, onClose]);

  const statusBadge =
    previewAiState === "loading" || aiStatus === "loading" ? (
      <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 text-[10px] gap-1">
        <Loader2 className="h-3 w-3 animate-spin" /> Chargement IA…
      </Badge>
    ) : previewAiState === "ready" || aiStatus === "ready" ? (
      <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-[10px] gap-1">
        <ShieldCheck className="h-3 w-3" /> IA Active
      </Badge>
    ) : previewAiState === "fallback" ? (
      <Badge className="bg-zinc-700/60 text-zinc-200 border-zinc-600 text-[10px]">
        Mode léger
      </Badge>
    ) : null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl w-full max-w-4xl max-h-[92dvh] flex flex-col text-white overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800 bg-zinc-900/70 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center shrink-0">
              <NagchiRedEmblemIcon size={20} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-bold text-white truncate">
                  Effets d&apos;arrière-plan
                </h2>
                {statusBadge}
              </div>
              <p className="text-[11px] text-zinc-400">
                Appliqués en temps réel à votre caméra pour toute la classe
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-zinc-300 hover:text-white rounded-xl shrink-0">
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid lg:grid-cols-12 gap-5">
            {/* Live Preview */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative aspect-video bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 shadow-xl">
                {videoTrack ? (
                  <>
                    <video ref={videoRef} className="hidden" autoPlay muted playsInline />
                    <canvas
                      ref={canvasRef}
                      className="w-full h-full object-cover -scale-x-100"
                    />
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-zinc-400 gap-2 p-6 text-center">
                    <ImageIcon className="h-10 w-10 text-zinc-600" />
                    <p className="text-sm font-medium text-zinc-300">Caméra désactivée</p>
                    <p className="text-xs text-zinc-500">
                      Activez votre caméra pour prévisualiser l&apos;effet en direct.
                    </p>
                  </div>
                )}
                {activeConfig.type !== "none" && (
                  <Badge className="absolute top-3 left-3 bg-emerald-600/90 text-white text-[10px] border border-emerald-300/30 shadow">
                    ● Effet actif en direct
                  </Badge>
                )}
              </div>

              {/* Studio Lighting Sliders */}
              <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                  <Sliders className="h-3.5 w-3.5 text-rose-400" />
                  <span>Réglages Studio</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-zinc-400">
                      <span>Luminosité</span>
                      <span className="font-mono text-zinc-200">{draft.brightness}%</span>
                    </div>
                    <Slider
                      value={[draft.brightness]}
                      onValueChange={([v]) => setDraft((d) => ({ ...d, brightness: v }))}
                      min={75}
                      max={135}
                      step={1}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] text-zinc-400">
                      <span>Contraste</span>
                      <span className="font-mono text-zinc-200">{draft.contrast}%</span>
                    </div>
                    <Slider
                      value={[draft.contrast]}
                      onValueChange={([v]) => setDraft((d) => ({ ...d, contrast: v }))}
                      min={80}
                      max={130}
                      step={1}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Controls */}
            <div className="lg:col-span-5 space-y-4">
              {/* Effect Mode Grid */}
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Mode d&apos;effet
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { type: "none" as const, label: "Aucun effet", Icon: Ban },
                    { type: "studio" as const, label: "Studio Lumière", Icon: Sun },
                    { type: "blur" as const, label: "Flou arrière-plan", Icon: Droplets },
                    { type: "image" as const, label: "Fond virtuel", Icon: ImageIcon },
                  ].map(({ type, label, Icon }) => {
                    const selected = draft.type === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setDraft((d) => ({
                            ...d,
                            type,
                            imageSrc:
                              type === "image" && !d.imageSrc ? presets[0]?.full || null : d.imageSrc,
                            presetId:
                              type === "image" && !d.presetId ? presets[0]?.id || null : d.presetId,
                          }));
                        }}
                        className={cn(
                          "flex items-center gap-2 p-2.5 rounded-xl border text-left text-xs font-semibold transition-all",
                          selected
                            ? "bg-rose-500/15 border-rose-500/70 text-white shadow-sm"
                            : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-600"
                        )}
                      >
                        <Icon className={cn("h-4 w-4 shrink-0", selected ? "text-rose-400" : "text-zinc-400")} />
                        <span className="truncate">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Blur Options */}
              {draft.type === "blur" && (
                <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-3.5 space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-zinc-300">
                      <span>Intensité du flou</span>
                      <span className="font-mono text-rose-300">{draft.blurAmount}px</span>
                    </div>
                    <Slider
                      value={[draft.blurAmount]}
                      onValueChange={([v]) => setDraft((d) => ({ ...d, blurAmount: v }))}
                      min={4}
                      max={24}
                      step={1}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-zinc-300">
                      <span>Lissage des contours</span>
                      <span className="font-mono text-rose-300">{draft.edgeBlur}px</span>
                    </div>
                    <Slider
                      value={[draft.edgeBlur]}
                      onValueChange={([v]) => setDraft((d) => ({ ...d, edgeBlur: v }))}
                      min={1}
                      max={8}
                      step={1}
                    />
                  </div>
                </div>
              )}

              {/* Virtual Background Presets */}
              {draft.type === "image" && (
                <div className="space-y-3">
                  <Label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                    Décors intégrés
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    {presets.map((preset) => {
                      const selected = draft.presetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() =>
                            setDraft((d) => ({
                              ...d,
                              type: "image",
                              presetId: preset.id,
                              imageSrc: preset.full,
                            }))
                          }
                          className={cn(
                            "relative aspect-video rounded-xl overflow-hidden border-2 transition-all group",
                            selected
                              ? "border-rose-500 ring-2 ring-rose-500/35"
                              : "border-zinc-800 hover:border-zinc-500"
                          )}
                        >
                          {preset.thumb && (
                            <img
                              src={preset.thumb}
                              alt={preset.label}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          )}
                          <div className="absolute inset-x-0 bottom-0 px-2 py-1 bg-gradient-to-t from-black/85 to-transparent flex items-center justify-between">
                            <span className="text-[10px] font-semibold text-white truncate">
                              {preset.label}
                            </span>
                            {selected && <Check className="h-3 w-3 text-rose-400 shrink-0" />}
                          </div>
                        </button>
                      );
                    })}
                    {customImages.map((src, idx) => {
                      const selected = draft.imageSrc === src && draft.presetId === null;
                      return (
                        <button
                          key={`custom-${idx}`}
                          type="button"
                          onClick={() =>
                            setDraft((d) => ({ ...d, type: "image", presetId: null, imageSrc: src }))
                          }
                          className={cn(
                            "relative aspect-video rounded-xl overflow-hidden border-2 transition-all",
                            selected ? "border-rose-500 ring-2 ring-rose-500/35" : "border-zinc-800"
                          )}
                        >
                          <img src={src} alt="Image importée" className="w-full h-full object-cover" />
                          <span className="absolute bottom-0 inset-x-0 text-[10px] bg-black/75 text-white px-2 py-0.5 truncate">
                            Perso {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <input
                      id="nagchi-bg-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="w-full border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 gap-2 rounded-xl"
                      onClick={() => document.getElementById("nagchi-bg-upload")?.click()}
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Importer une image personnelle
                    </Button>
                  </div>
                </div>
              )}

              {/* Segmentation Quality */}
              {(draft.type === "blur" || draft.type === "image") && (
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-semibold text-zinc-400">
                    Précision du détourage IA
                  </Label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {([
                      ["fast", "Rapide"],
                      ["balanced", "Équilibrée"],
                      ["high", "Précise"],
                    ] as const).map(([q, lbl]) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setDraft((d) => ({ ...d, quality: q }))}
                        className={cn(
                          "py-1.5 rounded-lg text-[11px] font-semibold border transition-colors",
                          draft.quality === q
                            ? "bg-indigo-600 border-indigo-400 text-white"
                            : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800"
                        )}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-t border-zinc-800 bg-zinc-900/70 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-zinc-400 hover:text-white"
            onClick={() => {
              setDraft(DEFAULT_BG_EFFECT);
              onApply(DEFAULT_BG_EFFECT);
              toast.info("Effet réinitialisé");
            }}
          >
            Désactiver
          </Button>
          <div className="flex items-center gap-2">
            <Button type="button" variant="outline" size="sm" className="border-zinc-700 text-zinc-200" onClick={onClose}>
              Annuler
            </Button>
            <Button
              type="button"
              size="sm"
              className="bg-rose-600 hover:bg-rose-500 text-white font-semibold px-5 rounded-xl"
              onClick={handleApply}
            >
              Appliquer en direct
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
