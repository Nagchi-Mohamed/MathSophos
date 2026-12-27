import { compile, EvalFunction } from "mathjs";
import { compileGeoGebraCommands } from "@/lib/geogebra-compiler";
import { renderMathCaptionHtml } from "@/lib/math-caption";

export interface GeoGebraAnimationSpec {
  slider?: string;
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  autoPlay?: boolean;
  speed?: number;
  description?: string;
}

export interface PlotFunctionSpec {
  expr: string;
  label?: string;
  color?: string;
  dashed?: boolean;
  domain?: [number, number];
}

export interface PlotSpec {
  type: "plot";
  title?: string;
  caption?: string;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  grid?: boolean;
  ggbCommands?: string[];
  animation?: GeoGebraAnimationSpec;
  functions?: PlotFunctionSpec[];
  asymptotes?: Array<{
    axis?: "x" | "y" | "vertical" | "horizontal";
    value?: number;
    expr?: string;
    label?: string;
    color?: string;
  }>;
  tangents?: Array<{
    at: number;
    expr?: string;
    slope?: number;
    y0?: number;
    label?: string;
    color?: string;
  }>;
  integrals?: Array<{
    expr?: string;
    from: number;
    to: number;
    color?: string;
    label?: string;
  }>;
  points?: Array<{
    x: number;
    y: number;
    label?: string;
    color?: string;
    hollow?: boolean;
  }>;
}

export type GeometryPointRef =
  | string
  | [number, number]
  | { x: number; y: number };

export type GeometryConstruction =
  | { op: "triangleSSS"; pts: [string, string, string]; ab: number; ac: number; bc: number; origin?: [number, number] }
  | { op: "rightTriangle"; pts: [string, string, string]; len1: number; len2: number; origin?: [number, number] }
  | { op: "isoscelesTriangle"; pts: [string, string, string]; base: number; height: number; origin?: [number, number] }
  | { op: "equilateralTriangle"; pts: [string, string, string]; side: number; origin?: [number, number] }
  | { op: "onSegment"; out: string; from: GeometryPointRef; to: GeometryPointRef; ratio?: number; distance?: number }
  | { op: "midpoint"; out: string; a: GeometryPointRef; b: GeometryPointRef }
  | { op: "parallelIntersect"; out: string; through: GeometryPointRef; parallelTo: [GeometryPointRef, GeometryPointRef]; line: [GeometryPointRef, GeometryPointRef] }
  | { op: "intersectLines"; out: string; l1: [GeometryPointRef, GeometryPointRef]; l2: [GeometryPointRef, GeometryPointRef] }
  | { op: "orthoproject"; out: string; point: GeometryPointRef; line: [GeometryPointRef, GeometryPointRef] }
  | { op: "perpendicular"; out: string; at: GeometryPointRef; to: [GeometryPointRef, GeometryPointRef]; length: number }
  | { op: "circumcircle"; outCenter: string; pts: [GeometryPointRef, GeometryPointRef, GeometryPointRef]; draw?: boolean; dashed?: boolean; stroke?: string }
  | { op: "incircle"; outCenter: string; pts: [GeometryPointRef, GeometryPointRef, GeometryPointRef]; draw?: boolean; dashed?: boolean; stroke?: string }
  | { op: "reflectPoint"; out: string; point: GeometryPointRef; center: GeometryPointRef }
  | { op: "reflectLine"; out: string; point: GeometryPointRef; line: [GeometryPointRef, GeometryPointRef] }
  | { op: "rotate"; out: string; point: GeometryPointRef; center: GeometryPointRef; angleDeg: number }
  | { op: "translate"; out: string; point: GeometryPointRef; vec: [GeometryPointRef, GeometryPointRef] }
  | { op: "homothety"; out: string; point: GeometryPointRef; center: GeometryPointRef; k: number }
  | { op: "circlePointAngle"; out: string; center: GeometryPointRef; radius: number; angleDeg: number };

export interface GeometrySpec {
  type: "geometry";
  title?: string;
  caption?: string;
  xRange?: [number, number];
  yRange?: [number, number];
  showGrid?: boolean;
  showAxes?: boolean;
  ggbCommands?: string[];
  animation?: GeoGebraAnimationSpec;
  constructions?: GeometryConstruction[];
  points?: Record<
    string,
    | [number, number]
    | {
        x: number;
        y: number;
        label?: string;
        offset?: [number, number];
        hollow?: boolean;
        hidden?: boolean;
        color?: string;
      }
  >;
  polygons?: Array<{
    points: GeometryPointRef[];
    fill?: string;
    fillOpacity?: number;
    stroke?: string;
    dashed?: boolean;
    label?: string;
  }>;
  circles?: Array<{
    center: GeometryPointRef;
    radius: number;
    stroke?: string;
    fill?: string;
    dashed?: boolean;
    label?: string;
  }>;
  arcs?: Array<{
    center: GeometryPointRef;
    from: GeometryPointRef;
    to: GeometryPointRef;
    radius?: number;
    color?: string;
    strokeWidth?: number;
    largeArc?: boolean;
    label?: string;
  }>;
  segments?: Array<{
    from: GeometryPointRef;
    to: GeometryPointRef;
    dashed?: boolean;
    color?: string;
    ticks?: number;
    arrowEnd?: boolean;
    arrowBoth?: boolean;
    label?: string;
  }>;
  lines?: Array<{
    from: GeometryPointRef;
    to: GeometryPointRef;
    kind?: "line" | "ray";
    dashed?: boolean;
    color?: string;
    label?: string;
  }>;
  vectors?: Array<{
    from: GeometryPointRef;
    to: GeometryPointRef;
    color?: string;
    label?: string;
  }>;
  rightAngles?: Array<{
    a: GeometryPointRef;
    vertex: GeometryPointRef;
    c: GeometryPointRef;
    color?: string;
  }>;
  angles?: Array<{
    a: GeometryPointRef;
    vertex: GeometryPointRef;
    c: GeometryPointRef;
    label?: string;
    radius?: number;
    arcsCount?: number;
    ticks?: number;
    color?: string;
  }>;
  labels?: Array<{
    x: number;
    y: number;
    text: string;
    color?: string;
  }>;
}

export interface NumberLineSpec {
  type: "numberline";
  title?: string;
  caption?: string;
  min?: number;
  max?: number;
  step?: number;
  intervals?: Array<{
    from: number | "-inf" | "-oo";
    to: number | "+inf" | "inf" | "+oo";
    leftClosed?: boolean;
    rightClosed?: boolean;
    color?: string;
    label?: string;
  }>;
  points?: Array<{
    value: number;
    label?: string;
    filled?: boolean;
    color?: string;
  }>;
}

export interface TreeNodeSpec {
  label: string;
  prob?: string;
  color?: string;
  children?: TreeNodeSpec[];
}

export interface TreeSpec {
  type: "tree";
  title?: string;
  caption?: string;
  root?: TreeNodeSpec;
}

export interface ChartSpec {
  type: "chart";
  title?: string;
  caption?: string;
  chartType?: "bar" | "histogram";
  labels: string[];
  values: number[];
  xLabel?: string;
  yLabel?: string;
  color?: string;
}

export type MathFigureSpec =
  | PlotSpec
  | GeometrySpec
  | NumberLineSpec
  | TreeSpec
  | ChartSpec;

const PALETTE = ["#2563eb", "#dc2626", "#059669", "#7c3aed", "#d97706", "#0891b2"];

function escapeXml(str: string): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function escapeAttr(str: string): string {
  return escapeXml(str);
}

const SVG_GREEK_AND_SYMBOLS: Array<[RegExp, string]> = [
  [/\\overrightarrow\{([^}]+)\}/g, "$1⃗"],
  [/\\vec\{([^}]+)\}/g, "$1⃗"],
  [/\\widehat\{([^}]+)\}/g, "$1̂"],
  [/\\overline\{([^}]+)\}/g, "$1̄"],
  [/\\bar\{([^}]+)\}/g, "$1̄"],
  [/\\hat\{([^}]+)\}/g, "$1̂"],
  [/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)"],
  [/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "$1/$2"],
  [/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, "ⁿ√($2)"],
  [/\\sqrt\{([^{}]+)\}/g, "√($1)"],
  [/\\text\{([^{}]+)\}/g, "$1"],
  [/\\mathrm\{([^{}]+)\}/g, "$1"],
  [/\\mathbf\{([^{}]+)\}/g, "$1"],
  [/\\textbf\{([^{}]+)\}/g, "$1"],
  [/\\mathcal\{A\}/g, "𝒜"],
  [/\\mathcal\{B\}/g, "ℬ"],
  [/\\mathcal\{C\}/g, "𝒞"],
  [/\\mathcal\{D\}/g, "𝒟"],
  [/\\mathcal\{E\}/g, "ℰ"],
  [/\\mathcal\{F\}/g, "ℱ"],
  [/\\mathcal\{G\}/g, "𝒢"],
  [/\\mathcal\{H\}/g, "ℋ"],
  [/\\mathcal\{I\}/g, "ℐ"],
  [/\\mathcal\{L\}/g, "ℒ"],
  [/\\mathcal\{M\}/g, "ℳ"],
  [/\\mathcal\{N\}/g, "𝒩"],
  [/\\mathcal\{O\}/g, "𝒪"],
  [/\\mathcal\{P\}/g, "𝒫"],
  [/\\mathcal\{R\}/g, "ℛ"],
  [/\\mathcal\{S\}/g, "𝒮"],
  [/\\mathcal\{T\}/g, "𝒯"],
  [/\\mathcal\{U\}/g, "𝒰"],
  [/\\mathcal\{V\}/g, "𝒱"],
  [/\\mathcal\{([A-Z])\}/g, "$1"],
  [/\\mathbb\{R\}/g, "ℝ"],
  [/\\mathbb\{N\}/g, "ℕ"],
  [/\\mathbb\{Z\}/g, "ℤ"],
  [/\\mathbb\{Q\}/g, "ℚ"],
  [/\\mathbb\{D\}/g, "𝔻"],
  [/\\mathbb\{C\}/g, "ℂ"],
  [/\\mathbb\{K\}/g, "𝕂"],
  [/\\infty(?![a-zA-Z])/g, "∞"],
  [/\\sum(?![a-zA-Z])/g, "∑"],
  [/\\prod(?![a-zA-Z])/g, "∏"],
  [/\\oint(?![a-zA-Z])/g, "∮"],
  [/\\int(?![a-zA-Z])/g, "∫"],
  [/\\oplus\b/g, "⊕"],
  [/\\otimes\b/g, "⊗"],
  [/\\ominus\b/g, "⊖"],
  [/\\pi\b/g, "π"],
  [/\\alpha\b/g, "α"],
  [/\\beta\b/g, "β"],
  [/\\gamma\b/g, "γ"],
  [/\\delta\b/g, "δ"],
  [/\\Delta\b/g, "Δ"],
  [/\\theta\b/g, "θ"],
  [/\\lambda\b/g, "λ"],
  [/\\mu\b/g, "μ"],
  [/\\sigma\b/g, "σ"],
  [/\\omega\b/g, "ω"],
  [/\\Omega\b/g, "Ω"],
  [/\\varphi\b/g, "φ"],
  [/\\phi\b/g, "φ"],
  [/\\varepsilon\b/g, "ε"],
  [/\\epsilon\b/g, "ε"],
  [/\\leq?\b/g, "≤"],
  [/\\geq?\b/g, "≥"],
  [/\\neq?\b/g, "≠"],
  [/\\approx\b/g, "≈"],
  [/\\equiv\b/g, "≡"],
  [/\\times\b/g, "×"],
  [/\\div\b/g, "÷"],
  [/\\cdot\b/g, "·"],
  [/\\wedge\b/g, "∧"],
  [/\\pm\b/g, "±"],
  [/\\mp\b/g, "∓"],
  [/\\in\b/g, "∈"],
  [/\\notin\b/g, "∉"],
  [/\\subset\b/g, "⊂"],
  [/\\cup\b/g, "∪"],
  [/\\cap\b/g, "∩"],
  [/\\circ\b/g, "°"],
  [/\\degree\b/g, "°"],
  [/\\perp\b/g, "⊥"],
  [/\\parallel\b/g, "∥"],
  [/\\angle\b/g, "∠"],
  [/\\triangle\b/g, "△"],
  [/\\implies\b/g, "⇒"],
  [/\\Rightarrow\b/g, "⇒"],
  [/\\iff\b/g, "⇔"],
  [/\\Leftrightarrow\b/g, "⇔"],
  [/\\mapsto\b/g, "↦"],
  [/\\to\b/g, "→"],
  [/\\rightarrow\b/g, "→"],
  [/\\forall\b/g, "∀"],
  [/\\exists\b/g, "∃"],
  [/\\left|\\right/g, ""],
  [/\\(?:quad|qquad|;|,|\s)/g, " "],
  [/\\(sin|cos|tan|arcsin|arccos|arctan|sinh|cosh|tanh|ln|log|exp|lim|min|max|det|dim|ker|rg|im|Tr|arg|card|Card|Vect|PGCD|PPMC)\b/g, "$1"],
];

const SUPERSCRIPTS: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  "+": "⁺", "-": "⁻", "n": "ⁿ", "i": "ⁱ",
};

const SUBSCRIPTS: Record<string, string> = {
  "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄",
  "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉",
  "+": "₊", "-": "₋", "n": "ₙ", "i": "ᵢ", "k": "ₖ", "p": "ₚ",
};

function toMappedScript(txt: string, map: Record<string, string>): string | null {
  let out = "";
  for (const ch of txt) {
    if (!map[ch]) return null;
    out += map[ch];
  }
  return out;
}

function renderInlineSvgScript(raw: string): string {
  // Handle simple nested ^ or _ inside a superscript/subscript (e.g. C_{f^-1})
  const escaped = escapeXml(raw);
  return escaped
    .replace(/\^\{([^}]+)\}/g, (_m, g) => `<tspan baseline-shift="super" font-size="78%">${g}</tspan>`)
    .replace(/\^(\([^)]+\)|-?\d+|[a-zA-Z])/g, (_m, g) => `<tspan baseline-shift="super" font-size="78%">${String(g).replace(/^\((.*)\)$/, "$1")}</tspan>`)
    .replace(/_\{([^}]+)\}/g, (_m, g) => `<tspan baseline-shift="sub" font-size="78%">${g}</tspan>`)
    .replace(/_([a-zA-Z0-9]+)/g, (_m, g) => `<tspan baseline-shift="sub" font-size="78%">${g}</tspan>`);
}

/**
 * Converts inline LaTeX AND plain-text math (e^x, e^(-x), f^{-1}(x), C_{f^-1}, u_{n+1}, sqrt(x))
 * inside SVG `<text>` elements into crisp vector typography with real `<tspan>` super/subscripts.
 */
export function formatSvgMathText(raw: string): string {
  let s = String(raw ?? "");
  if (!s) return "";
  // Strip surrounding math delimiters $...$ and $$...$$
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, "$1").replace(/\$([^$]+)\$/g, "$1");
  s = s.replace(/\\\[([\s\S]*?)\\\]/g, "$1").replace(/\\\(([\s\S]*?)\\\)/g, "$1");
  // Convert known LaTeX macros (run twice for simple nested cases like \frac{\pi}{2})
  for (let pass = 0; pass < 2; pass++) {
    for (const [re, rep] of SVG_GREEK_AND_SYMBOLS) {
      s = s.replace(re, rep);
    }
  }
  // Convert friendly plain-text math notation (2 passes for nested sqrt)
  for (let p = 0; p < 2; p++) {
    s = s.replace(/\bsqrt\(([^()]+)\)/gi, "√($1)");
  }
  s = s
    .replace(/\b([A-Za-z0-9]+)_prime\b/g, "$1'")
    .replace(/>=/g, "≥")
    .replace(/<=/g, "≤")
    .replace(/\+inf(?![a-zA-Z])/gi, "+∞")
    .replace(/-inf(?![a-zA-Z])/gi, "-∞")
    .replace(/(?<=[0-9a-zA-Z)])\s*\*\s*(?=[0-9a-zA-Z(])/g, "·")
    .replace(/\s+/g, " ")
    .trim();

  // Render superscripts/subscripts with SVG <tspan> while XML-escaping all text chunks safely
  const tokenRe =
    /\^\{([^}]+)\}|\^\(([^()]+)\)|\^(-?\d+|[a-zA-Z])|_\{([^}]+)\}|(?<=[a-zA-Z0-9)])_([a-zA-Z0-9]{1,3})(?![a-zA-Z0-9_])/g;
  let out = "";
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(s)) !== null) {
    if (m.index > last) {
      out += escapeXml(s.slice(last, m.index).replace(/\{([^{}]+)\}/g, "$1"));
    }
    if (m[1] !== undefined) {
      out += `<tspan baseline-shift="super" font-size="72%">${renderInlineSvgScript(m[1])}</tspan>`;
    } else if (m[2] !== undefined) {
      out += `<tspan baseline-shift="super" font-size="72%">${renderInlineSvgScript(m[2])}</tspan>`;
    } else if (m[3] !== undefined) {
      out += `<tspan baseline-shift="super" font-size="72%">${escapeXml(m[3])}</tspan>`;
    } else if (m[4] !== undefined) {
      out += `<tspan baseline-shift="sub" font-size="72%">${renderInlineSvgScript(m[4])}</tspan>`;
    } else if (m[5] !== undefined) {
      out += `<tspan baseline-shift="sub" font-size="72%">${escapeXml(m[5])}</tspan>`;
    }
    last = m.index + m[0].length;
  }
  if (last < s.length) {
    out += escapeXml(s.slice(last).replace(/\{([^{}]+)\}/g, "$1"));
  }
  return out;
}

// Keep legacy script maps referenced cleanly
void SUPERSCRIPTS;
void SUBSCRIPTS;
void toMappedScript;

/**
 * Normalizes friendly math strings (`ln(x)`, `π`, `²`, `|x|`, etc.) for mathjs evaluation.
 */
function normalizeMathExpr(raw: string): string {
  return String(raw || "")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/π/g, "pi")
    .replace(/√\(/g, "sqrt(")
    .replace(/\bln\s*\(/g, "log(")
    .replace(/\blog10\s*\(/g, "log10(")
    .replace(/\|([^|]+)\|/g, "abs($1)")
    .replace(/(\d)(x\b)/g, "$1*$2")
    .replace(/(x)\s*\(/g, "$1*(")
    .trim();
}

function safeCompile(expr: string): EvalFunction | null {
  try {
    return compile(normalizeMathExpr(expr));
  } catch {
    return null;
  }
}

function safeEval(fn: EvalFunction | null, x: number): number {
  if (!fn) return NaN;
  try {
    const val = fn.evaluate({ x, e: Math.E, pi: Math.PI });
    if (typeof val === "number" && Number.isFinite(val)) return val;
    return NaN;
  } catch {
    return NaN;
  }
}

export function tryParseMathFigureSpec(raw: string): MathFigureSpec | null {
  if (!raw || typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("{")) return null;
  try {
    const parsed = JSON.parse(trimmed);
    if (
      parsed &&
      typeof parsed === "object" &&
      ["plot", "geometry", "numberline", "tree", "chart"].includes(parsed.type)
    ) {
      return parsed as MathFigureSpec;
    }
    return null;
  } catch {
    return null;
  }
}

function formatTickNumber(n: number): string {
  if (Math.abs(n) < 1e-9) return "0";
  if (Number.isInteger(n)) return String(n);
  return Number(n.toFixed(2)).toString();
}

function chooseNiceStep(span: number): number {
  if (span <= 0) return 1;
  const raw = span / 8;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  if (norm < 1.5) return 1 * mag;
  if (norm < 3.5) return 2 * mag;
  if (norm < 7.5) return 5 * mag;
  return 10 * mag;
}

const SVG_LABEL_HALO = `paint-order:stroke fill;stroke:#ffffff;stroke-width:3.8px;stroke-linejoin:round;stroke-linecap:round;`;

interface LabelRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function estimateSvgTextWidth(text: string, fontSize: number): number {
  const plain = String(text || "")
    .replace(/\$/g, "")
    .replace(/\s+/g, " ")
    .trim();
  let w = 0;
  for (const ch of plain) {
    if ("ilI.,:;!'|()[]/".includes(ch)) w += 0.34;
    else if ("mwMW%".includes(ch)) w += 0.85;
    else if (ch === " ") w += 0.28;
    else w += 0.58;
  }
  return Math.max(fontSize * 0.9, w * fontSize + 6);
}

function rectsOverlapArea(a: LabelRect, b: LabelRect): number {
  const ox = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
  const oy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  return ox * oy;
}

function createLabelPlacer(bounds: { minX: number; maxX: number; minY: number; maxY: number }) {
  const occupied: LabelRect[] = [];
  const dots: Array<{ x: number; y: number; r: number }> = [];
  const curvePts: Array<{ x: number; y: number }> = [];

  const reserveRect = (r: LabelRect) => {
    occupied.push(r);
  };

  const reserveDot = (x: number, y: number, r = 6) => {
    dots.push({ x, y, r });
    occupied.push({ x: x - r, y: y - r, w: r * 2, h: r * 2 });
  };

  const addCurveSample = (x: number, y: number) => {
    curvePts.push({ x, y });
  };

  const place = (
    ax: number,
    ay: number,
    text: string,
    fontSize: number,
    opts?: {
      preferred?: Array<[number, number, "start" | "middle" | "end"]>;
      pad?: number;
    }
  ): { x: number; y: number; anchor: "start" | "middle" | "end" } => {
    const w = estimateSvgTextWidth(text, fontSize);
    const h = fontSize * 1.18;
    const pad = opts?.pad ?? 2;

    const defaults: Array<[number, number, "start" | "middle" | "end"]> = [
      [9, -9, "start"],
      [-9, -9, "end"],
      [9, 16, "start"],
      [-9, 16, "end"],
      [0, -13, "middle"],
      [0, 20, "middle"],
      [14, 4, "start"],
      [-14, 4, "end"],
      [18, -22, "start"],
      [-18, -22, "end"],
      [18, 28, "start"],
      [-18, 28, "end"],
      [0, -28, "middle"],
      [0, 34, "middle"],
      [34, -12, "start"],
      [-34, -12, "end"],
      [34, 18, "start"],
      [-34, 18, "end"],
    ];
    const candidates = opts?.preferred ? [...opts.preferred, ...defaults] : defaults;

    let best: { x: number; y: number; anchor: "start" | "middle" | "end"; rect: LabelRect; score: number } | null = null;

    for (let i = 0; i < candidates.length; i++) {
      const [ox, oy, anchor] = candidates[i];
      let x = ax + ox;
      let y = ay + oy;
      let left = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
      let top = y - h * 0.82;

      if (left < bounds.minX) {
        x += bounds.minX - left;
        left = bounds.minX;
      }
      if (left + w > bounds.maxX) {
        x -= left + w - bounds.maxX;
        left = bounds.maxX - w;
      }
      if (top < bounds.minY) {
        y += bounds.minY - top;
        top = bounds.minY;
      }
      if (top + h > bounds.maxY) {
        y -= top + h - bounds.maxY;
        top = bounds.maxY - h;
      }

      const rect: LabelRect = { x: left - pad, y: top - pad, w: w + pad * 2, h: h + pad * 2 };
      let score = i * 2.5 + Math.hypot(x - ax, y - ay) * 0.15;

      for (const occ of occupied) {
        const ov = rectsOverlapArea(rect, occ);
        if (ov > 0) score += 2000 + ov * 18;
      }
      for (const d of dots) {
        const cx = Math.max(rect.x, Math.min(d.x, rect.x + rect.w));
        const cy = Math.max(rect.y, Math.min(d.y, rect.y + rect.h));
        if (Math.hypot(d.x - cx, d.y - cy) < d.r) score += 1600;
      }
      // Gently penalize sitting right on top of plotted curve strokes
      for (let k = 0; k < curvePts.length; k += 3) {
        const cp = curvePts[k];
        if (cp.x >= rect.x && cp.x <= rect.x + rect.w && cp.y >= rect.y && cp.y <= rect.y + rect.h) {
          score += 22;
        }
      }

      if (!best || score < best.score) {
        best = { x, y, anchor, rect, score };
      }
    }

    const chosen = best!;
    occupied.push(chosen.rect);
    return { x: chosen.x, y: chosen.y, anchor: chosen.anchor };
  };

  return { reserveRect, reserveDot, addCurveSample, place };
}

function renderPlotSvg(spec: PlotSpec): string {
  const W = 600;
  const H = 360;
  const padL = 44;
  const padR = 24;
  const padT = spec.title ? 34 : 20;
  const padB = 34;

  const xMin = Number.isFinite(spec.xMin) ? Number(spec.xMin) : -5;
  const xMax = Number.isFinite(spec.xMax) ? Number(spec.xMax) : 5;
  const yMin = Number.isFinite(spec.yMin) ? Number(spec.yMin) : -4;
  const yMax = Number.isFinite(spec.yMax) ? Number(spec.yMax) : 6;
  const safeXSpan = xMax > xMin ? xMax - xMin : 10;
  const safeYSpan = yMax > yMin ? yMax - yMin : 10;

  const toPxX = (x: number) => padL + ((x - xMin) / safeXSpan) * (W - padL - padR);
  const toPxY = (y: number) => H - padB - ((y - yMin) / safeYSpan) * (H - padT - padB);

  const placer = createLabelPlacer({ minX: padL + 4, maxX: W - padR - 4, minY: padT + 4, maxY: H - padB - 4 });

  const clipId = `clip-plot-${Math.random().toString(36).slice(2, 8)}`;
  const parts: string[] = [];

  parts.push(
    `<defs><clipPath id="${clipId}"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" /></clipPath></defs>`
  );
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#ffffff" />`);

  if (spec.title) {
    parts.push(
      `<text x="${W / 2}" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${formatSvgMathText(spec.title)}</text>`
    );
  }

  // Grid & Ticks
  const xStep = chooseNiceStep(safeXSpan);
  const yStep = chooseNiceStep(safeYSpan);
  const showGrid = spec.grid !== false;

  const x0Px = Math.min(Math.max(toPxX(0), padL), W - padR);
  const y0Px = Math.min(Math.max(toPxY(0), padT), H - padB);

  const firstX = Math.ceil(xMin / xStep) * xStep;
  for (let gx = firstX; gx <= xMax + 1e-9; gx += xStep) {
    const px = toPxX(gx);
    if (showGrid) {
      parts.push(`<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${H - padB}" stroke="#e2e8f0" stroke-width="1" />`);
    }
    if (Math.abs(gx) > 1e-9) {
      parts.push(`<line x1="${px.toFixed(1)}" y1="${(y0Px - 3).toFixed(1)}" x2="${px.toFixed(1)}" y2="${(y0Px + 3).toFixed(1)}" stroke="#475569" stroke-width="1.2" />`);
      parts.push(`<text x="${px.toFixed(1)}" y="${Math.min(H - 12, y0Px + 15).toFixed(1)}" text-anchor="middle" font-size="10" fill="#475569" style="${SVG_LABEL_HALO}">${formatSvgMathText(formatTickNumber(gx))}</text>`);
    }
  }

  const firstY = Math.ceil(yMin / yStep) * yStep;
  for (let gy = firstY; gy <= yMax + 1e-9; gy += yStep) {
    const py = toPxY(gy);
    if (showGrid) {
      parts.push(`<line x1="${padL}" y1="${py.toFixed(1)}" x2="${W - padR}" y2="${py.toFixed(1)}" stroke="#e2e8f0" stroke-width="1" />`);
    }
    if (Math.abs(gy) > 1e-9) {
      parts.push(`<line x1="${(x0Px - 3).toFixed(1)}" y1="${py.toFixed(1)}" x2="${(x0Px + 3).toFixed(1)}" y2="${py.toFixed(1)}" stroke="#475569" stroke-width="1.2" />`);
      parts.push(`<text x="${Math.max(padL - 6, x0Px - 7).toFixed(1)}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="#475569" style="${SVG_LABEL_HALO}">${formatSvgMathText(formatTickNumber(gy))}</text>`);
    }
  }

  // Main Axes with arrows
  parts.push(`<line x1="${padL}" y1="${y0Px.toFixed(1)}" x2="${W - padR + 6}" y2="${y0Px.toFixed(1)}" stroke="#1e293b" stroke-width="1.5" />`);
  parts.push(`<polygon points="${W - padR + 8},${y0Px.toFixed(1)} ${W - padR + 1},${(y0Px - 3.5).toFixed(1)} ${W - padR + 1},${(y0Px + 3.5).toFixed(1)}" fill="#1e293b" />`);
  parts.push(`<text x="${W - padR + 8}" y="${(y0Px - 7).toFixed(1)}" font-size="11" font-style="italic" font-weight="600" fill="#1e293b">x</text>`);

  parts.push(`<line x1="${x0Px.toFixed(1)}" y1="${H - padB}" x2="${x0Px.toFixed(1)}" y2="${padT - 6}" stroke="#1e293b" stroke-width="1.5" />`);
  parts.push(`<polygon points="${x0Px.toFixed(1)},${padT - 8} ${(x0Px - 3.5).toFixed(1)},${padT - 1} ${(x0Px + 3.5).toFixed(1)},${padT - 1}" fill="#1e293b" />`);
  parts.push(`<text x="${(x0Px + 7).toFixed(1)}" y="${padT + 2}" font-size="11" font-style="italic" font-weight="600" fill="#1e293b">y</text>`);

  if (xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0) {
    parts.push(`<text x="${(x0Px - 8).toFixed(1)}" y="${(y0Px + 13).toFixed(1)}" text-anchor="end" font-size="10" font-weight="600" fill="#334155" style="${SVG_LABEL_HALO}">O</text>`);
  }

  const clipped: string[] = [];
  const labelLayer: string[] = [];

  // Integrals (drawn underneath curves)
  for (const integ of spec.integrals || []) {
    const fnExpr = integ.expr || spec.functions?.[0]?.expr;
    const fn = fnExpr ? safeCompile(fnExpr) : null;
    if (!fn) continue;
    const a = Math.max(xMin, Math.min(integ.from, integ.to));
    const b = Math.min(xMax, Math.max(integ.from, integ.to));
    if (b <= a) continue;
    const steps = 80;
    const pts: string[] = [`${toPxX(a).toFixed(1)},${toPxY(0).toFixed(1)}`];
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const y = safeEval(fn, x);
      if (Number.isFinite(y)) {
        const clampedY = Math.max(yMin - safeYSpan, Math.min(yMax + safeYSpan, y));
        pts.push(`${toPxX(x).toFixed(1)},${toPxY(clampedY).toFixed(1)}`);
      }
    }
    pts.push(`${toPxX(b).toFixed(1)},${toPxY(0).toFixed(1)}`);
    const color = integ.color || "#3b82f6";
    clipped.push(`<polygon points="${pts.join(" ")}" fill="${escapeAttr(color)}" fill-opacity="0.18" stroke="none" />`);
  }

  // Asymptote lines (labels placed cleanly in labelLayer after dots/legend reserved)
  const pendingAsymLabels: Array<{ x: number; y: number; text: string; color: string; preferred: Array<[number, number, "start" | "middle" | "end"]> }> = [];
  for (const asym of spec.asymptotes || []) {
    const color = asym.color || "#dc2626";
    if ((asym.axis === "x" || asym.axis === "vertical") && typeof asym.value === "number") {
      const px = toPxX(asym.value);
      clipped.push(`<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${H - padB}" stroke="${escapeAttr(color)}" stroke-width="1.4" stroke-dasharray="5,4" />`);
      if (asym.label && px >= padL - 2 && px <= W - padR + 2) {
        pendingAsymLabels.push({
          x: px,
          y: padT + 16,
          text: asym.label,
          color,
          preferred: [[6, 0, "start"], [-6, 0, "end"], [6, 18, "start"], [-6, 18, "end"]],
        });
      }
    } else if ((asym.axis === "y" || asym.axis === "horizontal") && typeof asym.value === "number") {
      const py = toPxY(asym.value);
      clipped.push(`<line x1="${padL}" y1="${py.toFixed(1)}" x2="${W - padR}" y2="${py.toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.4" stroke-dasharray="5,4" />`);
      if (asym.label && py >= padT - 2 && py <= H - padB + 2) {
        pendingAsymLabels.push({
          x: W - padR - 8,
          y: py,
          text: asym.label,
          color,
          preferred: [[0, -6, "end"], [0, 13, "end"], [-120, -6, "end"]],
        });
      }
    } else if (asym.expr) {
      const fn = safeCompile(asym.expr);
      if (fn) {
        const y1 = safeEval(fn, xMin);
        const y2 = safeEval(fn, xMax);
        if (Number.isFinite(y1) && Number.isFinite(y2)) {
          clipped.push(`<line x1="${toPxX(xMin).toFixed(1)}" y1="${toPxY(y1).toFixed(1)}" x2="${toPxX(xMax).toFixed(1)}" y2="${toPxY(y2).toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.4" stroke-dasharray="5,4" />`);
          if (asym.label) {
            const lx = xMin + safeXSpan * 0.78;
            const ly = safeEval(fn, lx);
            if (Number.isFinite(ly) && ly >= yMin && ly <= yMax) {
              pendingAsymLabels.push({
                x: toPxX(lx),
                y: toPxY(ly),
                text: asym.label,
                color,
                preferred: [[4, -8, "end"], [4, 14, "start"]],
              });
            }
          }
        }
      }
    }
  }

  // Functions
  const legendItems: Array<{ label: string; color: string }> = [];
  (spec.functions || []).forEach((fSpec, idx) => {
    const fn = safeCompile(fSpec.expr);
    if (!fn) return;
    const color = fSpec.color || PALETTE[idx % PALETTE.length];
    const dMin = fSpec.domain ? Math.max(xMin, fSpec.domain[0]) : xMin;
    const dMax = fSpec.domain ? Math.min(xMax, fSpec.domain[1]) : xMax;
    const samples = 260;
    let dPath = "";
    let prevY: number | null = null;

    for (let i = 0; i <= samples; i++) {
      const x = dMin + ((dMax - dMin) * i) / samples;
      const y = safeEval(fn, x);
      const outOfBounds = !Number.isFinite(y) || Math.abs(y) > Math.max(Math.abs(yMin), Math.abs(yMax)) * 6;
      const hasJump = prevY !== null && Math.abs(y - prevY) > safeYSpan * 0.75;

      if (outOfBounds || hasJump) {
        prevY = Number.isFinite(y) ? y : null;
        continue;
      }

      const pxNum = toPxX(x);
      const pyNum = toPxY(y);
      placer.addCurveSample(pxNum, pyNum);
      const px = pxNum.toFixed(1);
      const py = pyNum.toFixed(1);
      dPath += prevY === null || dPath === "" ? `M ${px} ${py}` : ` L ${px} ${py}`;
      prevY = y;
    }

    if (dPath) {
      clipped.push(
        `<path d="${dPath}" fill="none" stroke="${escapeAttr(color)}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${fSpec.dashed ? 'stroke-dasharray="6,4"' : ""} />`
      );
      if (fSpec.label) {
        const dup = legendItems.some((it) => it.label === fSpec.label && it.color === color);
        if (!dup) legendItems.push({ label: fSpec.label, color });
      }
    }
  });

  // Pre-register explicit points so tangents avoid duplicate dots & colliding labels
  const visiblePoints = (spec.points || [])
    .map((pt) => ({ ...pt, px: toPxX(pt.x), py: toPxY(pt.y), color: pt.color || "#dc2626" }))
    .filter((pt) => pt.px >= padL - 5 && pt.px <= W - padR + 5 && pt.py >= padT - 5 && pt.py <= H - padB + 5);
  for (const pt of visiblePoints) {
    placer.reserveDot(pt.px, pt.py, 7.5);
  }

  // Reserve Legend pill top-right with dynamic width
  let legendBox: { x: number; y: number; w: number; h: number } | null = null;
  if (legendItems.length > 0) {
    const maxLblW = Math.max(...legendItems.map((it) => estimateSvgTextWidth(it.label, 10.5)));
    const boxW = Math.max(54, Math.min(180, maxLblW + 30));
    const boxH = legendItems.length * 16 + 6;
    legendBox = { x: W - padR - boxW - 6, y: padT + 4, w: boxW, h: boxH };
    placer.reserveRect(legendBox);
  }

  // Tangents
  const pendingTanLabels: Array<{ x: number; y: number; text: string; color: string; preferred: Array<[number, number, "start" | "middle" | "end"]> }> = [];
  for (const tan of spec.tangents || []) {
    const fnExpr = tan.expr || spec.functions?.[0]?.expr;
    const fn = fnExpr ? safeCompile(fnExpr) : null;
    const y0 = typeof tan.y0 === "number" ? tan.y0 : safeEval(fn, tan.at);
    const h = 1e-4;
    const slope =
      typeof tan.slope === "number"
        ? tan.slope
        : fn
          ? (safeEval(fn, tan.at + h) - safeEval(fn, tan.at - h)) / (2 * h)
          : NaN;
    if (!Number.isFinite(y0) || !Number.isFinite(slope)) continue;
    const yLeft = y0 + slope * (xMin - tan.at);
    const yRight = y0 + slope * (xMax - tan.at);
    const color = tan.color || "#059669";
    clipped.push(`<line x1="${toPxX(xMin).toFixed(1)}" y1="${toPxY(yLeft).toFixed(1)}" x2="${toPxX(xMax).toFixed(1)}" y2="${toPxY(yRight).toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.55" stroke-dasharray="5,3.5" />`);
    const tpx = toPxX(tan.at);
    const tpy = toPxY(y0);
    const hasPointHere = visiblePoints.some((pt) => Math.hypot(pt.px - tpx, pt.py - tpy) < 6);
    if (!hasPointHere) {
      clipped.push(`<circle cx="${tpx.toFixed(1)}" cy="${tpy.toFixed(1)}" r="3.6" fill="${escapeAttr(color)}" stroke="#ffffff" stroke-width="1.5" />`);
      placer.reserveDot(tpx, tpy, 6.5);
    }
    if (tan.label) {
      if (Math.abs(slope) < 0.08 && tpy >= padT + 4 && tpy <= H - padB - 4) {
        // Horizontal tangent: place label cleanly near the right end of the line, away from tangency point
        const preferRight = tpx < (padL + (W - padR)) / 2 + 80;
        pendingTanLabels.push({
          x: preferRight ? W - padR - 10 : padL + 10,
          y: tpy,
          text: tan.label,
          color,
          preferred: preferRight
            ? [[0, -6, "end"], [0, 14, "end"], [-80, -6, "end"], [-80, 14, "end"]]
            : [[0, -6, "start"], [0, 14, "start"], [80, -6, "start"], [80, 14, "start"]],
        });
      } else {
        pendingTanLabels.push({
          x: tpx,
          y: tpy,
          text: tan.label,
          color,
          preferred: [[12, 18, "start"], [-12, 18, "end"], [14, -22, "start"], [-14, -22, "end"]],
        });
      }
    }
  }

  parts.push(`<g clip-path="url(#${clipId})">${clipped.join("")}</g>`);

  // Highlighted Points (crisp white halo ring around dot)
  for (const pt of visiblePoints) {
    parts.push(
      `<circle cx="${pt.px.toFixed(1)}" cy="${pt.py.toFixed(1)}" r="4.8" fill="#ffffff" />` +
      `<circle cx="${pt.px.toFixed(1)}" cy="${pt.py.toFixed(1)}" r="3.8" fill="${pt.hollow ? "#ffffff" : escapeAttr(pt.color)}" stroke="${escapeAttr(pt.color)}" stroke-width="1.9" />`
    );
  }

  // Place labels in priority order: Points first, then Tangents, then Asymptotes
  for (const pt of visiblePoints) {
    if (!pt.label) continue;
    const pos = placer.place(pt.px, pt.py, pt.label, 11);
    labelLayer.push(
      `<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="11" font-weight="700" fill="${escapeAttr(pt.color)}" style="${SVG_LABEL_HALO}">${formatSvgMathText(pt.label)}</text>`
    );
  }
  for (const t of pendingTanLabels) {
    const pos = placer.place(t.x, t.y, t.text, 10.5, { preferred: t.preferred });
    labelLayer.push(
      `<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="10.5" font-weight="600" fill="${escapeAttr(t.color)}" style="${SVG_LABEL_HALO}">${formatSvgMathText(t.text)}</text>`
    );
  }
  for (const a of pendingAsymLabels) {
    const pos = placer.place(a.x, a.y, a.text, 10, { preferred: a.preferred });
    labelLayer.push(
      `<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="10" font-weight="600" fill="${escapeAttr(a.color)}" style="${SVG_LABEL_HALO}">${formatSvgMathText(a.text)}</text>`
    );
  }

  parts.push(labelLayer.join(""));

  // Legend pill top-right (rendered on top with clean border)
  if (legendBox && legendItems.length > 0) {
    parts.push(
      `<rect x="${legendBox.x.toFixed(1)}" y="${legendBox.y.toFixed(1)}" width="${legendBox.w.toFixed(1)}" height="${legendBox.h.toFixed(1)}" rx="5" fill="#ffffff" fill-opacity="0.94" stroke="#cbd5e1" stroke-width="0.9" />`
    );
    legendItems.forEach((item, idx) => {
      const ly = legendBox!.y + 13 + idx * 16;
      parts.push(`<line x1="${(legendBox!.x + 7).toFixed(1)}" y1="${(ly - 3).toFixed(1)}" x2="${(legendBox!.x + 23).toFixed(1)}" y2="${(ly - 3).toFixed(1)}" stroke="${escapeAttr(item.color)}" stroke-width="2.2" />`);
      parts.push(`<text x="${(legendBox!.x + 27).toFixed(1)}" y="${(ly + 0.5).toFixed(1)}" font-size="10.5" font-weight="600" fill="#0f172a">${formatSvgMathText(item.label)}</text>`);
    });
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="w-full max-w-[600px] h-auto mx-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white shadow-sm">${parts.join("")}</svg>`;
}

/**
 * Symbolic GeoGebra-grade constraint solver: resolves `constructions` into exact coordinates
 * and derived circles before SVG rendering, validation, or interactive GeoGebra export.
 */
export function resolveGeometrySpec(spec: GeometrySpec): {
  pointMap: Map<string, { x: number; y: number; label?: string; offset?: [number, number]; hollow?: boolean; hidden?: boolean; color?: string }>;
  circles: NonNullable<GeometrySpec["circles"]>;
  polygons: NonNullable<GeometrySpec["polygons"]>;
  segments: NonNullable<GeometrySpec["segments"]>;
  lines: NonNullable<GeometrySpec["lines"]>;
  vectors: NonNullable<GeometrySpec["vectors"]>;
  rightAngles: NonNullable<GeometrySpec["rightAngles"]>;
  ggbErrors: string[];
} {
  const pointMap = new Map<string, { x: number; y: number; label?: string; offset?: [number, number]; hollow?: boolean; hidden?: boolean; color?: string }>();
  if (spec.points) {
    for (const [k, v] of Object.entries(spec.points)) {
      if (Array.isArray(v)) {
        pointMap.set(k, { x: Number(v[0]), y: Number(v[1]), label: k });
      } else if (v && typeof v === "object") {
        pointMap.set(k, {
          x: Number(v.x),
          y: Number(v.y),
          label: v.label !== undefined ? v.label : k,
          offset: v.offset,
          hollow: v.hollow,
          hidden: v.hidden,
          color: v.color,
        });
      }
    }
  }

  const circles = Array.isArray(spec.circles) ? [...spec.circles] : [];
  const polygons = Array.isArray(spec.polygons) ? [...spec.polygons] : [];
  const segments = Array.isArray(spec.segments) ? [...spec.segments] : [];
  const lines = Array.isArray(spec.lines) ? [...spec.lines] : [];
  const vectors = Array.isArray(spec.vectors) ? [...spec.vectors] : [];
  const rightAngles = Array.isArray(spec.rightAngles) ? [...spec.rightAngles] : [];
  const ggbErrors: string[] = [];

  // Execute explicit GeoGebra commands first so all symbolic objects resolve deterministically
  if (Array.isArray(spec.ggbCommands) && spec.ggbCommands.length > 0) {
    const compiled = compileGeoGebraCommands(spec.ggbCommands, pointMap);
    ggbErrors.push(...compiled.errors);
    for (const [k, pt] of compiled.points.entries()) {
      const prev = pointMap.get(k);
      pointMap.set(k, {
        ...(prev || {}),
        x: pt.x,
        y: pt.y,
        label: prev?.label !== undefined ? prev.label : pt.label ?? k,
      });
    }
    for (const c of compiled.circles) {
      const exists = circles.some(
        (ec) => Math.abs(ec.radius - c.radius) < 1e-4
      );
      if (!exists) {
        circles.push({
          center: c.centerName || [c.center.x, c.center.y],
          radius: c.radius,
          stroke: c.stroke || "#2563eb",
          dashed: c.dashed,
        });
      }
    }
    for (const p of compiled.polygons) {
      const key = p.points.join(",");
      if (!polygons.some((ep) => ep.points.join(",") === key)) {
        polygons.push({ points: p.points });
      }
    }
    for (const s of compiled.segments) {
      if (s.fromName && s.toName) {
        const dup = segments.some(
          (es) =>
            (es.from === s.fromName && es.to === s.toName) ||
            (es.from === s.toName && es.to === s.fromName)
        );
        if (!dup) segments.push({ from: s.fromName, to: s.toName });
      }
    }
    for (const l of compiled.lines) {
      lines.push({
        from: l.fromName || [l.p1.x, l.p1.y],
        to: l.toName || [l.p2.x, l.p2.y],
        kind: l.kind === "ray" ? "ray" : "line",
        dashed: l.dashed,
        color: l.color,
      });
    }
    for (const v of compiled.vectors) {
      if (v.fromName && v.toName) {
        const dup = vectors.some((ev) => ev.from === v.fromName && ev.to === v.toName);
        if (!dup) vectors.push({ from: v.fromName, to: v.toName });
      }
    }
    for (const ra of compiled.rightAngles) {
      const dup = rightAngles.some((er) => er.vertex === ra.vertex);
      if (!dup) rightAngles.push(ra);
    }
  }

  const resolvePt = (ref: GeometryPointRef): { x: number; y: number } | null => {
    if (Array.isArray(ref) && ref.length >= 2) return { x: Number(ref[0]), y: Number(ref[1]) };
    if (typeof ref === "string") {
      const found = pointMap.get(ref);
      return found ? { x: found.x, y: found.y } : null;
    }
    if (ref && typeof ref === "object" && "x" in ref && "y" in ref) {
      return { x: Number(ref.x), y: Number(ref.y) };
    }
    return null;
  };

  const setPoint = (name: string, x: number, y: number) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    const prev = pointMap.get(name);
    pointMap.set(name, {
      ...(prev || {}),
      x,
      y,
      label: prev?.label !== undefined ? prev.label : name,
    });
  };

  const lineIntersect = (
    p1: { x: number; y: number },
    p2: { x: number; y: number },
    q1: { x: number; y: number },
    q2: { x: number; y: number }
  ): { x: number; y: number } | null => {
    const a1 = p2.y - p1.y, b1 = p1.x - p2.x, c1 = a1 * p1.x + b1 * p1.y;
    const a2 = q2.y - q1.y, b2 = q1.x - q2.x, c2 = a2 * q1.x + b2 * q1.y;
    const det = a1 * b2 - a2 * b1;
    if (Math.abs(det) < 1e-10) return null;
    return { x: (b2 * c1 - b1 * c2) / det, y: (a1 * c2 - a2 * c1) / det };
  };

  for (const op of Array.isArray(spec.constructions) ? spec.constructions : []) {
    if (!op || typeof op !== "object") continue;
    switch (op.op) {
      case "triangleSSS": {
        const [ox, oy] = op.origin || [0, 0];
        const ab = Number(op.ab), ac = Number(op.ac), bc = Number(op.bc);
        if (ab > 0 && ac > 0 && bc > 0) {
          // Place B at origin, C along +x axis (BC = bc), and A at upper apex by Law of Cosines
          const bx = ox, by = oy;
          const cx = ox + bc, cy = oy;
          const xA = (ab * ab + bc * bc - ac * ac) / (2 * bc);
          const yA2 = Math.max(0.01, ab * ab - xA * xA);
          setPoint(op.pts[0], bx + xA, by + Math.sqrt(yA2));
          setPoint(op.pts[1], bx, by);
          setPoint(op.pts[2], cx, cy);
        }
        break;
      }
      case "rightTriangle": {
        const [ox, oy] = op.origin || [0, 0];
        setPoint(op.pts[0], ox, oy);
        setPoint(op.pts[1], ox + Number(op.len1 || 4), oy);
        setPoint(op.pts[2], ox, oy + Number(op.len2 || 3));
        break;
      }
      case "isoscelesTriangle": {
        const [ox, oy] = op.origin || [0, 0];
        const half = Number(op.base || 6) / 2;
        const h = Number(op.height || 4);
        setPoint(op.pts[0], ox, oy + h);
        setPoint(op.pts[1], ox - half, oy);
        setPoint(op.pts[2], ox + half, oy);
        break;
      }
      case "equilateralTriangle": {
        const [ox, oy] = op.origin || [0, 0];
        const s = Number(op.side || 5);
        setPoint(op.pts[0], ox, oy + (s * Math.sqrt(3)) / 2);
        setPoint(op.pts[1], ox - s / 2, oy);
        setPoint(op.pts[2], ox + s / 2, oy);
        break;
      }
      case "onSegment": {
        const p1 = resolvePt(op.from), p2 = resolvePt(op.to);
        if (p1 && p2) {
          const len = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
          const t = typeof op.distance === "number" ? op.distance / len : Number(op.ratio ?? 0.5);
          setPoint(op.out, p1.x + t * (p2.x - p1.x), p1.y + t * (p2.y - p1.y));
        }
        break;
      }
      case "midpoint": {
        const a = resolvePt(op.a), b = resolvePt(op.b);
        if (a && b) setPoint(op.out, (a.x + b.x) / 2, (a.y + b.y) / 2);
        break;
      }
      case "parallelIntersect": {
        const thr = resolvePt(op.through);
        const pa = resolvePt(op.parallelTo[0]), pb = resolvePt(op.parallelTo[1]);
        const q1 = resolvePt(op.line[0]), q2 = resolvePt(op.line[1]);
        if (thr && pa && pb && q1 && q2) {
          const thr2 = { x: thr.x + (pb.x - pa.x), y: thr.y + (pb.y - pa.y) };
          const hit = lineIntersect(thr, thr2, q1, q2);
          if (hit) setPoint(op.out, hit.x, hit.y);
        }
        break;
      }
      case "intersectLines": {
        const p1 = resolvePt(op.l1[0]), p2 = resolvePt(op.l1[1]);
        const q1 = resolvePt(op.l2[0]), q2 = resolvePt(op.l2[1]);
        if (p1 && p2 && q1 && q2) {
          const hit = lineIntersect(p1, p2, q1, q2);
          if (hit) setPoint(op.out, hit.x, hit.y);
        }
        break;
      }
      case "orthoproject": {
        const p = resolvePt(op.point), a = resolvePt(op.line[0]), b = resolvePt(op.line[1]);
        if (p && a && b) {
          const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy;
          if (l2 > 1e-10) {
            const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2;
            setPoint(op.out, a.x + t * dx, a.y + t * dy);
          }
        }
        break;
      }
      case "perpendicular": {
        const at = resolvePt(op.at), a = resolvePt(op.to[0]), b = resolvePt(op.to[1]);
        if (at && a && b) {
          const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
          setPoint(op.out, at.x - (dy / len) * op.length, at.y + (dx / len) * op.length);
        }
        break;
      }
      case "circumcircle": {
        const a = resolvePt(op.pts[0]), b = resolvePt(op.pts[1]), c = resolvePt(op.pts[2]);
        if (a && b && c) {
          const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
          if (Math.abs(d) > 1e-9) {
            const a2 = a.x * a.x + a.y * a.y, b2 = b.x * b.x + b.y * b.y, c2 = c.x * c.x + c.y * c.y;
            const ux = (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d;
            const uy = (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d;
            setPoint(op.outCenter, ux, uy);
            if (op.draw !== false) {
              circles.push({
                center: op.outCenter,
                radius: Math.hypot(a.x - ux, a.y - uy),
                dashed: op.dashed,
                stroke: op.stroke || "#2563eb",
              });
            }
          }
        }
        break;
      }
      case "incircle": {
        const a = resolvePt(op.pts[0]), b = resolvePt(op.pts[1]), c = resolvePt(op.pts[2]);
        if (a && b && c) {
          const la = Math.hypot(b.x - c.x, b.y - c.y);
          const lb = Math.hypot(a.x - c.x, a.y - c.y);
          const lc = Math.hypot(a.x - b.x, a.y - b.y);
          const perim = la + lb + lc;
          if (perim > 1e-9) {
            const ix = (la * a.x + lb * b.x + lc * c.x) / perim;
            const iy = (la * a.y + lb * b.y + lc * c.y) / perim;
            setPoint(op.outCenter, ix, iy);
            const area2 = Math.abs((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y));
            const r = area2 / perim;
            if (op.draw !== false && r > 0) {
              circles.push({
                center: op.outCenter,
                radius: r,
                dashed: op.dashed,
                stroke: op.stroke || "#059669",
              });
            }
          }
        }
        break;
      }
      case "reflectPoint": {
        const p = resolvePt(op.point), c = resolvePt(op.center);
        if (p && c) setPoint(op.out, 2 * c.x - p.x, 2 * c.y - p.y);
        break;
      }
      case "reflectLine": {
        const p = resolvePt(op.point), a = resolvePt(op.line[0]), b = resolvePt(op.line[1]);
        if (p && a && b) {
          const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy;
          if (l2 > 1e-10) {
            const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2;
            const hx = a.x + t * dx, hy = a.y + t * dy;
            setPoint(op.out, 2 * hx - p.x, 2 * hy - p.y);
          }
        }
        break;
      }
      case "rotate": {
        const p = resolvePt(op.point), c = resolvePt(op.center);
        if (p && c) {
          const rad = (Number(op.angleDeg) * Math.PI) / 180;
          const dx = p.x - c.x, dy = p.y - c.y;
          setPoint(op.out, c.x + dx * Math.cos(rad) - dy * Math.sin(rad), c.y + dx * Math.sin(rad) + dy * Math.cos(rad));
        }
        break;
      }
      case "translate": {
        const p = resolvePt(op.point), u = resolvePt(op.vec[0]), v = resolvePt(op.vec[1]);
        if (p && u && v) setPoint(op.out, p.x + (v.x - u.x), p.y + (v.y - u.y));
        break;
      }
      case "homothety": {
        const p = resolvePt(op.point), c = resolvePt(op.center);
        if (p && c) {
          const k = Number(op.k);
          setPoint(op.out, c.x + k * (p.x - c.x), c.y + k * (p.y - c.y));
        }
        break;
      }
      case "circlePointAngle": {
        const c = resolvePt(op.center);
        if (c) {
          const rad = (Number(op.angleDeg) * Math.PI) / 180;
          setPoint(op.out, c.x + Number(op.radius) * Math.cos(rad), c.y + Number(op.radius) * Math.sin(rad));
        }
        break;
      }
    }
  }

  return { pointMap, circles, polygons, segments, lines, vectors, rightAngles, ggbErrors };
}

function renderGeometrySvg(spec: GeometrySpec): string {
  const W = 560;
  const H = 340;
  const pad = 40;
  const padT = spec.title ? 46 : pad;

  const {
    pointMap,
    circles: resolvedCircles,
    polygons: resolvedPolygons,
    segments: resolvedSegments,
    lines: resolvedLines,
    vectors: resolvedVectors,
    rightAngles: resolvedRightAngles,
  } = resolveGeometrySpec(spec);

  const resolvePt = (ref: GeometryPointRef): { x: number; y: number } | null => {
    if (Array.isArray(ref) && ref.length >= 2) return { x: Number(ref[0]), y: Number(ref[1]) };
    if (typeof ref === "string") {
      const found = pointMap.get(ref);
      return found ? { x: found.x, y: found.y } : null;
    }
    if (ref && typeof ref === "object" && "x" in ref && "y" in ref) {
      return { x: Number(ref.x), y: Number(ref.y) };
    }
    return null;
  };

  // Compute uniform aspect-ratio viewport from points, circles & optional explicit range
  let minX = spec.xRange ? spec.xRange[0] : Infinity;
  let maxX = spec.xRange ? spec.xRange[1] : -Infinity;
  let minY = spec.yRange ? spec.yRange[0] : Infinity;
  let maxY = spec.yRange ? spec.yRange[1] : -Infinity;

  if (!spec.xRange || !spec.yRange) {
    for (const p of pointMap.values()) {
      if (!spec.xRange) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); }
      if (!spec.yRange) { minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); }
    }
    for (const c of resolvedCircles) {
      const cp = resolvePt(c.center);
      if (cp) {
        if (!spec.xRange) { minX = Math.min(minX, cp.x - c.radius); maxX = Math.max(maxX, cp.x + c.radius); }
        if (!spec.yRange) { minY = Math.min(minY, cp.y - c.radius); maxY = Math.max(maxY, cp.y + c.radius); }
      }
    }
    if (!Number.isFinite(minX)) { minX = -5; maxX = 5; }
    if (!Number.isFinite(minY)) { minY = -4; maxY = 4; }
    const dx = Math.max(1, maxX - minX);
    const dy = Math.max(1, maxY - minY);
    minX -= dx * 0.16;
    maxX += dx * 0.16;
    minY -= dy * 0.16;
    maxY += dy * 0.16;
  }

  const drawW = W - 2 * pad;
  const drawH = H - padT - pad;
  const scale = Math.min(drawW / Math.max(0.1, maxX - minX), drawH / Math.max(0.1, maxY - minY));
  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;
  const toPxX = (x: number) => W / 2 + (x - midX) * scale;
  const toPxY = (y: number) => padT + drawH / 2 - (y - midY) * scale;

  const arrowId = `geo-arr-${Math.random().toString(36).slice(2, 8)}`;
  const segArrowEndId = `geo-sege-${Math.random().toString(36).slice(2, 8)}`;
  const segArrowStartId = `geo-segs-${Math.random().toString(36).slice(2, 8)}`;
  const parts: string[] = [];
  parts.push(
    `<defs>` +
      `<marker id="${arrowId}" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="#2563eb" /></marker>` +
      `<marker id="${segArrowEndId}" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><polygon points="0 0, 7 3, 0 6" fill="#334155" /></marker>` +
      `<marker id="${segArrowStartId}" markerWidth="7" markerHeight="7" refX="1" refY="3" orient="auto"><polygon points="7 0, 0 3, 7 6" fill="#334155" /></marker>` +
    `</defs>`
  );
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#ffffff" />`);

  if (spec.title) {
    parts.push(`<text x="${W / 2}" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${formatSvgMathText(spec.title)}</text>`);
  }

  // Optional grid & axes
  if (spec.showGrid) {
    const step = chooseNiceStep(Math.max(maxX - minX, maxY - minY));
    for (let x = Math.floor(minX / step) * step; x <= maxX; x += step) {
      parts.push(`<line x1="${toPxX(x).toFixed(1)}" y1="${padT}" x2="${toPxX(x).toFixed(1)}" y2="${H - pad}" stroke="#f1f5f9" stroke-width="1" />`);
    }
    for (let y = Math.floor(minY / step) * step; y <= maxY; y += step) {
      parts.push(`<line x1="${pad}" y1="${toPxY(y).toFixed(1)}" x2="${W - pad}" y2="${toPxY(y).toFixed(1)}" stroke="#f1f5f9" stroke-width="1" />`);
    }
  }
  if (spec.showAxes) {
    const ox = toPxX(0);
    const oy = toPxY(0);
    parts.push(`<line x1="${pad}" y1="${oy.toFixed(1)}" x2="${W - pad}" y2="${oy.toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" />`);
    parts.push(`<line x1="${ox.toFixed(1)}" y1="${padT}" x2="${ox.toFixed(1)}" y2="${H - pad}" stroke="#94a3b8" stroke-width="1.2" />`);
  }

  // Polygons
  for (const poly of resolvedPolygons) {
    if (!poly || !Array.isArray(poly.points)) continue;
    const coords = poly.points.map(resolvePt).filter(Boolean) as Array<{ x: number; y: number }>;
    if (coords.length < 3) continue;
    const ptsAttr = coords.map((p) => `${toPxX(p.x).toFixed(1)},${toPxY(p.y).toFixed(1)}`).join(" ");
    const opacity = poly.fill === "none" ? 0 : (poly.fillOpacity ?? 0.10);
    parts.push(
      `<polygon points="${ptsAttr}" fill="${escapeAttr(poly.fill || "#3b82f6")}" fill-opacity="${opacity}" stroke="${escapeAttr(poly.stroke || "#1e293b")}" stroke-width="1.8" ${poly.dashed ? 'stroke-dasharray="5,4"' : ""} />`
    );
  }

  const geoPlacer = createLabelPlacer({ minX: 8, maxX: W - 8, minY: spec.title ? 30 : 8, maxY: H - 8 });
  const geoLabelLayer: string[] = [];

  for (const pt of pointMap.values()) {
    if (!pt.hidden) geoPlacer.reserveDot(toPxX(pt.x), toPxY(pt.y), 7);
  }

  // Circles
  for (const c of resolvedCircles) {
    const cp = resolvePt(c.center);
    if (!cp || !Number.isFinite(c.radius)) continue;
    const cx = toPxX(cp.x);
    const cy = toPxY(cp.y);
    const rPx = c.radius * scale;
    parts.push(
      `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rPx.toFixed(1)}" fill="${escapeAttr(c.fill || "none")}" fill-opacity="${c.fill && c.fill !== "none" ? "0.1" : "0"}" stroke="${escapeAttr(c.stroke || "#2563eb")}" stroke-width="1.8" ${c.dashed ? 'stroke-dasharray="5,4"' : ""} />`
    );
    if (c.label) {
      const pos = geoPlacer.place(cx + rPx * 0.72, cy - rPx * 0.72, c.label, 11, {
        preferred: [[5, -4, "start"], [-5, -4, "end"], [5, 14, "start"]],
      });
      geoLabelLayer.push(`<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="11" font-weight="600" fill="${escapeAttr(c.stroke || "#2563eb")}" style="${SVG_LABEL_HALO}">${formatSvgMathText(c.label)}</text>`);
    }
  }

  // Highlighted circle arcs
  for (const arc of spec.arcs || []) {
    const cp = resolvePt(arc.center);
    const fp = resolvePt(arc.from);
    const tp = resolvePt(arc.to);
    if (!cp || !fp || !tp) continue;
    const cx = toPxX(cp.x), cy = toPxY(cp.y);
    const rPx = arc.radius ? arc.radius * scale : Math.hypot(toPxX(fp.x) - cx, toPxY(fp.y) - cy);
    const a1 = Math.atan2(toPxY(fp.y) - cy, toPxX(fp.x) - cx);
    const a2 = Math.atan2(toPxY(tp.y) - cy, toPxX(tp.x) - cx);
    const sx = cx + rPx * Math.cos(a1), sy = cy + rPx * Math.sin(a1);
    const ex = cx + rPx * Math.cos(a2), ey = cy + rPx * Math.sin(a2);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const largeArc = arc.largeArc ? 1 : 0;
    const color = arc.color || "#dc2626";
    const sw = arc.strokeWidth || 2.8;
    parts.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${rPx.toFixed(1)} ${rPx.toFixed(1)} 0 ${largeArc} ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${escapeAttr(color)}" stroke-width="${sw}" stroke-linecap="round" />`);
  }

  // Extended lines & rays
  for (const l of resolvedLines) {
    const p1 = resolvePt(l.from);
    const p2 = resolvePt(l.to);
    if (!p1 || !p2) continue;
    const x1 = toPxX(p1.x), y1 = toPxY(p1.y), x2 = toPxX(p2.x), y2 = toPxY(p2.y);
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ext = 250;
    const ex1 = l.kind === "ray" ? x1 : x1 - (dx / len) * ext;
    const ey1 = l.kind === "ray" ? y1 : y1 - (dy / len) * ext;
    const ex2 = x2 + (dx / len) * ext, ey2 = y2 + (dy / len) * ext;
    parts.push(
      `<line x1="${ex1.toFixed(1)}" y1="${ey1.toFixed(1)}" x2="${ex2.toFixed(1)}" y2="${ey2.toFixed(1)}" stroke="${escapeAttr(l.color || "#64748b")}" stroke-width="1.5" ${l.dashed ? 'stroke-dasharray="5,4"' : ""} />`
    );
    if (l.label) {
      const pos = geoPlacer.place((x1 + x2) / 2, (y1 + y2) / 2, l.label, 11, {
        preferred: [[6, -6, "start"], [-6, -6, "end"], [6, 14, "start"]],
      });
      geoLabelLayer.push(`<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="11" font-weight="600" fill="${escapeAttr(l.color || "#334155")}" style="${SVG_LABEL_HALO}">${formatSvgMathText(l.label)}</text>`);
    }
  }

  // Right angle markers
  for (const ra of resolvedRightAngles) {
    const a = resolvePt(ra.a);
    const v = resolvePt(ra.vertex);
    const c = resolvePt(ra.c);
    if (!a || !v || !c) continue;
    const vx = toPxX(v.x), vy = toPxY(v.y);
    const ux = toPxX(a.x) - vx, uy = toPxY(a.y) - vy;
    const wx = toPxX(c.x) - vx, wy = toPxY(c.y) - vy;
    const uLen = Math.hypot(ux, uy) || 1;
    const wLen = Math.hypot(wx, wy) || 1;
    const sz = 11;
    const p1x = vx + (ux / uLen) * sz, p1y = vy + (uy / uLen) * sz;
    const p3x = vx + (wx / wLen) * sz, p3y = vy + (wy / wLen) * sz;
    const p2x = p1x + (wx / wLen) * sz, p2y = p1y + (wy / wLen) * sz;
    parts.push(
      `<polyline points="${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)}" fill="none" stroke="${escapeAttr(ra.color || "#dc2626")}" stroke-width="1.5" />`
    );
  }

  // Angle arcs
  for (const ang of spec.angles || []) {
    const a = resolvePt(ang.a);
    const v = resolvePt(ang.vertex);
    const c = resolvePt(ang.c);
    if (!a || !v || !c) continue;
    const vx = toPxX(v.x), vy = toPxY(v.y);
    const ang1 = Math.atan2(toPxY(a.y) - vy, toPxX(a.x) - vx);
    const ang2 = Math.atan2(toPxY(c.y) - vy, toPxX(c.x) - vx);
    const baseR = ang.radius || 22;
    let diff = ang2 - ang1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const color = ang.color || "#d97706";
    const count = Math.max(1, Math.min(3, ang.arcsCount || 1));
    for (let k = 0; k < count; k++) {
      const r = baseR + k * 4.5;
      const sx = vx + r * Math.cos(ang1), sy = vy + r * Math.sin(ang1);
      const ex = vx + r * Math.cos(ang2), ey = vy + r * Math.sin(ang2);
      parts.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${escapeAttr(color)}" stroke-width="1.7" />`);
    }
    if (ang.ticks && ang.ticks > 0) {
      const midAng = ang1 + diff / 2;
      const rMid = baseR + (count - 1) * 2.25;
      for (let t = 0; t < ang.ticks; t++) {
        const aTick = midAng + (t - (ang.ticks - 1) / 2) * 0.14;
        const tx1 = vx + (rMid - 4) * Math.cos(aTick), ty1 = vy + (rMid - 4) * Math.sin(aTick);
        const tx2 = vx + (rMid + 4) * Math.cos(aTick), ty2 = vy + (rMid + 4) * Math.sin(aTick);
        parts.push(`<line x1="${tx1.toFixed(1)}" y1="${ty1.toFixed(1)}" x2="${tx2.toFixed(1)}" y2="${ty2.toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.5" />`);
      }
    }
    if (ang.label) {
      const midAng = ang1 + diff / 2;
      const rOuter = baseR + (count - 1) * 4.5;
      const lx = vx + (rOuter + 14) * Math.cos(midAng);
      const ly = vy + (rOuter + 14) * Math.sin(midAng);
      const pos = geoPlacer.place(lx, ly, ang.label, 10.5, { preferred: [[0, 3, "middle"]] });
      geoLabelLayer.push(`<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="10.5" font-weight="600" fill="${escapeAttr(color)}" style="${SVG_LABEL_HALO}">${formatSvgMathText(ang.label)}</text>`);
    }
  }

  // Segments
  for (const s of resolvedSegments) {
    const p1 = resolvePt(s.from);
    const p2 = resolvePt(s.to);
    if (!p1 || !p2) continue;
    const x1 = toPxX(p1.x), y1 = toPxY(p1.y), x2 = toPxX(p2.x), y2 = toPxY(p2.y);
    const color = s.color || "#1e293b";
    const markerAttrs = s.arrowBoth
      ? ` marker-start="url(#${segArrowStartId})" marker-end="url(#${segArrowEndId})"`
      : s.arrowEnd
        ? ` marker-end="url(#${segArrowEndId})"`
        : "";
    parts.push(
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.8" ${s.dashed ? 'stroke-dasharray="5,4"' : ""}${markerAttrs} />`
    );
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
    if (s.ticks && s.ticks > 0) {
      const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      for (let t = 0; t < s.ticks; t++) {
        const shift = (t - (s.ticks - 1) / 2) * 4;
        const tx = mx + ux * shift, ty = my + uy * shift;
        parts.push(`<line x1="${(tx - nx * 4.5).toFixed(1)}" y1="${(ty - ny * 4.5).toFixed(1)}" x2="${(tx + nx * 4.5).toFixed(1)}" y2="${(ty + ny * 4.5).toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.4" />`);
      }
    }
    if (s.label) {
      const pos = geoPlacer.place(mx + nx * 13, my + ny * 13, s.label, 10.5, {
        preferred: [[0, 3, "middle"], [-nx * 24, -ny * 24 + 3, "middle"]],
      });
      geoLabelLayer.push(`<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="10.5" font-weight="600" fill="${escapeAttr(color)}" style="${SVG_LABEL_HALO}">${formatSvgMathText(s.label)}</text>`);
    }
  }

  // Vectors
  for (const v of resolvedVectors) {
    const p1 = resolvePt(v.from);
    const p2 = resolvePt(v.to);
    if (!p1 || !p2) continue;
    const x1 = toPxX(p1.x), y1 = toPxY(p1.y), x2 = toPxX(p2.x), y2 = toPxY(p2.y);
    const color = v.color || "#2563eb";
    parts.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="2.1" marker-end="url(#${arrowId})" />`);
    if (v.label) {
      const pos = geoPlacer.place((x1 + x2) / 2, (y1 + y2) / 2, v.label, 11, {
        preferred: [[8, -8, "start"], [-8, -8, "end"], [8, 16, "start"]],
      });
      geoLabelLayer.push(`<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="11" font-weight="700" fill="${escapeAttr(color)}" style="${SVG_LABEL_HALO}">${formatSvgMathText(v.label)}</text>`);
    }
  }

  // Points & Labels (labels rendered with collision avoidance + crisp white halo on top layer)
  for (const pt of pointMap.values()) {
    const px = toPxX(pt.x);
    const py = toPxY(pt.y);
    const color = pt.color || "#0f172a";
    if (!pt.hidden) {
      parts.push(
        `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.2" fill="#ffffff" />` +
        `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.2" fill="${pt.hollow ? "#ffffff" : escapeAttr(color)}" stroke="${escapeAttr(color)}" stroke-width="1.6" />`
      );
    }
    if (pt.label) {
      const preferred: Array<[number, number, "start" | "middle" | "end"]> | undefined = pt.offset
        ? [[pt.offset[0], pt.offset[1], "start"]]
        : undefined;
      const pos = geoPlacer.place(px, py, pt.label, 12, { preferred });
      geoLabelLayer.push(`<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="12" font-weight="700" fill="#0f172a" style="${SVG_LABEL_HALO}">${formatSvgMathText(pt.label)}</text>`);
    }
  }

  for (const lbl of spec.labels || []) {
    const pos = geoPlacer.place(toPxX(lbl.x), toPxY(lbl.y), lbl.text, 11.5, {
      preferred: [[0, 0, "start"]],
    });
    geoLabelLayer.push(`<text x="${pos.x.toFixed(1)}" y="${pos.y.toFixed(1)}" text-anchor="${pos.anchor}" font-size="11.5" font-weight="600" fill="${escapeAttr(lbl.color || "#334155")}" style="${SVG_LABEL_HALO}">${formatSvgMathText(lbl.text)}</text>`);
  }

  parts.push(geoLabelLayer.join(""));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="w-full max-w-[560px] h-auto mx-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white shadow-sm">${parts.join("")}</svg>`;
}

function renderNumberLineSvg(spec: NumberLineSpec): string {
  const W = 560;
  const H = 135;
  const padL = 36;
  const padR = 36;
  const yAxis = 76;
  const min = Number.isFinite(spec.min) ? Number(spec.min) : -6;
  const max = Number.isFinite(spec.max) ? Number(spec.max) : 6;
  const span = max > min ? max - min : 12;
  const toPx = (v: number) => padL + ((v - min) / span) * (W - padL - padR);

  const parts: string[] = [];
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#ffffff" />`);
  if (spec.title) {
    parts.push(`<text x="${W / 2}" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">${formatSvgMathText(spec.title)}</text>`);
  }

  // Axis line + arrow
  parts.push(`<line x1="${padL - 12}" y1="${yAxis}" x2="${W - padR + 12}" y2="${yAxis}" stroke="#334155" stroke-width="1.6" />`);
  parts.push(`<polygon points="${W - padR + 16},${yAxis} ${W - padR + 8},${yAxis - 4} ${W - padR + 8},${yAxis + 4}" fill="#334155" />`);

  // Ticks
  const step = spec.step && spec.step > 0 ? spec.step : chooseNiceStep(span);
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) {
    const px = toPx(v);
    parts.push(`<line x1="${px.toFixed(1)}" y1="${yAxis - 5}" x2="${px.toFixed(1)}" y2="${yAxis + 5}" stroke="#475569" stroke-width="1.2" />`);
    parts.push(`<text x="${px.toFixed(1)}" y="${yAxis + 22}" text-anchor="middle" font-size="10.5" fill="#475569">${formatSvgMathText(formatTickNumber(v))}</text>`);
  }

  // Intervals
  for (const iv of spec.intervals || []) {
    const color = iv.color || "#2563eb";
    const isNegInf = iv.from === "-inf" || iv.from === "-oo";
    const isPosInf = iv.to === "+inf" || iv.to === "inf" || iv.to === "+oo";
    const x1 = isNegInf ? padL - 10 : toPx(Number(iv.from));
    const x2 = isPosInf ? W - padR + 8 : toPx(Number(iv.to));
    parts.push(`<line x1="${x1.toFixed(1)}" y1="${yAxis}" x2="${x2.toFixed(1)}" y2="${yAxis}" stroke="${escapeAttr(color)}" stroke-width="5" stroke-opacity="0.78" />`);

    if (!isNegInf && typeof iv.from === "number") {
      parts.push(`<circle cx="${x1.toFixed(1)}" cy="${yAxis}" r="5" fill="${iv.leftClosed ? escapeAttr(color) : "#ffffff"}" stroke="${escapeAttr(color)}" stroke-width="2" />`);
    }
    if (!isPosInf && typeof iv.to === "number") {
      parts.push(`<circle cx="${x2.toFixed(1)}" cy="${yAxis}" r="5" fill="${iv.rightClosed ? escapeAttr(color) : "#ffffff"}" stroke="${escapeAttr(color)}" stroke-width="2" />`);
    }
    if (iv.label) {
      parts.push(`<text x="${((x1 + x2) / 2).toFixed(1)}" y="${yAxis - 15}" text-anchor="middle" font-size="11" font-weight="700" fill="${escapeAttr(color)}">${formatSvgMathText(iv.label)}</text>`);
    }
  }

  // Points
  for (const pt of spec.points || []) {
    const px = toPx(pt.value);
    const color = pt.color || "#dc2626";
    parts.push(`<circle cx="${px.toFixed(1)}" cy="${yAxis}" r="4.5" fill="${pt.filled !== false ? escapeAttr(color) : "#ffffff"}" stroke="${escapeAttr(color)}" stroke-width="2" />`);
    if (pt.label) {
      parts.push(`<text x="${px.toFixed(1)}" y="${yAxis - 14}" text-anchor="middle" font-size="11" font-weight="700" fill="${escapeAttr(color)}">${formatSvgMathText(pt.label)}</text>`);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="w-full max-w-[560px] h-auto mx-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white shadow-sm">${parts.join("")}</svg>`;
}

function renderTreeSvg(spec: TreeSpec): string {
  const root: TreeNodeSpec = spec.root || { label: "Départ", children: [] };
  const countLeaves = (n: TreeNodeSpec): number =>
    !n.children || n.children.length === 0 ? 1 : n.children.reduce((acc, c) => acc + countLeaves(c), 0);
  const maxDepth = (n: TreeNodeSpec): number =>
    !n.children || n.children.length === 0 ? 1 : 1 + Math.max(...n.children.map(maxDepth));

  const leaves = Math.max(1, countLeaves(root));
  const depth = Math.max(2, maxDepth(root));
  const W = Math.max(460, depth * 165);
  const H = Math.max(200, leaves * 44 + 40);
  const padX = 48;
  const padT = spec.title ? 40 : 22;
  const colW = (W - 2 * padX) / Math.max(1, depth - 1);

  const parts: string[] = [];
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#ffffff" />`);
  if (spec.title) {
    parts.push(`<text x="${W / 2}" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">${formatSvgMathText(spec.title)}</text>`);
  }

  let nextLeafY = 0;
  const rowH = (H - padT - 20) / Math.max(1, leaves);

  const layout = (node: TreeNodeSpec, d: number): { x: number; y: number } => {
    const x = padX + d * colW;
    if (!node.children || node.children.length === 0) {
      const y = padT + (nextLeafY + 0.5) * rowH;
      nextLeafY++;
      return { x, y };
    }
    const childPos = node.children.map((c) => ({ child: c, pos: layout(c, d + 1) }));
    const y = (childPos[0].pos.y + childPos[childPos.length - 1].pos.y) / 2;

    for (const { child, pos } of childPos) {
      const color = child.color || "#334155";
      parts.push(`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${pos.x.toFixed(1)}" y2="${pos.y.toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.6" />`);
      if (child.prob) {
        const mx = (x + pos.x) / 2;
        const my = (y + pos.y) / 2 - 5;
        parts.push(`<rect x="${(mx - 18).toFixed(1)}" y="${(my - 10).toFixed(1)}" width="36" height="13" rx="3" fill="#ffffff" />`);
        parts.push(`<text x="${mx.toFixed(1)}" y="${my.toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="#2563eb">${formatSvgMathText(child.prob)}</text>`);
      }
      parts.push(`<circle cx="${pos.x.toFixed(1)}" cy="${pos.y.toFixed(1)}" r="13" fill="#eff6ff" stroke="${escapeAttr(child.color || "#2563eb")}" stroke-width="1.6" />`);
      parts.push(`<text x="${pos.x.toFixed(1)}" y="${(pos.y + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${formatSvgMathText(child.label)}</text>`);
    }
    return { x, y };
  };

  const rootPos = layout(root, 0);
  parts.push(`<circle cx="${rootPos.x.toFixed(1)}" cy="${rootPos.y.toFixed(1)}" r="12" fill="#f1f5f9" stroke="#334155" stroke-width="1.6" />`);
  if (root.label) {
    parts.push(`<text x="${rootPos.x.toFixed(1)}" y="${(rootPos.y + 4).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${formatSvgMathText(root.label)}</text>`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="w-full max-w-[580px] h-auto mx-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white shadow-sm">${parts.join("")}</svg>`;
}

function renderChartSvg(spec: ChartSpec): string {
  const W = 540;
  const H = 280;
  const padL = 48;
  const padR = 24;
  const padT = spec.title ? 36 : 22;
  const padB = 42;
  const labels = spec.labels || [];
  const values = spec.values || [];
  const maxVal = Math.max(1, ...values.map((v) => Number(v) || 0));
  const color = spec.color || "#2563eb";
  const drawW = W - padL - padR;
  const drawH = H - padT - padB;
  const count = Math.max(1, labels.length);
  const slotW = drawW / count;
  const barW = spec.chartType === "histogram" ? slotW : Math.min(46, slotW * 0.65);

  const parts: string[] = [];
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#ffffff" />`);
  if (spec.title) {
    parts.push(`<text x="${W / 2}" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">${formatSvgMathText(spec.title)}</text>`);
  }

  // Horizontal grid lines
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal * i) / 4;
    const py = H - padB - (i / 4) * drawH;
    parts.push(`<line x1="${padL}" y1="${py.toFixed(1)}" x2="${W - padR}" y2="${py.toFixed(1)}" stroke="#e2e8f0" stroke-width="1" />`);
    parts.push(`<text x="${padL - 6}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="#475569">${formatSvgMathText(formatTickNumber(val))}</text>`);
  }
  parts.push(`<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#334155" stroke-width="1.5" />`);
  parts.push(`<line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#334155" stroke-width="1.5" />`);

  labels.forEach((lbl, idx) => {
    const v = Number(values[idx]) || 0;
    const bh = (v / maxVal) * drawH;
    const cx = padL + (idx + 0.5) * slotW;
    const bx = cx - barW / 2;
    const by = H - padB - bh;
    parts.push(`<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" fill="${escapeAttr(color)}" fill-opacity="0.82" stroke="${escapeAttr(color)}" stroke-width="1" />`);
    parts.push(`<text x="${cx.toFixed(1)}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">${formatSvgMathText(formatTickNumber(v))}</text>`);
    parts.push(`<text x="${cx.toFixed(1)}" y="${H - padB + 15}" text-anchor="middle" font-size="10" fill="#334155">${formatSvgMathText(lbl)}</text>`);
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="w-full max-w-[540px] h-auto mx-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white shadow-sm">${parts.join("")}</svg>`;
}

/**
 * Generates an inline responsive SVG string from either a MathFigureSpec object or JSON string.
 * Returns null if invalid.
 */
export function renderMathFigureSvg(specOrRaw: MathFigureSpec | string): string | null {
  try {
    const spec = typeof specOrRaw === "string" ? tryParseMathFigureSpec(specOrRaw) : specOrRaw;
    if (!spec) return null;

    switch (spec.type) {
      case "plot":
        return renderPlotSvg(spec);
      case "geometry":
        return renderGeometrySvg(spec);
      case "numberline":
        return renderNumberLineSvg(spec);
      case "tree":
        return renderTreeSvg(spec);
      case "chart":
        return renderChartSvg(spec);
      default:
        return null;
    }
  } catch {
    return null;
  }
}

export function renderMathFigureHtml(specOrRaw: MathFigureSpec | string): string {
  const spec = typeof specOrRaw === "string" ? tryParseMathFigureSpec(specOrRaw) : specOrRaw;
  if (!spec) return "";
  const svg = renderMathFigureSvg(spec);
  if (!svg) return "";
  const caption = spec.caption
    ? `<figcaption class="math-figure-caption mt-2 max-w-full text-xs text-center text-slate-600 dark:text-slate-400 italic break-words">${renderMathCaptionHtml(spec.caption)}</figcaption>`
    : "";
  const animBadge =
    (spec.type === "geometry" || spec.type === "plot") && spec.animation?.slider
      ? `<div class="math-figure-anim-badge print:hidden mt-1.5 block w-fit max-w-full rounded-md bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2 py-1 text-center text-[10px] leading-snug font-medium text-blue-700 dark:text-blue-300 break-words">▶ Animation GeoGebra · curseur <code class="font-mono font-semibold whitespace-nowrap rounded bg-blue-100/80 dark:bg-blue-900/60 px-1 py-px">${escapeXml(spec.animation.slider)}</code>${spec.animation.description ? ` — ${escapeXml(spec.animation.description)}` : ""}</div>`
      : "";
  return `<figure class="my-4 w-full max-w-full flex flex-col items-center break-inside-avoid">${svg}${caption}${animBadge}</figure>`;
}

/**
 * Replaces ```mathfigure ... ``` fenced blocks with inline HTML <figure><svg>...</svg></figure>
 * for plain HTML renderers such as FicheContentRenderer and FichePrintContent.
 */
export function convertMathFigureBlocksToHtml(text: string): string {
  if (!text) return text;
  return text.replace(/```(?:mathfigure|figure)\s*\r?\n([\s\S]*?)```/gi, (match, body) => {
    const html = renderMathFigureHtml(body);
    return html || match;
  });
}

/**
 * Validates mathematical consistency of a figure before storing or displaying it:
 * checks GeoGebra command compilation, right-angle orthogonality (2D),
 * contextual vertex/altitude/midpoint/length consistency, Thales collinearity,
 * positive radii, and plottable 2D expressions.
 */
export function validateMathFigureSpec(
  specOrRaw: MathFigureSpec | string,
  contextText?: string
): {
  valid: boolean;
  issues: string[];
} {
  const spec = typeof specOrRaw === "string" ? tryParseMathFigureSpec(specOrRaw) : specOrRaw;
  if (!spec) return { valid: false, issues: ["JSON mathfigure invalide"] };

  const issues: string[] = [];
  if (spec.type === "geometry") {
    const {
      pointMap,
      circles,
      polygons,
      segments,
      rightAngles,
      ggbErrors,
    } = resolveGeometrySpec(spec);

    if (ggbErrors.length > 0) {
      issues.push(...ggbErrors);
    }

    const resolvePt = (r: GeometryPointRef) =>
      Array.isArray(r) ? { x: Number(r[0]), y: Number(r[1]) } : typeof r === "string" ? pointMap.get(r) : r;

    const rawContext = `${spec.title || ""} ${spec.caption || ""} ${contextText || ""}`;
    const meta = rawContext
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    const is3D = /\b(cube|pave|pyramide|prisme|tetraedre|cone|cylindre|espace)\b/.test(meta);

    if (!is3D) {
      for (const ra of rightAngles) {
        const a = resolvePt(ra.a), v = resolvePt(ra.vertex), c = resolvePt(ra.c);
        if (a && v && c) {
          const ux = a.x - v.x, uy = a.y - v.y, wx = c.x - v.x, wy = c.y - v.y;
          const nu = Math.hypot(ux, uy), nw = Math.hypot(wx, wy);
          if (nu > 0 && nw > 0) {
            const cos = Math.abs((ux * wx + uy * wy) / (nu * nw));
            if (cos > 0.06) issues.push(`Angle droit non orthogonal (cos=${cos.toFixed(2)})`);
          }
        }
      }

      // Context check 1: "rectangle en X" -> rightAngle vertex must match X AND angle at X must be 90 deg
      const rectMatch = `${spec.title || ""} ${spec.caption || ""}`
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .match(/\brectangle\s+en\s+\$?([A-Z])\$?\b/i);
      if (rectMatch) {
        const vName = rectMatch[1].toUpperCase();
        if (pointMap.has(vName)) {
          const hasMarkerAtV = rightAngles.some(
            (ra) => typeof ra.vertex === "string" && ra.vertex.toUpperCase() === vName
          );
          if (!hasMarkerAtV && rightAngles.length > 0) {
            issues.push(`Titre/légende indique rectangle en ${vName} mais l'angle droit est marqué ailleurs`);
          }
          const triPoly = polygons.find(
            (p) => p.points.length === 3 && p.points.some((nm) => nm === vName)
          );
          if (triPoly) {
            const others = triPoly.points.filter((nm) => nm !== vName).map(resolvePt);
            const vPt = pointMap.get(vName)!;
            if (others.length === 2 && others[0] && others[1]) {
              const ux = others[0].x - vPt.x, uy = others[0].y - vPt.y;
              const wx = others[1].x - vPt.x, wy = others[1].y - vPt.y;
              const nu = Math.hypot(ux, uy), nw = Math.hypot(wx, wy);
              if (nu > 0 && nw > 0) {
                const cos = Math.abs((ux * wx + uy * wy) / (nu * nw));
                if (cos > 0.06) {
                  issues.push(`Triangle annoncé rectangle en ${vName} mais angle(${vName}) non droit (cos=${cos.toFixed(2)})`);
                }
              }
            }
          }
        }
      }

      // Context check 2: "hauteur AH" / "avec hauteur [AH]" -> foot point (e.g. H) must lie on opposite side line & be perpendicular
      const altMatch = `${spec.title || ""} ${spec.caption || ""}`
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .match(/\bhauteur\s+\[?([A-Z])([A-Z])\]?\b/);
      if (altMatch) {
        const p1Name = altMatch[1], p2Name = altMatch[2];
        const triPoly = polygons.find((p) => p.points.length === 3);
        if (triPoly && pointMap.has(p1Name) && pointMap.has(p2Name)) {
          const vSet = new Set(triPoly.points.map((x) => (typeof x === "string" ? x : "")));
          let apexName: string | null = null;
          let footName: string | null = null;
          if (vSet.has(p1Name) && !vSet.has(p2Name)) {
            apexName = p1Name;
            footName = p2Name;
          } else if (vSet.has(p2Name) && !vSet.has(p1Name)) {
            apexName = p2Name;
            footName = p1Name;
          }
          if (apexName && footName) {
            const baseNames = triPoly.points.filter((nm): nm is string => typeof nm === "string" && nm !== apexName);
            if (baseNames.length === 2 && pointMap.has(baseNames[0]) && pointMap.has(baseNames[1])) {
              const B1 = pointMap.get(baseNames[0])!;
              const B2 = pointMap.get(baseNames[1])!;
              const Apx = pointMap.get(apexName)!;
              const H = pointMap.get(footName)!;
              const dx = B2.x - B1.x, dy = B2.y - B1.y, len = Math.hypot(dx, dy);
              if (len > 1e-6) {
                const distToBaseLine = Math.abs((H.x - B1.x) * dy - (H.y - B1.y) * dx) / len;
                if (distToBaseLine > 0.08) {
                  issues.push(`Pied de hauteur ${footName} hors de la droite (${baseNames[0]}${baseNames[1]}) (d=${distToBaseLine.toFixed(2)})`);
                }
                const ax = H.x - Apx.x, ay = H.y - Apx.y, alen = Math.hypot(ax, ay);
                if (alen > 1e-6) {
                  const cos = Math.abs((ax * dx + ay * dy) / (alen * len));
                  if (cos > 0.06) {
                    issues.push(`Hauteur [${apexName}${footName}] non perpendiculaire à (${baseNames[0]}${baseNames[1]})`);
                  }
                }
              }
            }
          }
        }
      }

      // Context check 3: numeric segment labels must match Euclidean scale uniformly
      const scaleSamples: Array<{ label: string; ratio: number }> = [];
      for (const seg of segments) {
        const lbl = (seg.label || "").trim().replace(",", ".");
        if (!/^\d+(?:\.\d+)?$/.test(lbl)) continue;
        const val = Number(lbl);
        if (!(val > 0)) continue;
        const p1 = resolvePt(seg.from), p2 = resolvePt(seg.to);
        if (p1 && p2) {
          const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
          if (len > 1e-6) scaleSamples.push({ label: lbl, ratio: len / val });
        }
      }
      if (scaleSamples.length >= 2) {
        const minR = Math.min(...scaleSamples.map((s) => s.ratio));
        const maxR = Math.max(...scaleSamples.map((s) => s.ratio));
        if (minR > 0 && maxR / minR > 1.08) {
          issues.push(
            `Longueurs étiquetées incohérentes avec les coordonnées (${scaleSamples.map((s) => s.label).join(", ")})`
          );
        }
      }

      if ((meta.includes("thales") || meta.includes("milieux")) && pointMap.has("A") && pointMap.has("B") && pointMap.has("C")) {
        const A = pointMap.get("A")!, B = pointMap.get("B")!, C = pointMap.get("C")!;
        const isMilieux = meta.includes("milieux") && !meta.includes("thales");
        const distToEdge = (P: { x: number; y: number }, P1: { x: number; y: number }, P2: { x: number; y: number }) => {
          const dx = P2.x - P1.x, dy = P2.y - P1.y, l2 = dx * dx + dy * dy;
          if (!l2) return Math.hypot(P.x - P1.x, P.y - P1.y);
          if (!isMilieux) {
            return Math.abs((P.x - P1.x) * dy - (P.y - P1.y) * dx) / Math.sqrt(l2);
          }
          const t = Math.max(0, Math.min(1, ((P.x - P1.x) * dx + (P.y - P1.y) * dy) / l2));
          return Math.hypot(P.x - (P1.x + t * dx), P.y - (P1.y + t * dy));
        };
        for (const nm of ["M", "N", "I", "J"]) {
          const P = pointMap.get(nm);
          if (P) {
            const d = Math.min(distToEdge(P, A, B), distToEdge(P, A, C), distToEdge(P, B, C));
            if (d > 0.08) issues.push(`Point ${nm} hors des droites supports du triangle (d=${d.toFixed(2)})`);
          }
        }
      }
    }
    for (const c of circles) {
      if (!c.radius || c.radius <= 0) issues.push("Rayon de cercle invalide");
    }
  } else if (spec.type === "plot") {
    const svg = renderPlotSvg(spec);
    if (!svg.includes("<path")) issues.push("Aucune courbe valide tracée");
  }

  return { valid: issues.length === 0, issues };
}

/**
 * Computes tight world bounds for centering interactive GeoGebra coordinate views.
 */
export function getMathFigureBounds(spec: MathFigureSpec): [number, number, number, number] {
  if (spec.type === "plot") {
    return [
      Number.isFinite(spec.xMin) ? Number(spec.xMin) : -6,
      Number.isFinite(spec.xMax) ? Number(spec.xMax) : 6,
      Number.isFinite(spec.yMin) ? Number(spec.yMin) : -5,
      Number.isFinite(spec.yMax) ? Number(spec.yMax) : 6,
    ];
  }
  if (spec.type === "geometry") {
    const { pointMap, circles } = resolveGeometrySpec(spec);
    let minX = spec.xRange ? spec.xRange[0] : Infinity;
    let maxX = spec.xRange ? spec.xRange[1] : -Infinity;
    let minY = spec.yRange ? spec.yRange[0] : Infinity;
    let maxY = spec.yRange ? spec.yRange[1] : -Infinity;
    if (!spec.xRange || !spec.yRange) {
      for (const p of pointMap.values()) {
        if (!spec.xRange) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); }
        if (!spec.yRange) { minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); }
      }
      for (const c of circles) {
        const cp = Array.isArray(c.center)
          ? { x: Number(c.center[0]), y: Number(c.center[1]) }
          : typeof c.center === "string"
            ? pointMap.get(c.center)
            : c.center;
        if (cp) {
          if (!spec.xRange) { minX = Math.min(minX, cp.x - c.radius); maxX = Math.max(maxX, cp.x + c.radius); }
          if (!spec.yRange) { minY = Math.min(minY, cp.y - c.radius); maxY = Math.max(maxY, cp.y + c.radius); }
        }
      }
    }
    if (!Number.isFinite(minX)) return [-6, 6, -5, 5];
    const padX = Math.max(0.8, (maxX - minX) * 0.22);
    const padY = Math.max(0.8, (maxY - minY) * 0.22);
    return [minX - padX, maxX + padX, minY - padY, maxY + padY];
  }
  return [-6, 6, -5, 5];
}

/**
 * Translates any GeometrySpec or PlotSpec into native GeoGebra Classic commands
 * (preserving authored symbolic `ggbCommands` when present) so students can
 * inspect, zoom, and manipulate the exact dynamic construction in GeoGebra.
 */
export function toGeoGebraCommands(spec: MathFigureSpec): string[] {
  const animPrefix: string[] = [];
  if (
    (spec.type === "geometry" || spec.type === "plot") &&
    spec.animation &&
    spec.animation.slider
  ) {
    const slider = spec.animation.slider.replace(/[^a-zA-Z0-9_]/g, "");
    const existing = Array.isArray(spec.ggbCommands) ? spec.ggbCommands : [];
    const alreadyDeclared = existing.some((cmd) =>
      new RegExp(`^\\s*${slider}\\s*=`, "i").test(cmd)
    );
    if (slider && !alreadyDeclared) {
      const min = Number.isFinite(spec.animation.min) ? Number(spec.animation.min) : -5;
      const max = Number.isFinite(spec.animation.max) ? Number(spec.animation.max) : 5;
      const step = Number.isFinite(spec.animation.step) ? Number(spec.animation.step) : 0.1;
      const speed = Number.isFinite(spec.animation.speed) ? Number(spec.animation.speed) : 1;
      animPrefix.push(`${slider} = Slider(${min}, ${max}, ${step}, ${speed}, 140, false, true, false, false)`);
      if (Number.isFinite(spec.animation.defaultValue)) {
        animPrefix.push(`SetValue(${slider}, ${Number(spec.animation.defaultValue)})`);
      }
    }
  }
  if ((spec.type === "geometry" || spec.type === "plot") && Array.isArray(spec.ggbCommands) && spec.ggbCommands.length > 0) {
    return [...animPrefix, ...spec.ggbCommands];
  }
  const cmds: string[] = [];
  if (spec.type === "geometry") {
    const { pointMap, circles, polygons, segments, lines, vectors, rightAngles } = resolveGeometrySpec(spec);
    const fmt = (n: number) => Number(n.toFixed(4));
    for (const [name, p] of pointMap.entries()) {
      const safeName = name.replace(/[^a-zA-Z0-9_']/g, "");
      if (safeName) cmds.push(`${safeName} = (${fmt(p.x)}, ${fmt(p.y)})`);
    }
    const refToGgb = (ref: GeometryPointRef): string | null => {
      if (typeof ref === "string") return ref.replace(/[^a-zA-Z0-9_']/g, "");
      if (Array.isArray(ref) && ref.length >= 2) return `(${fmt(ref[0])}, ${fmt(ref[1])})`;
      if (ref && typeof ref === "object" && "x" in ref && "y" in ref) return `(${fmt(ref.x)}, ${fmt(ref.y)})`;
      return null;
    };
    for (const poly of polygons) {
      const pts = (poly.points || []).map(refToGgb).filter(Boolean);
      if (pts.length >= 3) cmds.push(`Polygon(${pts.join(", ")})`);
    }
    for (const s of segments) {
      const a = refToGgb(s.from), b = refToGgb(s.to);
      if (a && b) cmds.push(`Segment(${a}, ${b})`);
    }
    for (const l of lines) {
      const a = refToGgb(l.from), b = refToGgb(l.to);
      if (a && b) cmds.push(`Line(${a}, ${b})`);
    }
    for (const v of vectors) {
      const a = refToGgb(v.from), b = refToGgb(v.to);
      if (a && b) cmds.push(`Vector(${a}, ${b})`);
    }
    for (const c of circles) {
      const center = refToGgb(c.center);
      if (center && Number.isFinite(c.radius)) cmds.push(`Circle(${center}, ${fmt(c.radius)})`);
    }
    for (const ra of rightAngles) {
      const a = refToGgb(ra.a), v = refToGgb(ra.vertex), c = refToGgb(ra.c);
      if (a && v && c) cmds.push(`Angle(${a}, ${v}, ${c})`);
    }
  } else if (spec.type === "plot") {
    (spec.functions || []).forEach((f, idx) => {
      const expr = normalizeMathExpr(f.expr).replace(/\blog\(/g, "ln(");
      cmds.push(`f_${idx + 1}(x) = ${expr}`);
    });
    for (const p of spec.points || []) {
      cmds.push(`(${Number(p.x.toFixed(4))}, ${Number(p.y.toFixed(4))})`);
    }
  }
  return cmds;
}
