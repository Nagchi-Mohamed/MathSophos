import { compile, EvalFunction } from "mathjs";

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
  functions?: PlotFunctionSpec[];
  asymptotes?: Array<{
    axis?: "x" | "y";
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

export interface GeometrySpec {
  type: "geometry";
  title?: string;
  caption?: string;
  xRange?: [number, number];
  yRange?: [number, number];
  showGrid?: boolean;
  showAxes?: boolean;
  points?: Record<
    string,
    | [number, number]
    | {
        x: number;
        y: number;
        label?: string;
        offset?: [number, number];
        hollow?: boolean;
        color?: string;
      }
  >;
  polygons?: Array<{
    points: GeometryPointRef[];
    fill?: string;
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
  segments?: Array<{
    from: GeometryPointRef;
    to: GeometryPointRef;
    dashed?: boolean;
    color?: string;
    ticks?: number;
    label?: string;
  }>;
  lines?: Array<{
    from: GeometryPointRef;
    to: GeometryPointRef;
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

  const clipId = `clip-plot-${Math.random().toString(36).slice(2, 8)}`;
  const parts: string[] = [];

  parts.push(
    `<defs><clipPath id="${clipId}"><rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" /></clipPath></defs>`
  );
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#ffffff" />`);

  if (spec.title) {
    parts.push(
      `<text x="${W / 2}" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${escapeXml(spec.title)}</text>`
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
      parts.push(`<text x="${px.toFixed(1)}" y="${Math.min(H - 12, y0Px + 15).toFixed(1)}" text-anchor="middle" font-size="10" fill="#475569">${escapeXml(formatTickNumber(gx))}</text>`);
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
      parts.push(`<text x="${Math.max(padL - 6, x0Px - 7).toFixed(1)}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="#475569">${escapeXml(formatTickNumber(gy))}</text>`);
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
    parts.push(`<text x="${(x0Px - 8).toFixed(1)}" y="${(y0Px + 13).toFixed(1)}" text-anchor="end" font-size="10" font-weight="600" fill="#334155">O</text>`);
  }

  const clipped: string[] = [];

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

  // Asymptotes
  for (const asym of spec.asymptotes || []) {
    const color = asym.color || "#dc2626";
    if (asym.axis === "x" && typeof asym.value === "number") {
      const px = toPxX(asym.value);
      clipped.push(`<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${H - padB}" stroke="${escapeAttr(color)}" stroke-width="1.4" stroke-dasharray="5,4" />`);
      if (asym.label) {
        clipped.push(`<text x="${(px + 5).toFixed(1)}" y="${padT + 14}" font-size="10" font-weight="600" fill="${escapeAttr(color)}">${escapeXml(asym.label)}</text>`);
      }
    } else if (asym.axis === "y" && typeof asym.value === "number") {
      const py = toPxY(asym.value);
      clipped.push(`<line x1="${padL}" y1="${py.toFixed(1)}" x2="${W - padR}" y2="${py.toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.4" stroke-dasharray="5,4" />`);
      if (asym.label) {
        clipped.push(`<text x="${W - padR - 6}" y="${(py - 5).toFixed(1)}" text-anchor="end" font-size="10" font-weight="600" fill="${escapeAttr(color)}">${escapeXml(asym.label)}</text>`);
      }
    } else if (asym.expr) {
      const fn = safeCompile(asym.expr);
      if (fn) {
        const y1 = safeEval(fn, xMin);
        const y2 = safeEval(fn, xMax);
        if (Number.isFinite(y1) && Number.isFinite(y2)) {
          clipped.push(`<line x1="${toPxX(xMin).toFixed(1)}" y1="${toPxY(y1).toFixed(1)}" x2="${toPxX(xMax).toFixed(1)}" y2="${toPxY(y2).toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.4" stroke-dasharray="5,4" />`);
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

      const px = toPxX(x).toFixed(1);
      const py = toPxY(y).toFixed(1);
      dPath += prevY === null || dPath === "" ? `M ${px} ${py}` : ` L ${px} ${py}`;
      prevY = y;
    }

    if (dPath) {
      clipped.push(
        `<path d="${dPath}" fill="none" stroke="${escapeAttr(color)}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${fSpec.dashed ? 'stroke-dasharray="6,4"' : ""} />`
      );
      if (fSpec.label) {
        legendItems.push({ label: fSpec.label, color });
      }
    }
  });

  // Tangents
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
    clipped.push(`<line x1="${toPxX(xMin).toFixed(1)}" y1="${toPxY(yLeft).toFixed(1)}" x2="${toPxX(xMax).toFixed(1)}" y2="${toPxY(yRight).toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.6" stroke-dasharray="4,3" />`);
    clipped.push(`<circle cx="${toPxX(tan.at).toFixed(1)}" cy="${toPxY(y0).toFixed(1)}" r="3.5" fill="${escapeAttr(color)}" />`);
    if (tan.label) {
      clipped.push(`<text x="${(toPxX(tan.at) + 6).toFixed(1)}" y="${(toPxY(y0) - 8).toFixed(1)}" font-size="10.5" font-weight="600" fill="${escapeAttr(color)}">${escapeXml(tan.label)}</text>`);
    }
  }

  parts.push(`<g clip-path="url(#${clipId})">${clipped.join("")}</g>`);

  // Highlighted Points (rendered outside clip so labels don't get cut off)
  for (const pt of spec.points || []) {
    const px = toPxX(pt.x);
    const py = toPxY(pt.y);
    const color = pt.color || "#dc2626";
    if (px < padL - 5 || px > W - padR + 5 || py < padT - 5 || py > H - padB + 5) continue;
    parts.push(
      `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="${pt.hollow ? "#ffffff" : escapeAttr(color)}" stroke="${escapeAttr(color)}" stroke-width="2" />`
    );
    if (pt.label) {
      parts.push(`<text x="${(px + 6).toFixed(1)}" y="${(py - 6).toFixed(1)}" font-size="11" font-weight="700" fill="${escapeAttr(color)}">${escapeXml(pt.label)}</text>`);
    }
  }

  // Legend pill top-right
  if (legendItems.length > 0) {
    legendItems.forEach((item, idx) => {
      const ly = padT + 14 + idx * 16;
      const lx = W - padR - 10;
      parts.push(`<rect x="${lx - 115}" y="${ly - 10}" width="118" height="15" rx="3" fill="#ffffff" fill-opacity="0.88" />`);
      parts.push(`<line x1="${lx - 110}" y1="${ly - 2.5}" x2="${lx - 92}" y2="${ly - 2.5}" stroke="${escapeAttr(item.color)}" stroke-width="2.2" />`);
      parts.push(`<text x="${lx - 88}" y="${ly + 1}" font-size="10.5" font-weight="600" fill="#0f172a">${escapeXml(item.label)}</text>`);
    });
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="w-full max-w-[600px] h-auto mx-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white shadow-sm">${parts.join("")}</svg>`;
}

function renderGeometrySvg(spec: GeometrySpec): string {
  const W = 560;
  const H = 340;
  const pad = 40;
  const padT = spec.title ? 46 : pad;

  const pointMap = new Map<string, { x: number; y: number; label?: string; offset?: [number, number]; hollow?: boolean; color?: string }>();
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
          color: v.color,
        });
      }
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
    for (const c of spec.circles || []) {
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
  const parts: string[] = [];
  parts.push(
    `<defs><marker id="${arrowId}" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="#2563eb" /></marker></defs>`
  );
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#ffffff" />`);

  if (spec.title) {
    parts.push(`<text x="${W / 2}" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${escapeXml(spec.title)}</text>`);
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
  for (const poly of Array.isArray(spec.polygons) ? spec.polygons : []) {
    if (!poly || !Array.isArray(poly.points)) continue;
    const coords = poly.points.map(resolvePt).filter(Boolean) as Array<{ x: number; y: number }>;
    if (coords.length < 3) continue;
    const ptsAttr = coords.map((p) => `${toPxX(p.x).toFixed(1)},${toPxY(p.y).toFixed(1)}`).join(" ");
    parts.push(
      `<polygon points="${ptsAttr}" fill="${escapeAttr(poly.fill || "#3b82f6")}" fill-opacity="${poly.fill === "none" ? "0" : "0.10"}" stroke="${escapeAttr(poly.stroke || "#1e293b")}" stroke-width="1.8" ${poly.dashed ? 'stroke-dasharray="5,4"' : ""} />`
    );
  }

  // Circles
  for (const c of spec.circles || []) {
    const cp = resolvePt(c.center);
    if (!cp || !Number.isFinite(c.radius)) continue;
    const cx = toPxX(cp.x);
    const cy = toPxY(cp.y);
    const rPx = c.radius * scale;
    parts.push(
      `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rPx.toFixed(1)}" fill="${escapeAttr(c.fill || "none")}" fill-opacity="${c.fill && c.fill !== "none" ? "0.1" : "0"}" stroke="${escapeAttr(c.stroke || "#2563eb")}" stroke-width="1.8" ${c.dashed ? 'stroke-dasharray="5,4"' : ""} />`
    );
    if (c.label) {
      parts.push(`<text x="${(cx + rPx * 0.72 + 4).toFixed(1)}" y="${(cy - rPx * 0.72 - 4).toFixed(1)}" font-size="11" font-weight="600" fill="${escapeAttr(c.stroke || "#2563eb")}">${escapeXml(c.label)}</text>`);
    }
  }

  // Extended lines
  for (const l of spec.lines || []) {
    const p1 = resolvePt(l.from);
    const p2 = resolvePt(l.to);
    if (!p1 || !p2) continue;
    const x1 = toPxX(p1.x), y1 = toPxY(p1.y), x2 = toPxX(p2.x), y2 = toPxY(p2.y);
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ext = 250;
    const ex1 = x1 - (dx / len) * ext, ey1 = y1 - (dy / len) * ext;
    const ex2 = x2 + (dx / len) * ext, ey2 = y2 + (dy / len) * ext;
    parts.push(
      `<line x1="${ex1.toFixed(1)}" y1="${ey1.toFixed(1)}" x2="${ex2.toFixed(1)}" y2="${ey2.toFixed(1)}" stroke="${escapeAttr(l.color || "#64748b")}" stroke-width="1.5" ${l.dashed ? 'stroke-dasharray="5,4"' : ""} />`
    );
    if (l.label) {
      parts.push(`<text x="${((x1 + x2) / 2 + 6).toFixed(1)}" y="${((y1 + y2) / 2 - 6).toFixed(1)}" font-size="11" font-weight="600" fill="${escapeAttr(l.color || "#334155")}">${escapeXml(l.label)}</text>`);
    }
  }

  // Right angle markers
  for (const ra of spec.rightAngles || []) {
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
    const r = ang.radius || 22;
    const sx = vx + r * Math.cos(ang1), sy = vy + r * Math.sin(ang1);
    const ex = vx + r * Math.cos(ang2), ey = vy + r * Math.sin(ang2);
    let diff = ang2 - ang1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const color = ang.color || "#d97706";
    parts.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${escapeAttr(color)}" stroke-width="1.8" />`);
    if (ang.label) {
      const midAng = ang1 + diff / 2;
      const lx = vx + (r + 13) * Math.cos(midAng);
      const ly = vy + (r + 13) * Math.sin(midAng);
      parts.push(`<text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${escapeAttr(color)}">${escapeXml(ang.label)}</text>`);
    }
  }

  // Segments
  for (const s of spec.segments || []) {
    const p1 = resolvePt(s.from);
    const p2 = resolvePt(s.to);
    if (!p1 || !p2) continue;
    const x1 = toPxX(p1.x), y1 = toPxY(p1.y), x2 = toPxX(p2.x), y2 = toPxY(p2.y);
    const color = s.color || "#1e293b";
    parts.push(
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="1.9" ${s.dashed ? 'stroke-dasharray="5,4"' : ""} />`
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
      parts.push(`<text x="${(mx + nx * 13).toFixed(1)}" y="${(my + ny * 13 + 3).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="${escapeAttr(color)}">${escapeXml(s.label)}</text>`);
    }
  }

  // Vectors
  for (const v of spec.vectors || []) {
    const p1 = resolvePt(v.from);
    const p2 = resolvePt(v.to);
    if (!p1 || !p2) continue;
    const x1 = toPxX(p1.x), y1 = toPxY(p1.y), x2 = toPxX(p2.x), y2 = toPxY(p2.y);
    const color = v.color || "#2563eb";
    parts.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${escapeAttr(color)}" stroke-width="2.1" marker-end="url(#${arrowId})" />`);
    if (v.label) {
      parts.push(`<text x="${((x1 + x2) / 2 + 8).toFixed(1)}" y="${((y1 + y2) / 2 - 8).toFixed(1)}" font-size="11" font-weight="700" fill="${escapeAttr(color)}">${escapeXml(v.label)}</text>`);
    }
  }

  // Points & Labels
  for (const pt of pointMap.values()) {
    const px = toPxX(pt.x);
    const py = toPxY(pt.y);
    const color = pt.color || "#0f172a";
    parts.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.5" fill="${pt.hollow ? "#ffffff" : escapeAttr(color)}" stroke="${escapeAttr(color)}" stroke-width="1.6" />`);
    if (pt.label) {
      const ox = pt.offset ? pt.offset[0] : 8;
      const oy = pt.offset ? pt.offset[1] : -8;
      parts.push(`<text x="${(px + ox).toFixed(1)}" y="${(py + oy).toFixed(1)}" font-size="12" font-weight="700" fill="#0f172a">${escapeXml(pt.label)}</text>`);
    }
  }

  for (const lbl of spec.labels || []) {
    parts.push(`<text x="${toPxX(lbl.x).toFixed(1)}" y="${toPxY(lbl.y).toFixed(1)}" font-size="11.5" font-weight="600" fill="${escapeAttr(lbl.color || "#334155")}">${escapeXml(lbl.text)}</text>`);
  }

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
    parts.push(`<text x="${W / 2}" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">${escapeXml(spec.title)}</text>`);
  }

  // Axis line + arrow
  parts.push(`<line x1="${padL - 12}" y1="${yAxis}" x2="${W - padR + 12}" y2="${yAxis}" stroke="#334155" stroke-width="1.6" />`);
  parts.push(`<polygon points="${W - padR + 16},${yAxis} ${W - padR + 8},${yAxis - 4} ${W - padR + 8},${yAxis + 4}" fill="#334155" />`);

  // Ticks
  const step = spec.step && spec.step > 0 ? spec.step : chooseNiceStep(span);
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) {
    const px = toPx(v);
    parts.push(`<line x1="${px.toFixed(1)}" y1="${yAxis - 5}" x2="${px.toFixed(1)}" y2="${yAxis + 5}" stroke="#475569" stroke-width="1.2" />`);
    parts.push(`<text x="${px.toFixed(1)}" y="${yAxis + 22}" text-anchor="middle" font-size="10.5" fill="#475569">${escapeXml(formatTickNumber(v))}</text>`);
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
      parts.push(`<text x="${((x1 + x2) / 2).toFixed(1)}" y="${yAxis - 15}" text-anchor="middle" font-size="11" font-weight="700" fill="${escapeAttr(color)}">${escapeXml(iv.label)}</text>`);
    }
  }

  // Points
  for (const pt of spec.points || []) {
    const px = toPx(pt.value);
    const color = pt.color || "#dc2626";
    parts.push(`<circle cx="${px.toFixed(1)}" cy="${yAxis}" r="4.5" fill="${pt.filled !== false ? escapeAttr(color) : "#ffffff"}" stroke="${escapeAttr(color)}" stroke-width="2" />`);
    if (pt.label) {
      parts.push(`<text x="${px.toFixed(1)}" y="${yAxis - 14}" text-anchor="middle" font-size="11" font-weight="700" fill="${escapeAttr(color)}">${escapeXml(pt.label)}</text>`);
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
    parts.push(`<text x="${W / 2}" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">${escapeXml(spec.title)}</text>`);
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
        parts.push(`<text x="${mx.toFixed(1)}" y="${my.toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="#2563eb">${escapeXml(child.prob)}</text>`);
      }
      parts.push(`<circle cx="${pos.x.toFixed(1)}" cy="${pos.y.toFixed(1)}" r="13" fill="#eff6ff" stroke="${escapeAttr(child.color || "#2563eb")}" stroke-width="1.6" />`);
      parts.push(`<text x="${pos.x.toFixed(1)}" y="${(pos.y + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${escapeXml(child.label)}</text>`);
    }
    return { x, y };
  };

  const rootPos = layout(root, 0);
  parts.push(`<circle cx="${rootPos.x.toFixed(1)}" cy="${rootPos.y.toFixed(1)}" r="12" fill="#f1f5f9" stroke="#334155" stroke-width="1.6" />`);
  if (root.label) {
    parts.push(`<text x="${rootPos.x.toFixed(1)}" y="${(rootPos.y + 4).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${escapeXml(root.label)}</text>`);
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
    parts.push(`<text x="${W / 2}" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">${escapeXml(spec.title)}</text>`);
  }

  // Horizontal grid lines
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal * i) / 4;
    const py = H - padB - (i / 4) * drawH;
    parts.push(`<line x1="${padL}" y1="${py.toFixed(1)}" x2="${W - padR}" y2="${py.toFixed(1)}" stroke="#e2e8f0" stroke-width="1" />`);
    parts.push(`<text x="${padL - 6}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="#475569">${escapeXml(formatTickNumber(val))}</text>`);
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
    parts.push(`<text x="${cx.toFixed(1)}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">${escapeXml(formatTickNumber(v))}</text>`);
    parts.push(`<text x="${cx.toFixed(1)}" y="${H - padB + 15}" text-anchor="middle" font-size="10" fill="#334155">${escapeXml(lbl)}</text>`);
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
    ? `<figcaption class="mt-2 text-xs text-center text-slate-600 dark:text-slate-400 italic">${escapeXml(spec.caption)}</figcaption>`
    : "";
  return `<figure class="my-4 flex flex-col items-center break-inside-avoid">${svg}${caption}</figure>`;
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
