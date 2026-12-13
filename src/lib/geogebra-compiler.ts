/**
 * Deterministic GeoGebra Classic Command Compiler & Geometry Solver.
 *
 * Parses standard GeoGebra construction commands (e.g. `A = (0, 0)`,
 * `H = Intersect(PerpendicularLine(A, Line(B, C)), Line(B, C))`,
 * `M = Point(Segment(A, B), 0.6)`, `Circle(A, B, C)`, `Polygon(A, B, C)`)
 * into exact 2D coordinates and geometric primitives so that SVG previews,
 * mathematical validation, and the live GeoGebra Applet execute the exact
 * same symbolic construction.
 */

export interface GeoGebraPoint {
  x: number;
  y: number;
  label?: string;
  color?: string;
}

export interface GeoGebraLine {
  kind: "line" | "segment" | "ray" | "vector";
  p1: { x: number; y: number };
  p2: { x: number; y: number };
  fromName?: string;
  toName?: string;
  label?: string;
  color?: string;
  dashed?: boolean;
}

export interface GeoGebraCircle {
  center: { x: number; y: number };
  centerName?: string;
  radius: number;
  stroke?: string;
  dashed?: boolean;
}

export interface GeoGebraPolygon {
  points: string[];
  stroke?: string;
  fill?: string;
}

export interface GeoGebraRightAngle {
  a: string;
  vertex: string;
  c: string;
}

export interface CompiledGeoGebraResult {
  points: Map<string, GeoGebraPoint>;
  segments: GeoGebraLine[];
  lines: GeoGebraLine[];
  vectors: GeoGebraLine[];
  circles: GeoGebraCircle[];
  polygons: GeoGebraPolygon[];
  rightAngles: GeoGebraRightAngle[];
  errors: string[];
}

type GeoObj =
  | { type: "point"; value: { x: number; y: number }; name?: string }
  | { type: "number"; value: number }
  | { type: "line"; kind: "line" | "segment" | "ray"; p1: { x: number; y: number }; p2: { x: number; y: number }; fromName?: string; toName?: string }
  | { type: "circle"; center: { x: number; y: number }; radius: number; centerName?: string }
  | { type: "vector"; p1: { x: number; y: number }; p2: { x: number; y: number }; fromName?: string; toName?: string }
  | { type: "void" };

/** Splits top-level comma-separated arguments respecting nested () and []. */
function splitTopLevelArgs(inner: string): string[] {
  const args: string[] = [];
  let depth = 0;
  let current = "";
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === "(" || ch === "[") depth++;
    else if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      args.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim()) args.push(current.trim());
  return args;
}

function lineIntersectPts(
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  q1: { x: number; y: number },
  q2: { x: number; y: number }
): { x: number; y: number } | null {
  const a1 = p2.y - p1.y;
  const b1 = p1.x - p2.x;
  const c1 = a1 * p1.x + b1 * p1.y;
  const a2 = q2.y - q1.y;
  const b2 = q1.x - q2.x;
  const c2 = a2 * q1.x + b2 * q1.y;
  const det = a1 * b2 - a2 * b1;
  if (Math.abs(det) < 1e-10) return null;
  return { x: (b2 * c1 - b1 * c2) / det, y: (a1 * c2 - a2 * c1) / det };
}

function lineCircleIntersections(
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  c: { x: number; y: number },
  r: number
): Array<{ x: number; y: number }> {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const fx = p1.x - c.x;
  const fy = p1.y - c.y;
  const a = dx * dx + dy * dy;
  if (a < 1e-12) return [];
  const b = 2 * (fx * dx + fy * dy);
  const cc = fx * fx + fy * fy - r * r;
  let disc = b * b - 4 * a * cc;
  if (disc < -1e-7) return [];
  disc = Math.max(0, disc);
  const s = Math.sqrt(disc);
  const t1 = (-b - s) / (2 * a);
  const t2 = (-b + s) / (2 * a);
  const pts = [{ x: p1.x + t1 * dx, y: p1.y + t1 * dy }];
  if (Math.abs(t2 - t1) > 1e-6) {
    pts.push({ x: p1.x + t2 * dx, y: p1.y + t2 * dy });
  }
  return pts;
}

function circleCircleIntersections(
  c1: { x: number; y: number },
  r1: number,
  c2: { x: number; y: number },
  r2: number
): Array<{ x: number; y: number }> {
  const dx = c2.x - c1.x;
  const dy = c2.y - c1.y;
  const d = Math.hypot(dx, dy);
  if (d < 1e-9 || d > r1 + r2 + 1e-7 || d < Math.abs(r1 - r2) - 1e-7) return [];
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h2 = Math.max(0, r1 * r1 - a * a);
  const h = Math.sqrt(h2);
  const xm = c1.x + (a * dx) / d;
  const ym = c1.y + (a * dy) / d;
  if (h < 1e-7) return [{ x: xm, y: ym }];
  return [
    { x: xm + (h * dy) / d, y: ym - (h * dx) / d },
    { x: xm - (h * dy) / d, y: ym + (h * dx) / d },
  ];
}

function parseNum(expr: string, env: Map<string, GeoObj>): number | null {
  const cleaned = expr.trim().replace(/°/g, "");
  if (/^[+-]?\d+(?:\.\d+)?$/.test(cleaned)) return Number(cleaned);
  // Check symbol reference
  if (env.has(cleaned)) {
    const o = env.get(cleaned)!;
    if (o.type === "number") return o.value;
  }
  // Safe simple math expressions (pi, sqrt, cos, sin, +, -, *, /)
  const replaced = cleaned
    .replace(/\bpi\b/gi, String(Math.PI))
    .replace(/\bsqrt\(/gi, "Math.sqrt(")
    .replace(/\bcos\(/gi, "Math.cos(")
    .replace(/\bsin\(/gi, "Math.sin(")
    .replace(/\btan\(/gi, "Math.tan(")
    .replace(/\babs\(/gi, "Math.abs(");
  if (/^[0-9+\-*/().\sMathsqrtcosinab]+$/.test(replaced)) {
    try {
      const v = Function(`"use strict"; return (${replaced});`)();
      if (typeof v === "number" && Number.isFinite(v)) return v;
    } catch {
      return null;
    }
  }
  return null;
}

export function compileGeoGebraCommands(
  commands: string[],
  seedPoints?: Map<string, { x: number; y: number; label?: string; color?: string }>
): CompiledGeoGebraResult {
  const env = new Map<string, GeoObj>();
  const points = new Map<string, GeoGebraPoint>();
  const segments: GeoGebraLine[] = [];
  const lines: GeoGebraLine[] = [];
  const vectors: GeoGebraLine[] = [];
  const circles: GeoGebraCircle[] = [];
  const polygons: GeoGebraPolygon[] = [];
  const rightAngles: GeoGebraRightAngle[] = [];
  const errors: string[] = [];

  if (seedPoints) {
    for (const [k, v] of seedPoints.entries()) {
      points.set(k, { ...v });
      env.set(k, { type: "point", value: { x: v.x, y: v.y }, name: k });
    }
  }

  let autoIdx = 1;

  const evalExpr = (raw: string, assignedName?: string): GeoObj | null => {
    const expr = raw.trim();
    if (!expr) return null;

    // 1. Direct variable lookup
    if (/^[a-zA-Z_][a-zA-Z0-9_']*$/.test(expr) && env.has(expr)) {
      return env.get(expr)!;
    }

    // 2. Coordinate pair: (xExpr, yExpr)
    if (expr.startsWith("(") && expr.endsWith(")")) {
      const inner = expr.slice(1, -1);
      const args = splitTopLevelArgs(inner);
      if (args.length === 2) {
        const x = parseNum(args[0], env);
        const y = parseNum(args[1], env);
        if (x !== null && y !== null) {
          return { type: "point", value: { x, y }, name: assignedName };
        }
      }
    }

    // 3. Affine point expression: e.g. "A + 0.6*(B - A)" or "(B + C)/2"
    if (
      !expr.includes("(") ||
      /^[a-zA-Z0-9_'.+\-*/()\s]+$/.test(expr)
    ) {
      // Check if it starts with a GeoGebra function call Name(...)
      const fnCheck = expr.match(/^([A-Za-z]+)\(([\s\S]*)\)$/);
      if (!fnCheck) {
        // Try evaluating point arithmetic if expression contains known point identifiers
        let xExpr = expr;
        let yExpr = expr;
        let hasPointRef = false;
        for (const [k, v] of points.entries()) {
          const re = new RegExp(`(?<![a-zA-Z0-9_])${k.replace(/'/g, "\\'")}(?![a-zA-Z0-9_'])`, "g");
          if (re.test(xExpr)) {
            hasPointRef = true;
            xExpr = xExpr.replace(re, `(${v.x})`);
            yExpr = yExpr.replace(re, `(${v.y})`);
          }
        }
        if (hasPointRef) {
          const xv = parseNum(xExpr, env);
          const yv = parseNum(yExpr, env);
          if (xv !== null && yv !== null) {
            return { type: "point", value: { x: xv, y: yv }, name: assignedName };
          }
        }
        const n = parseNum(expr, env);
        if (n !== null) return { type: "number", value: n };
      }
    }

    // 4. GeoGebra Function Call: Func(arg1, arg2, ...)
    const match = expr.match(/^([A-Za-zÀ-ÿ]+)\(([\s\S]*)\)$/);
    if (!match) return null;
    const fn = match[1].toLowerCase();
    const rawArgs = splitTopLevelArgs(match[2]);
    const evalArgs = rawArgs.map((a) => evalExpr(a));

    const asPoint = (idx: number): { x: number; y: number; name?: string } | null => {
      const o = evalArgs[idx];
      if (!o || o.type !== "point") return null;
      return { ...o.value, name: o.name || rawArgs[idx]?.trim() };
    };

    const ensurePointNamed = (p: { x: number; y: number }, preferred?: string): string => {
      const nm = preferred || `P_${autoIdx++}`;
      if (!points.has(nm)) {
        points.set(nm, { x: p.x, y: p.y, label: nm });
        env.set(nm, { type: "point", value: p, name: nm });
      }
      return nm;
    };

    switch (fn) {
      case "midpoint":
      case "milieu": {
        if (evalArgs.length === 1 && evalArgs[0]?.type === "line") {
          const l = evalArgs[0];
          return {
            type: "point",
            value: { x: (l.p1.x + l.p2.x) / 2, y: (l.p1.y + l.p2.y) / 2 },
            name: assignedName,
          };
        }
        const a = asPoint(0);
        const b = asPoint(1);
        if (a && b) {
          return {
            type: "point",
            value: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
            name: assignedName,
          };
        }
        return null;
      }

      case "segment": {
        const a = asPoint(0);
        const b = asPoint(1);
        if (a && b) {
          const seg: GeoGebraLine = {
            kind: "segment",
            p1: { x: a.x, y: a.y },
            p2: { x: b.x, y: b.y },
            fromName: a.name,
            toName: b.name,
          };
          segments.push(seg);
          return { type: "line", kind: "segment", p1: seg.p1, p2: seg.p2, fromName: a.name, toName: b.name };
        }
        return null;
      }

      case "line":
      case "droite":
      case "ray":
      case "demidroite": {
        const a = asPoint(0);
        const b = asPoint(1);
        const kind = fn === "ray" || fn === "demidroite" ? "ray" : "line";
        if (a && b) {
          const ln: GeoGebraLine = {
            kind,
            p1: { x: a.x, y: a.y },
            p2: { x: b.x, y: b.y },
            fromName: a.name,
            toName: b.name,
          };
          if (!assignedName) lines.push(ln);
          return { type: "line", kind, p1: ln.p1, p2: ln.p2, fromName: a.name, toName: b.name };
        }
        return null;
      }

      case "vector":
      case "vecteur": {
        const a = asPoint(0);
        const b = asPoint(1);
        if (a && b) {
          const vec: GeoGebraLine = {
            kind: "vector",
            p1: { x: a.x, y: a.y },
            p2: { x: b.x, y: b.y },
            fromName: a.name,
            toName: b.name,
          };
          if (!assignedName) vectors.push(vec);
          return { type: "vector", p1: vec.p1, p2: vec.p2, fromName: a.name, toName: b.name };
        }
        return null;
      }

      case "perpendicularline":
      case "perpendiculaire": {
        const p = asPoint(0);
        const lObj = evalArgs[1];
        if (p && lObj?.type === "line") {
          const dx = lObj.p2.x - lObj.p1.x;
          const dy = lObj.p2.y - lObj.p1.y;
          return {
            type: "line",
            kind: "line",
            p1: { x: p.x, y: p.y },
            p2: { x: p.x - dy, y: p.y + dx },
            fromName: p.name,
          };
        }
        return null;
      }

      case "parallelline":
      case "parallele": {
        const p = asPoint(0);
        const lObj = evalArgs[1];
        if (p && lObj?.type === "line") {
          const dx = lObj.p2.x - lObj.p1.x;
          const dy = lObj.p2.y - lObj.p1.y;
          return {
            type: "line",
            kind: "line",
            p1: { x: p.x, y: p.y },
            p2: { x: p.x + dx, y: p.y + dy },
            fromName: p.name,
          };
        }
        return null;
      }

      case "perpendicularbisector":
      case "mediatrice": {
        let a: { x: number; y: number } | null = null;
        let b: { x: number; y: number } | null = null;
        if (evalArgs.length === 1 && evalArgs[0]?.type === "line") {
          a = evalArgs[0].p1;
          b = evalArgs[0].p2;
        } else {
          a = asPoint(0);
          b = asPoint(1);
        }
        if (a && b) {
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const ln: GeoGebraLine = {
            kind: "line",
            p1: { x: mx, y: my },
            p2: { x: mx - dy, y: my + dx },
            dashed: true,
          };
          if (!assignedName) lines.push(ln);
          return { type: "line", kind: "line", p1: ln.p1, p2: ln.p2 };
        }
        return null;
      }

      case "anglebisector":
      case "bissectrice": {
        const a = asPoint(0);
        const v = asPoint(1);
        const c = asPoint(2);
        if (a && v && c) {
          const uLen = Math.hypot(a.x - v.x, a.y - v.y) || 1;
          const wLen = Math.hypot(c.x - v.x, c.y - v.y) || 1;
          const bx = (a.x - v.x) / uLen + (c.x - v.x) / wLen;
          const by = (a.y - v.y) / uLen + (c.y - v.y) / wLen;
          return {
            type: "line",
            kind: "line",
            p1: { x: v.x, y: v.y },
            p2: { x: v.x + bx, y: v.y + by },
            fromName: v.name,
          };
        }
        return null;
      }

      case "intersect":
      case "intersection": {
        const o1 = evalArgs[0];
        const o2 = evalArgs[1];
        const idxArg = evalArgs[2]?.type === "number" ? Math.max(1, Math.round(evalArgs[2].value)) : 1;
        if (o1?.type === "line" && o2?.type === "line") {
          const hit = lineIntersectPts(o1.p1, o1.p2, o2.p1, o2.p2);
          if (hit) return { type: "point", value: hit, name: assignedName };
        } else if (o1?.type === "line" && o2?.type === "circle") {
          const hits = lineCircleIntersections(o1.p1, o1.p2, o2.center, o2.radius);
          if (hits.length > 0) {
            return { type: "point", value: hits[(idxArg - 1) % hits.length], name: assignedName };
          }
        } else if (o1?.type === "circle" && o2?.type === "line") {
          const hits = lineCircleIntersections(o2.p1, o2.p2, o1.center, o1.radius);
          if (hits.length > 0) {
            return { type: "point", value: hits[(idxArg - 1) % hits.length], name: assignedName };
          }
        } else if (o1?.type === "circle" && o2?.type === "circle") {
          const hits = circleCircleIntersections(o1.center, o1.radius, o2.center, o2.radius);
          if (hits.length > 0) {
            return { type: "point", value: hits[(idxArg - 1) % hits.length], name: assignedName };
          }
        }
        return null;
      }

      case "circle":
      case "cercle": {
        if (evalArgs.length === 2) {
          const c = asPoint(0);
          if (c && evalArgs[1]?.type === "number") {
            const circ: GeoGebraCircle = { center: c, centerName: c.name, radius: evalArgs[1].value };
            circles.push(circ);
            return { type: "circle", center: c, radius: evalArgs[1].value, centerName: c.name };
          }
          const p = asPoint(1);
          if (c && p) {
            const r = Math.hypot(p.x - c.x, p.y - c.y);
            const circ: GeoGebraCircle = { center: c, centerName: c.name, radius: r };
            circles.push(circ);
            return { type: "circle", center: c, radius: r, centerName: c.name };
          }
        } else if (evalArgs.length === 3) {
          const a = asPoint(0);
          const b = asPoint(1);
          const c = asPoint(2);
          if (a && b && c) {
            const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
            if (Math.abs(d) > 1e-9) {
              const a2 = a.x * a.x + a.y * a.y;
              const b2 = b.x * b.x + b.y * b.y;
              const c2 = c.x * c.x + c.y * c.y;
              const ux = (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d;
              const uy = (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d;
              const r = Math.hypot(a.x - ux, a.y - uy);
              const circ: GeoGebraCircle = { center: { x: ux, y: uy }, radius: r };
              circles.push(circ);
              return { type: "circle", center: circ.center, radius: r };
            }
          }
        }
        return null;
      }

      case "polygon":
      case "polygone": {
        const names: string[] = [];
        for (let i = 0; i < evalArgs.length; i++) {
          const pt = asPoint(i);
          if (pt) {
            names.push(ensurePointNamed({ x: pt.x, y: pt.y }, pt.name));
          }
        }
        if (names.length >= 3) {
          polygons.push({ points: names });
          return { type: "void" };
        }
        return null;
      }

      case "point": {
        const obj = evalArgs[0];
        const param = evalArgs[1]?.type === "number" ? evalArgs[1].value : 0.5;
        if (obj?.type === "line") {
          return {
            type: "point",
            value: {
              x: obj.p1.x + param * (obj.p2.x - obj.p1.x),
              y: obj.p1.y + param * (obj.p2.y - obj.p1.y),
            },
            name: assignedName,
          };
        }
        if (obj?.type === "circle") {
          const rad = param * 2 * Math.PI;
          return {
            type: "point",
            value: {
              x: obj.center.x + obj.radius * Math.cos(rad),
              y: obj.center.y + obj.radius * Math.sin(rad),
            },
            name: assignedName,
          };
        }
        return null;
      }

      case "rotate":
      case "rotation": {
        const p = asPoint(0);
        const angDeg = evalArgs[1]?.type === "number" ? evalArgs[1].value : 0;
        const c = asPoint(2) || { x: 0, y: 0 };
        if (p) {
          const rad = (angDeg * Math.PI) / 180;
          const dx = p.x - c.x;
          const dy = p.y - c.y;
          return {
            type: "point",
            value: {
              x: c.x + dx * Math.cos(rad) - dy * Math.sin(rad),
              y: c.y + dx * Math.sin(rad) + dy * Math.cos(rad),
            },
            name: assignedName,
          };
        }
        return null;
      }

      case "dilate":
      case "homothety":
      case "homothetie": {
        const p = asPoint(0);
        const k = evalArgs[1]?.type === "number" ? evalArgs[1].value : 1;
        const c = asPoint(2) || { x: 0, y: 0 };
        if (p) {
          return {
            type: "point",
            value: {
              x: c.x + k * (p.x - c.x),
              y: c.y + k * (p.y - c.y),
            },
            name: assignedName,
          };
        }
        return null;
      }

      case "reflect":
      case "symetrie": {
        const p = asPoint(0);
        const o = evalArgs[1];
        if (p && o?.type === "point") {
          return {
            type: "point",
            value: { x: 2 * o.value.x - p.x, y: 2 * o.value.y - p.y },
            name: assignedName,
          };
        }
        if (p && o?.type === "line") {
          const dx = o.p2.x - o.p1.x;
          const dy = o.p2.y - o.p1.y;
          const l2 = dx * dx + dy * dy;
          if (l2 > 1e-10) {
            const t = ((p.x - o.p1.x) * dx + (p.y - o.p1.y) * dy) / l2;
            const hx = o.p1.x + t * dx;
            const hy = o.p1.y + t * dy;
            return {
              type: "point",
              value: { x: 2 * hx - p.x, y: 2 * hy - p.y },
              name: assignedName,
            };
          }
        }
        return null;
      }

      case "angle": {
        const a = asPoint(0);
        const v = asPoint(1);
        const c = asPoint(2);
        if (a && v && c && a.name && v.name && c.name) {
          const ux = a.x - v.x;
          const uy = a.y - v.y;
          const wx = c.x - v.x;
          const wy = c.y - v.y;
          const nu = Math.hypot(ux, uy);
          const nw = Math.hypot(wx, wy);
          if (nu > 0 && nw > 0) {
            const cos = Math.abs((ux * wx + uy * wy) / (nu * nw));
            if (cos < 0.02) {
              rightAngles.push({ a: a.name, vertex: v.name, c: c.name });
            }
          }
          return { type: "void" };
        }
        return null;
      }

      case "showaxes":
      case "showgrid":
      case "setcolor":
      case "setfilling":
      case "setpointsize":
      case "setlinethickness":
      case "setlinestyle":
      case "setlabelmode":
      case "showlabel":
      case "setcaption":
        return { type: "void" };

      default:
        return null;
    }
  };

  for (const rawCmd of commands) {
    const cmd = rawCmd.trim();
    if (!cmd || cmd.startsWith("#") || cmd.startsWith("//")) continue;
    // Skip function plot statements like f_1(x) = ...
    if (/^[a-zA-Z0-9_]+\(\s*x\s*\)\s*=/.test(cmd)) continue;

    // Assignment form: Name = Expr
    const assignMatch = cmd.match(/^([a-zA-ZÀ-ÿ_][a-zA-Z0-9_']*)\s*=\s*([\s\S]+)$/);
    if (assignMatch) {
      const name = assignMatch[1].trim();
      const rhs = assignMatch[2].trim();
      const res = evalExpr(rhs, name);
      if (!res) {
        errors.push(`Impossible d'évaluer la commande GeoGebra: "${cmd}"`);
        continue;
      }
      env.set(name, res);
      if (res.type === "point") {
        points.set(name, { x: res.value.x, y: res.value.y, label: name });
      }
    } else {
      const res = evalExpr(cmd);
      if (!res && !/^(Polygon|Segment|Line|Ray|Vector|Circle|Angle|PerpendicularBisector)\s*\(/i.test(cmd)) {
        errors.push(`Commande GeoGebra non reconnue: "${cmd}"`);
      }
    }
  }

  return {
    points,
    segments,
    lines,
    vectors,
    circles,
    polygons,
    rightAngles,
    errors,
  };
}
