"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import {
  Pencil,
  Highlighter,
  Eraser,
  Minus,
  ArrowUpRight,
  Square,
  Circle,
  Triangle,
  Type,
  Sigma,
  Pointer,
  Trash2,
  Download,
  Undo2,
  Redo2,
  X,
  Plus,
  ChevronLeft,
  ChevronRight,
  Lock,
  Unlock,
  Grid3X3,
  Axis3D,
  File,
  Minimize2,
  Maximize2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { RoomEvent, RemoteParticipant } from "livekit-client";
import type { Room } from "livekit-client";
import katex from "katex";
import "katex/dist/katex.min.css";

interface WhiteboardProps {
  room: Room;
  isTeacher: boolean;
  onClose: () => void;
}

type Tool =
  | "pen"
  | "highlighter"
  | "eraser"
  | "line"
  | "arrow"
  | "rectangle"
  | "circle"
  | "triangle"
  | "text"
  | "math"
  | "laser";

type BackgroundType = "blank" | "grid" | "axes" | "chalkboard";

interface DrawAction {
  id: string;
  tool: Exclude<Tool, "laser">;
  points?: number[]; // normalized [x0, y0, x1, y1, ...] in [0, 1]
  color: string;
  width: number; // normalized stroke width relative to min(width, height) * 1000
  text?: string;
  latex?: string;
  x?: number; // normalized [0, 1]
  y?: number; // normalized [0, 1]
  x2?: number; // normalized [0, 1]
  y2?: number; // normalized [0, 1]
  authorId?: string;
}

interface BoardPage {
  id: string;
  background: BackgroundType;
  actions: DrawAction[];
  undone: DrawAction[];
}

interface LaserDot {
  id: string;
  x: number;
  y: number;
  authorName: string;
  updatedAt: number;
}

const LIGHT_COLORS = [
  "#111827",
  "#2563EB",
  "#DC2626",
  "#059669",
  "#7C3AED",
  "#EA580C",
  "#0891B2",
  "#FFFFFF",
];

const CHALK_COLORS = [
  "#F8FAFC",
  "#FDE047",
  "#67E8F9",
  "#86EFAC",
  "#FDA4AF",
  "#C4B5FD",
  "#FDBA74",
  "#111827",
];

const MATH_SNIPPETS: Array<{ label: string; latex: string }> = [
  { label: "a/b", latex: "\\frac{a}{b}" },
  { label: "√x", latex: "\\sqrt{x}" },
  { label: "x²", latex: "x^{2}" },
  { label: "u⃗", latex: "\\overrightarrow{AB}" },
  { label: "lim", latex: "\\lim_{x \\to +\\infty} f(x)" },
  { label: "∫", latex: "\\int_{a}^{b} f(x)\\,dx" },
  { label: "∑", latex: "\\sum_{k=1}^{n} u_k" },
  { label: "Δ", latex: "\\Delta = b^2 - 4ac" },
  { label: "π", latex: "\\pi" },
  { label: "ℝ", latex: "\\mathbb{R}" },
  { label: "≤", latex: "\\le" },
  { label: "≥", latex: "\\ge" },
  { label: "⇒", latex: "\\implies" },
  { label: "⇔", latex: "\\iff" },
  { label: "∈", latex: "\\in" },
  { label: "∀", latex: "\\forall" },
];

function createEmptyPage(background: BackgroundType = "grid"): BoardPage {
  return {
    id: `page-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    background,
    actions: [],
    undone: [],
  };
}

function drawBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  background: BackgroundType
) {
  ctx.save();
  if (background === "chalkboard") {
    ctx.fillStyle = "#143025";
    ctx.fillRect(0, 0, width, height);
    // subtle chalk dust vignette
    const grad = ctx.createRadialGradient(
      width / 2,
      height / 2,
      Math.min(width, height) * 0.15,
      width / 2,
      height / 2,
      Math.max(width, height) * 0.72
    );
    grad.addColorStop(0, "rgba(255,255,255,0.03)");
    grad.addColorStop(1, "rgba(0,0,0,0.22)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
    return;
  }

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);

  if (background === "blank") {
    ctx.restore();
    return;
  }

  const step = Math.max(24, Math.min(44, Math.round(Math.min(width, height) / 16)));
  const cx = Math.round(width / 2);
  const cy = Math.round(height / 2);

  // Minor grid
  ctx.strokeStyle = background === "axes" ? "#E2E8F0" : "#E5E7EB";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = cx % step; x < width; x += step) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
  }
  for (let y = cy % step; y < height; y += step) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
  }
  ctx.stroke();

  if (background === "axes") {
    // Axes lines
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, cy);
    ctx.lineTo(width - 16, cy);
    ctx.moveTo(cx, height - 16);
    ctx.lineTo(cx, 16);
    ctx.stroke();

    // Arrow heads
    ctx.fillStyle = "#1E293B";
    ctx.beginPath();
    ctx.moveTo(width - 12, cy);
    ctx.lineTo(width - 24, cy - 6);
    ctx.lineTo(width - 24, cy + 6);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx, 12);
    ctx.lineTo(cx - 6, 24);
    ctx.lineTo(cx + 6, 24);
    ctx.closePath();
    ctx.fill();

    // Tick marks & numeric labels
    ctx.font = "600 11px system-ui, sans-serif";
    ctx.fillStyle = "#475569";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let i = -20; i <= 20; i++) {
      if (i === 0) continue;
      const x = cx + i * step;
      if (x > 28 && x < width - 32) {
        ctx.beginPath();
        ctx.moveTo(x, cy - 4);
        ctx.lineTo(x, cy + 4);
        ctx.stroke();
        ctx.fillText(String(i), x, cy + 7);
      }
    }

    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let j = -15; j <= 15; j++) {
      if (j === 0) continue;
      const y = cy - j * step;
      if (y > 28 && y < height - 28) {
        ctx.beginPath();
        ctx.moveTo(cx - 4, y);
        ctx.lineTo(cx + 4, y);
        ctx.stroke();
        ctx.fillText(String(j), cx - 8, y);
      }
    }

    // Origin and unit vectors
    ctx.font = "italic bold 13px Georgia, serif";
    ctx.fillStyle = "#0F172A";
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText("O", cx - 7, cy + 7);
    ctx.fillText("x", width - 16, cy + 10);
    ctx.textAlign = "left";
    ctx.fillText("y", cx + 10, 14);

    // Blue unit vectors i and j
    ctx.strokeStyle = "#2563EB";
    ctx.fillStyle = "#2563EB";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + step, cy);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, cy - step);
    ctx.stroke();

    ctx.font = "italic bold 12px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText("i⃗", cx + step * 0.55, cy - 5);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("j⃗", cx + 7, cy - step * 0.55);
  }

  ctx.restore();
}

function drawActionOnCanvas(
  ctx: CanvasRenderingContext2D,
  action: DrawAction,
  width: number,
  height: number,
  includeOverlays = false
) {
  const scale = Math.max(1, Math.min(width, height) / 700);
  const strokeW = Math.max(1, action.width * scale);

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (action.tool === "pen" && action.points && action.points.length >= 2) {
    ctx.strokeStyle = action.color;
    ctx.lineWidth = strokeW;
    ctx.beginPath();
    ctx.moveTo(action.points[0] * width, action.points[1] * height);
    if (action.points.length === 2) {
      ctx.lineTo(action.points[0] * width + 0.1, action.points[1] * height + 0.1);
    } else {
      for (let i = 2; i < action.points.length - 2; i += 2) {
        const xc = ((action.points[i] + action.points[i + 2]) / 2) * width;
        const yc = ((action.points[i + 1] + action.points[i + 3]) / 2) * height;
        ctx.quadraticCurveTo(
          action.points[i] * width,
          action.points[i + 1] * height,
          xc,
          yc
        );
      }
      const last = action.points.length - 2;
      ctx.lineTo(action.points[last] * width, action.points[last + 1] * height);
    }
    ctx.stroke();
  } else if (action.tool === "highlighter" && action.points && action.points.length >= 2) {
    ctx.globalAlpha = 0.32;
    ctx.strokeStyle = action.color;
    ctx.lineWidth = Math.max(10, strokeW * 4);
    ctx.beginPath();
    ctx.moveTo(action.points[0] * width, action.points[1] * height);
    for (let i = 2; i < action.points.length; i += 2) {
      ctx.lineTo(action.points[i] * width, action.points[i + 1] * height);
    }
    ctx.stroke();
  } else if (action.tool === "eraser" && action.points && action.points.length >= 2) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.strokeStyle = "rgba(0,0,0,1)";
    ctx.lineWidth = Math.max(14, strokeW * 4.5);
    ctx.beginPath();
    ctx.moveTo(action.points[0] * width, action.points[1] * height);
    for (let i = 2; i < action.points.length; i += 2) {
      ctx.lineTo(action.points[i] * width, action.points[i + 1] * height);
    }
    ctx.stroke();
  } else if (
    action.tool === "line" &&
    action.x !== undefined &&
    action.y !== undefined &&
    action.x2 !== undefined &&
    action.y2 !== undefined
  ) {
    ctx.strokeStyle = action.color;
    ctx.lineWidth = strokeW;
    ctx.beginPath();
    ctx.moveTo(action.x * width, action.y * height);
    ctx.lineTo(action.x2 * width, action.y2 * height);
    ctx.stroke();
  } else if (
    action.tool === "arrow" &&
    action.x !== undefined &&
    action.y !== undefined &&
    action.x2 !== undefined &&
    action.y2 !== undefined
  ) {
    const x1 = action.x * width;
    const y1 = action.y * height;
    const x2 = action.x2 * width;
    const y2 = action.y2 * height;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const headLen = Math.max(12, strokeW * 4.2);

    ctx.strokeStyle = action.color;
    ctx.fillStyle = action.color;
    ctx.lineWidth = strokeW;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  } else if (
    action.tool === "rectangle" &&
    action.x !== undefined &&
    action.y !== undefined &&
    action.x2 !== undefined &&
    action.y2 !== undefined
  ) {
    ctx.strokeStyle = action.color;
    ctx.lineWidth = strokeW;
    const rx = Math.min(action.x, action.x2) * width;
    const ry = Math.min(action.y, action.y2) * height;
    const rw = Math.abs(action.x2 - action.x) * width;
    const rh = Math.abs(action.y2 - action.y) * height;
    ctx.strokeRect(rx, ry, rw, rh);
  } else if (
    action.tool === "circle" &&
    action.x !== undefined &&
    action.y !== undefined &&
    action.x2 !== undefined &&
    action.y2 !== undefined
  ) {
    ctx.strokeStyle = action.color;
    ctx.lineWidth = strokeW;
    const cx = ((action.x + action.x2) / 2) * width;
    const cy = ((action.y + action.y2) / 2) * height;
    const rx = (Math.abs(action.x2 - action.x) * width) / 2;
    const ry = (Math.abs(action.y2 - action.y) * height) / 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (
    action.tool === "triangle" &&
    action.x !== undefined &&
    action.y !== undefined &&
    action.x2 !== undefined &&
    action.y2 !== undefined
  ) {
    ctx.strokeStyle = action.color;
    ctx.lineWidth = strokeW;
    const ax = action.x * width;
    const ay = action.y * height;
    const bx = action.x * width;
    const by = action.y2 * height;
    const cx = action.x2 * width;
    const cy = action.y2 * height;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(cx, cy);
    ctx.closePath();
    ctx.stroke();

    // Right-angle square marker at B
    const sq = Math.min(18, Math.abs(cx - bx) * 0.25, Math.abs(by - ay) * 0.25);
    if (sq > 4) {
      const dirX = cx >= bx ? 1 : -1;
      const dirY = ay >= by ? 1 : -1;
      ctx.lineWidth = Math.max(1, strokeW * 0.7);
      ctx.beginPath();
      ctx.moveTo(bx + dirX * sq, by);
      ctx.lineTo(bx + dirX * sq, by + dirY * sq);
      ctx.lineTo(bx, by + dirY * sq);
      ctx.stroke();
    }
  } else if (
    includeOverlays &&
    action.tool === "text" &&
    action.text &&
    action.x !== undefined &&
    action.y !== undefined
  ) {
    ctx.fillStyle = action.color;
    ctx.font = `600 ${Math.round(Math.max(14, action.width * 5) * scale)}px system-ui, sans-serif`;
    ctx.textBaseline = "top";
    action.text.split("\n").forEach((line, i) => {
      ctx.fillText(line, action.x! * width, action.y! * height + i * Math.round(Math.max(20, action.width * 6) * scale));
    });
  } else if (
    includeOverlays &&
    action.tool === "math" &&
    action.latex &&
    action.x !== undefined &&
    action.y !== undefined
  ) {
    ctx.fillStyle = action.color;
    ctx.font = `italic 600 ${Math.round(18 * scale)}px Cambria Math, Georgia, serif`;
    ctx.textBaseline = "top";
    ctx.fillText(action.latex, action.x * width, action.y * height);
  }

  ctx.restore();
}

export function Whiteboard({ room, isTeacher, onClose }: WhiteboardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const inkCanvasRef = useRef<HTMLCanvasElement>(null);

  const [pages, setPages] = useState<BoardPage[]>(() => [createEmptyPage("grid")]);
  const [pageIndex, setPageIndex] = useState(0);
  const [tool, setTool] = useState<Tool>("pen");
  const [color, setColor] = useState("#111827");
  const [lineWidth, setLineWidth] = useState(3);
  const [allowStudentDraw, setAllowStudentDraw] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [canvasSize, setCanvasSize] = useState({ width: 960, height: 540 });

  // Drawing refs
  const isDrawingRef = useRef(false);
  const currentPointsRef = useRef<number[]>([]);
  const shapeStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastLaserSendRef = useRef(0);

  // Laser dots
  const [laserDots, setLaserDots] = useState<LaserDot[]>([]);

  // Text / LaTeX input modals
  const [editorMode, setEditorMode] = useState<null | "math" | "text">(null);
  const [editorValue, setEditorValue] = useState("");
  const [editorPos, setEditorPos] = useState<{ x: number; y: number }>({ x: 0.25, y: 0.25 });

  const canDraw = isTeacher || allowStudentDraw;
  const currentPage = pages[pageIndex] || pages[0];
  const palette = currentPage?.background === "chalkboard" ? CHALK_COLORS : LIGHT_COLORS;

  // Keep refs to latest state for LiveKit sync listener
  const pagesRef = useRef(pages);
  const pageIndexRef = useRef(pageIndex);
  const allowStudentDrawRef = useRef(allowStudentDraw);
  useEffect(() => {
    pagesRef.current = pages;
    pageIndexRef.current = pageIndex;
    allowStudentDrawRef.current = allowStudentDraw;
  }, [pages, pageIndex, allowStudentDraw]);

  const sendPacket = useCallback(
    (payload: Record<string, unknown>, reliable = true) => {
      try {
        const data = new TextEncoder().encode(JSON.stringify(payload));
        room.localParticipant.publishData(data, { reliable });
      } catch (err) {
        console.error("Whiteboard publish error:", err);
      }
    },
    [room]
  );

  // Redraw background & ink layer
  const redrawAll = useCallback(
    (previewAction?: DrawAction) => {
      const bgCanvas = bgCanvasRef.current;
      const inkCanvas = inkCanvasRef.current;
      if (!bgCanvas || !inkCanvas || !currentPage) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvasSize;

      for (const c of [bgCanvas, inkCanvas]) {
        if (c.width !== Math.round(width * dpr) || c.height !== Math.round(height * dpr)) {
          c.width = Math.round(width * dpr);
          c.height = Math.round(height * dpr);
        }
      }

      const bgCtx = bgCanvas.getContext("2d");
      if (bgCtx) {
        bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawBackground(bgCtx, width, height, currentPage.background);
      }

      const inkCtx = inkCanvas.getContext("2d");
      if (inkCtx) {
        inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        inkCtx.clearRect(0, 0, width, height);
        currentPage.actions.forEach((action) => {
          if (action.tool !== "math" && action.tool !== "text") {
            drawActionOnCanvas(inkCtx, action, width, height, false);
          }
        });
        if (previewAction) {
          drawActionOnCanvas(inkCtx, previewAction, width, height, false);
        }
      }
    },
    [canvasSize, currentPage]
  );

  useEffect(() => {
    redrawAll();
  }, [redrawAll]);

  // Observe container resize
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        setCanvasSize({ width: rect.width, height: rect.height });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Expire stale laser dots
  useEffect(() => {
    if (laserDots.length === 0) return;
    const timer = setInterval(() => {
      const now = Date.now();
      setLaserDots((prev) => prev.filter((dot) => now - dot.updatedAt < 1800));
    }, 300);
    return () => clearInterval(timer);
  }, [laserDots.length]);

  // Request current board state when joining
  useEffect(() => {
    if (!isTeacher) {
      sendPacket({ type: "wb-sync-request" });
    }
  }, [isTeacher, sendPacket]);

  // Listen for remote whiteboard messages
  useEffect(() => {
    const onDataReceived = (payload: Uint8Array, participant?: RemoteParticipant) => {
      try {
        const msg = JSON.parse(new TextDecoder().decode(payload));
        if (typeof msg?.type !== "string") return;

        if (msg.type === "wb-action" && msg.action && msg.pageId) {
          setPages((prev) =>
            prev.map((page) => {
              if (page.id !== msg.pageId) return page;
              if (page.actions.some((a) => a.id === msg.action.id)) return page;
              return { ...page, actions: [...page.actions, msg.action], undone: [] };
            })
          );
        } else if (msg.type === "wb-undo" && msg.pageId) {
          setPages((prev) =>
            prev.map((page) => {
              if (page.id !== msg.pageId || page.actions.length === 0) return page;
              const last = page.actions[page.actions.length - 1];
              return {
                ...page,
                actions: page.actions.slice(0, -1),
                undone: [...page.undone, last],
              };
            })
          );
        } else if (msg.type === "wb-redo" && msg.pageId) {
          setPages((prev) =>
            prev.map((page) => {
              if (page.id !== msg.pageId || page.undone.length === 0) return page;
              const restored = page.undone[page.undone.length - 1];
              return {
                ...page,
                actions: [...page.actions, restored],
                undone: page.undone.slice(0, -1),
              };
            })
          );
        } else if (msg.type === "wb-clear" && msg.pageId) {
          setPages((prev) =>
            prev.map((page) =>
              page.id === msg.pageId ? { ...page, actions: [], undone: [] } : page
            )
          );
        } else if (msg.type === "wb-bg" && msg.pageId && msg.background) {
          setPages((prev) =>
            prev.map((page) =>
              page.id === msg.pageId ? { ...page, background: msg.background } : page
            )
          );
        } else if (msg.type === "wb-pages-replace" && Array.isArray(msg.pages) && msg.pages.length > 0) {
          setPages(msg.pages);
          if (typeof msg.pageIndex === "number") {
            setPageIndex(Math.min(msg.pages.length - 1, Math.max(0, msg.pageIndex)));
          }
        } else if (msg.type === "wb-page-index" && typeof msg.pageIndex === "number") {
          setPageIndex((prev) =>
            msg.pageIndex >= 0 && msg.pageIndex < pagesRef.current.length ? msg.pageIndex : prev
          );
        } else if (msg.type === "wb-permission" && typeof msg.allowStudentDraw === "boolean") {
          setAllowStudentDraw(msg.allowStudentDraw);
          if (!isTeacher) {
            toast.info(
              msg.allowStudentDraw
                ? "L'enseignant vous autorise maintenant à écrire sur le tableau."
                : "Tableau blanc passé en lecture seule."
            );
          }
        } else if (msg.type === "wb-laser" && typeof msg.x === "number" && typeof msg.y === "number") {
          const senderId = participant?.identity || msg.id || "laser";
          const senderName = participant?.name || msg.name || "Intervenant";
          setLaserDots((prev) => {
            const others = prev.filter((d) => d.id !== senderId);
            return [...others, { id: senderId, x: msg.x, y: msg.y, authorName: senderName, updatedAt: Date.now() }];
          });
        } else if (msg.type === "wb-sync-request" && isTeacher) {
          sendPacket({
            type: "wb-pages-replace",
            pages: pagesRef.current,
            pageIndex: pageIndexRef.current,
          });
          sendPacket({
            type: "wb-permission",
            allowStudentDraw: allowStudentDrawRef.current,
          });
        }
      } catch {
        // Ignore unrelated data packets
      }
    };

    room.on(RoomEvent.DataReceived, onDataReceived);
    return () => {
      room.off(RoomEvent.DataReceived, onDataReceived);
    };
  }, [room, isTeacher, sendPacket]);

  const getNormPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width))),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / Math.max(1, rect.height))),
    };
  };

  const commitAction = useCallback(
    (action: DrawAction) => {
      const targetPageId = currentPage.id;
      setPages((prev) =>
        prev.map((page) =>
          page.id === targetPageId
            ? { ...page, actions: [...page.actions, action], undone: [] }
            : page
        )
      );
      sendPacket({ type: "wb-action", pageId: targetPageId, action });
    },
    [currentPage.id, sendPacket]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!canDraw) return;
    const pt = getNormPoint(e);

    if (tool === "laser") {
      e.currentTarget.setPointerCapture(e.pointerId);
      isDrawingRef.current = true;
      const now = Date.now();
      setLaserDots((prev) => [
        ...prev.filter((d) => d.id !== room.localParticipant.identity),
        {
          id: room.localParticipant.identity,
          x: pt.x,
          y: pt.y,
          authorName: room.localParticipant.name || "Vous",
          updatedAt: now,
        },
      ]);
      sendPacket({ type: "wb-laser", x: pt.x, y: pt.y, name: room.localParticipant.name || "Vous" }, false);
      return;
    }

    if (tool === "math") {
      setEditorPos(pt);
      setEditorValue("");
      setEditorMode("math");
      return;
    }

    if (tool === "text") {
      setEditorPos(pt);
      setEditorValue("");
      setEditorMode("text");
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;

    if (tool === "pen" || tool === "highlighter" || tool === "eraser") {
      currentPointsRef.current = [pt.x, pt.y];
      redrawAll({
        id: "preview",
        tool,
        points: [pt.x, pt.y],
        color,
        width: lineWidth,
      });
    } else {
      shapeStartRef.current = pt;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !canDraw) return;
    const pt = getNormPoint(e);

    if (tool === "laser") {
      const now = Date.now();
      setLaserDots((prev) => [
        ...prev.filter((d) => d.id !== room.localParticipant.identity),
        {
          id: room.localParticipant.identity,
          x: pt.x,
          y: pt.y,
          authorName: room.localParticipant.name || "Vous",
          updatedAt: now,
        },
      ]);
      if (now - lastLaserSendRef.current > 40) {
        lastLaserSendRef.current = now;
        sendPacket({ type: "wb-laser", x: pt.x, y: pt.y, name: room.localParticipant.name || "Vous" }, false);
      }
      return;
    }

    if (tool === "pen" || tool === "highlighter" || tool === "eraser") {
      currentPointsRef.current.push(pt.x, pt.y);
      redrawAll({
        id: "preview",
        tool,
        points: currentPointsRef.current,
        color,
        width: lineWidth,
      });
    } else if (shapeStartRef.current) {
      redrawAll({
        id: "preview",
        tool,
        x: shapeStartRef.current.x,
        y: shapeStartRef.current.y,
        x2: pt.x,
        y2: pt.y,
        color,
        width: lineWidth,
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (tool === "laser") return;

    const pt = getNormPoint(e);
    const id = `${room.localParticipant.identity}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    if (tool === "pen" || tool === "highlighter" || tool === "eraser") {
      const pts = [...currentPointsRef.current];
      currentPointsRef.current = [];
      if (pts.length >= 2) {
        commitAction({
          id,
          tool,
          points: pts,
          color,
          width: lineWidth,
          authorId: room.localParticipant.identity,
        });
      }
    } else if (shapeStartRef.current) {
      const start = shapeStartRef.current;
      shapeStartRef.current = null;
      const dist = Math.hypot(pt.x - start.x, pt.y - start.y);
      if (dist > 0.008) {
        commitAction({
          id,
          tool: tool as Exclude<Tool, "laser">,
          x: start.x,
          y: start.y,
          x2: pt.x,
          y2: pt.y,
          color,
          width: lineWidth,
          authorId: room.localParticipant.identity,
        });
      } else {
        redrawAll();
      }
    }
  };

  const handleCommitEditor = () => {
    const val = editorValue.trim();
    if (!val || !editorMode) {
      setEditorMode(null);
      return;
    }
    const id = `${room.localParticipant.identity}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    if (editorMode === "math") {
      commitAction({
        id,
        tool: "math",
        latex: val,
        x: editorPos.x,
        y: editorPos.y,
        color,
        width: lineWidth,
        authorId: room.localParticipant.identity,
      });
    } else {
      commitAction({
        id,
        tool: "text",
        text: val,
        x: editorPos.x,
        y: editorPos.y,
        color,
        width: lineWidth,
        authorId: room.localParticipant.identity,
      });
    }
    setEditorMode(null);
    setEditorValue("");
  };

  const handleUndo = () => {
    if (!currentPage.actions.length) return;
    setPages((prev) =>
      prev.map((page) => {
        if (page.id !== currentPage.id || page.actions.length === 0) return page;
        const last = page.actions[page.actions.length - 1];
        return { ...page, actions: page.actions.slice(0, -1), undone: [...page.undone, last] };
      })
    );
    sendPacket({ type: "wb-undo", pageId: currentPage.id });
  };

  const handleRedo = () => {
    if (!currentPage.undone.length) return;
    setPages((prev) =>
      prev.map((page) => {
        if (page.id !== currentPage.id || page.undone.length === 0) return page;
        const restored = page.undone[page.undone.length - 1];
        return { ...page, actions: [...page.actions, restored], undone: page.undone.slice(0, -1) };
      })
    );
    sendPacket({ type: "wb-redo", pageId: currentPage.id });
  };

  const handleClear = () => {
    setPages((prev) =>
      prev.map((page) => (page.id === currentPage.id ? { ...page, actions: [], undone: [] } : page))
    );
    sendPacket({ type: "wb-clear", pageId: currentPage.id });
    toast.success("Page effacée");
  };

  const handleChangeBackground = (bg: BackgroundType) => {
    setPages((prev) =>
      prev.map((page) => (page.id === currentPage.id ? { ...page, background: bg } : page))
    );
    if (bg === "chalkboard" && color === "#111827") {
      setColor("#F8FAFC");
    } else if (bg !== "chalkboard" && color === "#F8FAFC") {
      setColor("#111827");
    }
    sendPacket({ type: "wb-bg", pageId: currentPage.id, background: bg });
  };

  const handleAddPage = () => {
    const next = [...pages, createEmptyPage(currentPage.background)];
    const nextIdx = next.length - 1;
    setPages(next);
    setPageIndex(nextIdx);
    sendPacket({ type: "wb-pages-replace", pages: next, pageIndex: nextIdx });
    toast.success(`Page ${next.length} ajoutée`);
  };

  const handleDeletePage = () => {
    if (pages.length <= 1) return;
    const next = pages.filter((_, idx) => idx !== pageIndex);
    const nextIdx = Math.max(0, Math.min(pageIndex, next.length - 1));
    setPages(next);
    setPageIndex(nextIdx);
    sendPacket({ type: "wb-pages-replace", pages: next, pageIndex: nextIdx });
  };

  const handleSwitchPage = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= pages.length) return;
    setPageIndex(nextIdx);
    if (isTeacher) {
      sendPacket({ type: "wb-page-index", pageIndex: nextIdx });
    }
  };

  const handleToggleStudentDraw = () => {
    const next = !allowStudentDraw;
    setAllowStudentDraw(next);
    sendPacket({ type: "wb-permission", allowStudentDraw: next });
    toast.success(
      next
        ? "Les élèves peuvent maintenant écrire sur le tableau"
        : "Tableau réservé à l'enseignant"
    );
  };

  const handleExportPng = () => {
    const { width, height } = canvasSize;
    const out = document.createElement("canvas");
    const scale = 2;
    out.width = Math.round(width * scale);
    out.height = Math.round(height * scale);
    const ctx = out.getContext("2d");
    if (!ctx) return;

    ctx.scale(scale, scale);
    drawBackground(ctx, width, height, currentPage.background);
    currentPage.actions.forEach((action) => {
      drawActionOnCanvas(ctx, action, width, height, true);
    });

    const url = out.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `tableau-nagchi-page-${pageIndex + 1}.png`;
    a.click();
    toast.success(`Page ${pageIndex + 1} exportée en PNG`);
  };

  // Overlay math/text elements
  const overlayItems = useMemo(
    () => currentPage.actions.filter((a) => a.tool === "math" || a.tool === "text"),
    [currentPage.actions]
  );

  const mathPreviewHtml = useMemo(() => {
    if (editorMode !== "math" || !editorValue.trim()) return "";
    return katex.renderToString(editorValue, {
      displayMode: true,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  }, [editorMode, editorValue]);

  const tools: Array<{ id: Tool; icon: React.ComponentType<{ className?: string }>; label: string }> = [
    { id: "pen", icon: Pencil, label: "Stylo" },
    { id: "highlighter", icon: Highlighter, label: "Surligneur" },
    { id: "eraser", icon: Eraser, label: "Gomme" },
    { id: "line", icon: Minus, label: "Ligne" },
    { id: "arrow", icon: ArrowUpRight, label: "Flèche" },
    { id: "rectangle", icon: Square, label: "Rectangle" },
    { id: "circle", icon: Circle, label: "Cercle" },
    { id: "triangle", icon: Triangle, label: "Triangle rect." },
    { id: "text", icon: Type, label: "Texte" },
    { id: "math", icon: Sigma, label: "Formule LaTeX" },
    { id: "laser", icon: Pointer, label: "Pointeur laser" },
  ];

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center",
        isMaximized ? "p-0" : "p-2 sm:p-4"
      )}
    >
      <div
        className={cn(
          "bg-zinc-950 border border-zinc-800 shadow-2xl flex flex-col overflow-hidden w-full text-zinc-100",
          isMaximized ? "h-full rounded-none" : "max-w-[1400px] h-[92vh] rounded-2xl"
        )}
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-zinc-900 border-b border-zinc-800 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center shrink-0">
              <Sigma className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-white truncate">
                Tableau Blanc Mathématique
              </h2>
              <p className="text-[11px] text-zinc-400 hidden sm:block">
                Synchronisé en temps réel • Formules LaTeX • Multi-pages
              </p>
            </div>
            {!isTeacher && !allowStudentDraw && (
              <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-[10px] gap-1">
                <Lock className="h-3 w-3" /> Lecture seule
              </Badge>
            )}
            {!isTeacher && allowStudentDraw && (
              <Badge variant="outline" className="bg-emerald-500/10 text-emerald-300 border-emerald-500/30 text-[10px] gap-1">
                <Unlock className="h-3 w-3" /> Collaboration active
              </Badge>
            )}
          </div>

          {/* Page Navigation */}
          <div className="flex items-center gap-1 bg-zinc-950/70 border border-zinc-800 rounded-xl px-1.5 py-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-zinc-300 hover:text-white"
              onClick={() => handleSwitchPage(pageIndex - 1)}
              disabled={pageIndex === 0}
              title="Page précédente"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-xs font-semibold px-2 min-w-[66px] text-center">
              Page {pageIndex + 1}/{pages.length}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-zinc-300 hover:text-white"
              onClick={() => handleSwitchPage(pageIndex + 1)}
              disabled={pageIndex >= pages.length - 1}
              title="Page suivante"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            {isTeacher && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10"
                  onClick={handleAddPage}
                  title="Ajouter une page"
                >
                  <Plus className="h-4 w-4" />
                </Button>
                {pages.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                    onClick={handleDeletePage}
                    title="Supprimer cette page"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                )}
              </>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5">
            {isTeacher && (
              <Button
                variant={allowStudentDraw ? "default" : "outline"}
                size="sm"
                onClick={handleToggleStudentDraw}
                className={cn(
                  "h-8 text-xs gap-1.5 rounded-xl",
                  allowStudentDraw
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                )}
                title="Autoriser ou bloquer l'écriture des élèves"
              >
                <Users className="h-3.5 w-3.5" />
                <span className="hidden md:inline">
                  {allowStudentDraw ? "Élèves autorisés" : "Autoriser élèves"}
                </span>
              </Button>
            )}

            <Button
              variant="outline"
              size="icon"
              onClick={handleUndo}
              disabled={!canDraw || currentPage.actions.length === 0}
              className="h-8 w-8 border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 rounded-xl"
              title="Annuler"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleRedo}
              disabled={!canDraw || currentPage.undone.length === 0}
              className="h-8 w-8 border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 rounded-xl"
              title="Rétablir"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </Button>
            {isTeacher && (
              <Button
                variant="outline"
                size="icon"
                onClick={handleClear}
                className="h-8 w-8 border-zinc-700 bg-zinc-900 hover:bg-rose-950 text-rose-400 rounded-xl"
                title="Effacer la page"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            )}
            <Button
              variant="outline"
              size="icon"
              onClick={handleExportPng}
              className="h-8 w-8 border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 rounded-xl"
              title="Télécharger en PNG"
            >
              <Download className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsMaximized((prev) => !prev)}
              className="h-8 w-8 border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 rounded-xl hidden sm:inline-flex"
              title={isMaximized ? "Réduire" : "Plein écran"}
            >
              {isMaximized ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8 hover:bg-zinc-800 text-zinc-300 rounded-xl"
              title="Fermer le tableau"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Tools Bar */}
        {canDraw && (
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 px-3 py-2 bg-zinc-900/80 border-b border-zinc-800 shrink-0 overflow-x-auto no-scrollbar">
            {/* Drawing tools */}
            <div className="flex items-center gap-1 bg-zinc-950/80 p-1 rounded-xl border border-zinc-800">
              {tools.map((t) => {
                const Icon = t.icon;
                const active = tool === t.id;
                return (
                  <Button
                    key={t.id}
                    variant={active ? "default" : "ghost"}
                    size="icon"
                    onClick={() => setTool(t.id)}
                    title={t.label}
                    className={cn(
                      "h-8 w-8 rounded-lg",
                      active
                        ? t.id === "laser"
                          ? "bg-red-600 hover:bg-red-600 text-white"
                          : "bg-indigo-600 hover:bg-indigo-600 text-white"
                        : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </Button>
                );
              })}
            </div>

            {/* Background switcher */}
            {isTeacher && (
              <div className="flex items-center gap-1 bg-zinc-950/80 p-1 rounded-xl border border-zinc-800">
                {(
                  [
                    { id: "blank", label: "Blanc", icon: File },
                    { id: "grid", label: "Quadrillage", icon: Grid3X3 },
                    { id: "axes", label: "Repère", icon: Axis3D },
                    { id: "chalkboard", label: "Noir", icon: Square },
                  ] as const
                ).map((bg) => {
                  const Icon = bg.icon;
                  const active = currentPage.background === bg.id;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => handleChangeBackground(bg.id)}
                      className={cn(
                        "flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-colors",
                        active
                          ? "bg-zinc-800 text-white border border-zinc-600"
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60"
                      )}
                      title={`Fond : ${bg.label}`}
                    >
                      <Icon className={cn("h-3 w-3", bg.id === "chalkboard" && "fill-emerald-900 text-emerald-400")} />
                      <span className="hidden lg:inline">{bg.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Color palette */}
            <div className="flex items-center gap-1.5 bg-zinc-950/80 px-2 py-1.5 rounded-xl border border-zinc-800">
              {palette.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={cn(
                    "w-5 h-5 rounded-full border-2 transition-transform",
                    color === c ? "border-indigo-400 scale-125" : "border-zinc-600 hover:scale-110"
                  )}
                  style={{ backgroundColor: c }}
                  title={`Couleur ${c}`}
                />
              ))}
            </div>

            {/* Thickness */}
            <div className="flex items-center gap-2 bg-zinc-950/80 px-3 py-1.5 rounded-xl border border-zinc-800">
              <span className="text-[11px] text-zinc-400 font-medium">Épaisseur</span>
              <Slider
                value={[lineWidth]}
                onValueChange={([v]) => setLineWidth(v)}
                min={1}
                max={14}
                step={1}
                className="w-20 sm:w-24"
              />
              <span className="text-[11px] font-mono text-zinc-300 w-4 text-right">{lineWidth}</span>
            </div>
          </div>
        )}

        {/* Board Area */}
        <div
          ref={containerRef}
          className="flex-1 relative overflow-hidden bg-white select-none touch-none"
        >
          {/* Background Canvas */}
          <canvas
            ref={bgCanvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />

          {/* Ink Canvas */}
          <canvas
            ref={inkCanvasRef}
            className={cn(
              "absolute inset-0 w-full h-full touch-none",
              canDraw
                ? tool === "laser"
                  ? "cursor-none"
                  : tool === "text" || tool === "math"
                    ? "cursor-text"
                    : "cursor-crosshair"
                : "cursor-default"
            )}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />

          {/* Crisp HTML Overlay for Text & Rendered KaTeX Formulas */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {overlayItems.map((item) => {
              if (item.x === undefined || item.y === undefined) return null;
              if (item.tool === "math" && item.latex) {
                const html = katex.renderToString(item.latex, {
                  displayMode: true,
                  throwOnError: false,
                  strict: false,
                  trust: false,
                });
                return (
                  <div
                    key={item.id}
                    className="absolute px-1.5 py-0.5 rounded bg-transparent whitespace-nowrap"
                    style={{
                      left: `${item.x * 100}%`,
                      top: `${item.y * 100}%`,
                      color: item.color,
                      fontSize: `${Math.max(15, item.width * 4 + 10)}px`,
                    }}
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              if (item.tool === "text" && item.text) {
                return (
                  <div
                    key={item.id}
                    className="absolute font-semibold whitespace-pre-wrap leading-snug"
                    style={{
                      left: `${item.x * 100}%`,
                      top: `${item.y * 100}%`,
                      color: item.color,
                      fontSize: `${Math.max(14, item.width * 4 + 8)}px`,
                      maxWidth: "60%",
                    }}
                  >
                    {item.text}
                  </div>
                );
              }
              return null;
            })}

            {/* Ephemeral Laser Pointers */}
            {laserDots.map((dot) => (
              <div
                key={dot.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-75"
                style={{ left: `${dot.x * 100}%`, top: `${dot.y * 100}%` }}
              >
                <div className="relative flex items-center justify-center">
                  <span className="h-6 w-6 rounded-full bg-red-500/35 animate-ping absolute" />
                  <span className="h-3.5 w-3.5 rounded-full bg-red-500 border-2 border-white shadow-[0_0_14px_rgba(239,68,68,0.95)]" />
                </div>
                <span className="absolute left-4 top-2 text-[10px] font-bold bg-red-600 text-white px-1.5 py-0.5 rounded shadow whitespace-nowrap">
                  {dot.authorName}
                </span>
              </div>
            ))}
          </div>

          {/* Inline Math / Text Composer */}
          {editorMode && (
            <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4 z-20">
              <div className="bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl p-5 w-full max-w-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    {editorMode === "math" ? (
                      <>
                        <Sigma className="h-4 w-4 text-indigo-400" />
                        Insérer une formule mathématique (LaTeX)
                      </>
                    ) : (
                      <>
                        <Type className="h-4 w-4 text-blue-400" />
                        Insérer du texte
                      </>
                    )}
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-zinc-400 hover:text-white"
                    onClick={() => setEditorMode(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {editorMode === "math" && (
                  <div className="flex flex-wrap gap-1.5">
                    {MATH_SNIPPETS.map((s) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setEditorValue((prev) => `${prev}${prev ? " " : ""}${s.latex}`)}
                        className="px-2 py-1 text-xs font-semibold rounded-lg bg-zinc-800 hover:bg-indigo-600 text-zinc-200 hover:text-white border border-zinc-700 transition-colors"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}

                <Input
                  value={editorValue}
                  onChange={(e) => setEditorValue(e.target.value)}
                  placeholder={
                    editorMode === "math"
                      ? "Ex : x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}"
                      : "Saisissez votre annotation..."
                  }
                  className="bg-zinc-950 border-zinc-700 text-white font-mono text-sm"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleCommitEditor();
                    }
                    if (e.key === "Escape") {
                      e.preventDefault();
                      e.stopPropagation();
                      setEditorMode(null);
                    }
                  }}
                  autoFocus
                />

                {editorMode === "math" && (
                  <div className="min-h-[64px] rounded-xl bg-white text-zinc-900 p-3 flex items-center justify-center overflow-x-auto border border-zinc-200">
                    {mathPreviewHtml ? (
                      <div dangerouslySetInnerHTML={{ __html: mathPreviewHtml }} />
                    ) : (
                      <span className="text-xs text-zinc-400 italic">
                        Aperçu en direct de votre formule...
                      </span>
                    )}
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setEditorMode(null)} className="border-zinc-700 text-zinc-200">
                    Annuler
                  </Button>
                  <Button onClick={handleCommitEditor} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    Placer sur le tableau
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
