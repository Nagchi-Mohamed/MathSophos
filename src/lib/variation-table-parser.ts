export type VariationArrowKind = "up" | "down" | "flat" | "none";
export type VariationMarkerKind = "zero" | "discontinuity" | "none";
export type VariationVertPos = "top" | "mid" | "bot";

export interface VariationNode {
  xLatex: string;
  /** Marker in sign rows (f'(x)), independent of continuity of f(x). */
  marker?: VariationMarkerKind;
  leftVal?: string;
  rightVal?: string;
  leftPos?: VariationVertPos;
  rightPos?: VariationVertPos;
  isLocalMax?: boolean;
  isLocalMin?: boolean;
  /** True ONLY when the f(x) row itself has a double-bar discontinuity / vertical asymptote. */
  isDiscontinuity?: boolean;
}

export interface VariationInterval {
  sign?: string; // "+", "-", "0", or raw LaTeX
  arrow: VariationArrowKind;
}

export interface VariationSignRow {
  labelLatex: string;
  /** Length = nodes.length (e.g. "0", "||", "|", or "") */
  nodeMarkers: string[];
  /** Length = nodes.length - 1 (e.g. "+", "-", "0", or position text) */
  intervalSigns: string[];
}

export interface VariationTableData {
  xLabelLatex: string;
  nodes: VariationNode[];
  intervals: VariationInterval[];
  signRows: VariationSignRow[];
  variationLabelLatex?: string;
  hasVariationRow: boolean;
  ariaSummary: string;
}

const ARROW_UP_RE = /\\nearrow|↗|\\uparrow/i;
const ARROW_DOWN_RE = /\\searrow|↘|\\downarrow/i;
const ARROW_FLAT_RE = /\\rightarrow|\\longrightarrow|→/i;
const ARROW_SPLIT_RE = /(\\nearrow|\\searrow|\\uparrow|\\downarrow|\\rightarrow|\\longrightarrow|↗|↘|→)/i;
const HAS_SIGN_TOKEN_RE = /^(?:[+\-0]|\\(?:Vert|parallel)|\|\|?|\||\\text\{\s*[-+0]\s*\}|\\;|\s|\\Big|\\big|\\left|\\right|\\!|\\,)*$/;
const INFINITY_RE = /\\infty|∞/;

function cleanCell(raw: string): string {
  return String(raw || "")
    .replace(/\\(?:displaystyle|textstyle|scriptstyle)\b/g, "")
    .replace(/\\(?:quad|qquad)\b|\\[;,:!]/g, " ")
    .replace(/\\text\{\s*\}/g, "")
    .replace(/^\$+|\$+$/g, "")
    .trim();
}

function isArrowToken(s: string): VariationArrowKind {
  if (ARROW_UP_RE.test(s)) return "up";
  if (ARROW_DOWN_RE.test(s)) return "down";
  if (ARROW_FLAT_RE.test(s) && !/\\to\b/.test(s)) return "flat";
  return "none";
}

function isDiscontinuityOnly(s: string): boolean {
  const c = cleanCell(s).replace(/\s+/g, "");
  return (
    c === "\\Vert" ||
    c === "\\parallel" ||
    c === "||" ||
    c === "\\big|" ||
    c === "\\Big|" ||
    c === "\\|" ||
    c === "\\Bigg\\|" ||
    c === "\\big\\|\\big\\|" ||
    c === "\\Big\\|\\Big\\|"
  );
}

function isSingleBarOnly(s: string): boolean {
  const c = cleanCell(s).replace(/\s+/g, "");
  return c === "|" || c === "\\mid" || c === "\\vert";
}

function hasDiscontinuity(s: string): boolean {
  const c = cleanCell(s);
  return /\\Vert|\\parallel|\|\||\\\|/.test(c);
}

function splitDiscontinuityValue(s: string): { left?: string; right?: string; isDisc: boolean } {
  const raw = String(s || "").trim();
  if (!raw) return { isDisc: false };
  if (isDiscontinuityOnly(raw)) return { isDisc: true };
  if (!hasDiscontinuity(raw)) return { left: cleanCell(raw), isDisc: false };

  const parts = raw
    .split(/\s*(?:\\;\s*|\\,\s*|\\quad\s*)?(?:\\Vert|\\parallel|\\\|+|\|\|)(?:\s*\\;|\s*\\,|\s*\\quad)?\s*/)
    .map((p) => cleanCell(p))
    .map((p) => p.replace(/^[\s\\;,]+|[\s\\;,]+$/g, "").trim());

  const left = parts[0] || undefined;
  const right = parts[1] || undefined;
  return { left, right, isDisc: true };
}

function normalizeSign(raw: string): string {
  const c = cleanCell(raw).replace(/\s+/g, "");
  if (c === "+" || c === "\\text{+}") return "+";
  if (c === "-" || c === "−" || c === "\\text{-}") return "-";
  if (c === "0" || c === "\\text{0}") return "0";
  if (isDiscontinuityOnly(raw)) return "||";
  if (isSingleBarOnly(raw)) return "|";
  return cleanCell(raw);
}

function isPureSignPM(raw: string): boolean {
  const n = normalizeSign(raw);
  return n === "+" || n === "-";
}

function rowHasPM(cells: string[]): boolean {
  return cells.some((c) => isPureSignPM(c));
}

function rowHasArrow(cells: string[]): boolean {
  return cells.some((c) => isArrowToken(c) !== "none");
}

function rowHasValueLike(cells: string[]): boolean {
  return cells.some((c) => {
    const t = cleanCell(c);
    if (!t) return false;
    if (isDiscontinuityOnly(t) || isSingleBarOnly(t)) return false;
    if (isArrowToken(t) !== "none") return false;
    return !/^[+\-]$/.test(t);
  });
}

/**
 * Splits a LaTeX `\begin{array}` row on `&` (ignoring `\&`).
 */
function splitRowCells(row: string): string[] {
  const cells: string[] = [];
  let cur = "";
  let depth = 0;
  for (let i = 0; i < row.length; i++) {
    const ch = row[i];
    if (ch === "\\" && i + 1 < row.length && (row[i + 1] === "&" || row[i + 1] === "{" || row[i + 1] === "}")) {
      cur += ch + row[i + 1];
      i++;
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}") depth = Math.max(0, depth - 1);
    else if (ch === "&" && depth === 0) {
      cells.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

/**
 * Splits `\begin{array}` body into rows separated by `\\` (ignoring `\\` inside nested braces).
 */
function splitArrayRows(body: string): string[][] {
  const stripped = body
    .replace(/\\hline/g, "")
    .replace(/\\cline\{[^}]*\}/g, "")
    .replace(/\\toprule|\\midrule|\\bottomrule/g, "")
    .replace(/\\(?:noalign|vspace)\{[^}]*\}/g, "")
    .trim();

  const rawRows: string[] = [];
  let cur = "";
  let depth = 0;
  for (let i = 0; i < stripped.length; i++) {
    const ch = stripped[i];
    if (ch === "{") depth++;
    else if (ch === "}") depth = Math.max(0, depth - 1);
    if (depth === 0 && ch === "\\" && stripped[i + 1] === "\\") {
      i += 1;
      const rest = stripped.slice(i + 1);
      const opt = rest.match(/^\s*\[[^\]]*\]/);
      if (opt) i += opt[0].length;
      if (cur.trim()) rawRows.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) rawRows.push(cur.trim());

  return rawRows
    .map(splitRowCells)
    .filter((cells) => cells.some((c) => c.trim() !== ""));
}

function buildAriaSummary(data: Omit<VariationTableData, "ariaSummary">): string {
  const label = (data.variationLabelLatex || "f(x)").replace(/\\(?:text|mathrm)\{([^}]*)\}/g, "$1");
  const pts = data.nodes.map((n) => n.xLatex).join(", ");
  if (!data.hasVariationRow) {
    return `Tableau de signes de ${label} sur les bornes ${pts}.`;
  }
  const segs: string[] = [];
  for (let i = 0; i < data.intervals.length; i++) {
    const a = data.nodes[i]?.xLatex || "";
    const b = data.nodes[i + 1]?.xLatex || "";
    const arrow = data.intervals[i].arrow;
    if (arrow === "up") segs.push(`croissante sur ]${a}; ${b}[`);
    else if (arrow === "down") segs.push(`décroissante sur ]${a}; ${b}[`);
    else if (arrow === "flat") segs.push(`constante sur ]${a}; ${b}[`);
  }
  return `Tableau de variations de ${label} (${pts}) : ${segs.join(", ")}.`;
}

function assignVerticalPositions(nodes: VariationNode[], intervals: VariationInterval[]) {
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    const inArrow = i > 0 ? intervals[i - 1]?.arrow : "none";
    const outArrow = i < intervals.length ? intervals[i]?.arrow : "none";

    // incoming arrow ends at left side
    if (inArrow === "up") node.leftPos = "top";
    else if (inArrow === "down") node.leftPos = "bot";
    else if (inArrow === "flat") node.leftPos = "mid";

    // outgoing arrow starts at right side
    if (outArrow === "up") node.rightPos = "bot";
    else if (outArrow === "down") node.rightPos = "top";
    else if (outArrow === "flat") node.rightPos = "mid";

    if (!node.isDiscontinuity) {
      if (inArrow === "up" && outArrow === "down") {
        node.isLocalMax = true;
        node.leftPos = "top";
        node.rightPos = "top";
      } else if (inArrow === "down" && outArrow === "up") {
        node.isLocalMin = true;
        node.leftPos = "bot";
        node.rightPos = "bot";
      } else if (inArrow === "up" && outArrow === "flat") {
        node.leftPos = "top";
        node.rightPos = "top";
      } else if (inArrow === "flat" && outArrow === "down") {
        node.leftPos = "top";
        node.rightPos = "top";
      } else if (inArrow === "down" && outArrow === "flat") {
        node.leftPos = "bot";
        node.rightPos = "bot";
      } else if (inArrow === "flat" && outArrow === "up") {
        node.leftPos = "bot";
        node.rightPos = "bot";
      } else if (inArrow === "none" && outArrow !== "none") {
        node.leftPos = node.rightPos;
      } else if (outArrow === "none" && inArrow !== "none") {
        node.rightPos = node.leftPos;
      } else if (inArrow === outArrow && inArrow !== "none") {
        node.leftPos = "mid";
        node.rightPos = "mid";
      } else {
        node.leftPos = node.leftPos || "mid";
        node.rightPos = node.rightPos || "mid";
      }
    } else {
      if (!node.leftPos) node.leftPos = node.rightPos || "mid";
      if (!node.rightPos) node.rightPos = node.leftPos || "mid";
    }
  }

  // Refine flat plateau height so both ends match when one side touches a peak/valley
  for (let i = 0; i < intervals.length; i++) {
    if (intervals[i].arrow === "flat") {
      const a = nodes[i];
      const b = nodes[i + 1];
      if (!a.isDiscontinuity && !b.isDiscontinuity) {
        if (a.rightPos === "top" || b.leftPos === "top") {
          a.rightPos = "top";
          b.leftPos = "top";
          a.leftPos = "top";
          b.rightPos = "top";
        } else if (a.rightPos === "bot" || b.leftPos === "bot") {
          a.rightPos = "bot";
          b.leftPos = "bot";
          a.leftPos = "bot";
          b.rightPos = "bot";
        }
      }
    }
  }
}

/**
 * Extracts alternating value / arrow tokens from a cell that may pack both (e.g. `2 \searrow`, `\nearrow +\infty`).
 */
function tokenizeVarCell(raw: string): Array<{ type: "arrow"; arrow: VariationArrowKind } | { type: "disc" } | { type: "val"; val: string }> {
  const cleaned = cleanCell(raw);
  if (!cleaned) return [];
  const parts = cleaned.split(ARROW_SPLIT_RE).map((p) => p.trim()).filter(Boolean);
  const out: Array<{ type: "arrow"; arrow: VariationArrowKind } | { type: "disc" } | { type: "val"; val: string }> = [];
  for (const p of parts) {
    const a = isArrowToken(p);
    if (a !== "none") {
      out.push({ type: "arrow", arrow: a });
    } else if (isDiscontinuityOnly(p)) {
      out.push({ type: "disc" });
    } else if (hasDiscontinuity(p)) {
      const sp = splitDiscontinuityValue(p);
      if (sp.left) out.push({ type: "val", val: sp.left });
      out.push({ type: "disc" });
      if (sp.right) out.push({ type: "val", val: sp.right });
    } else {
      out.push({ type: "val", val: p });
    }
  }
  return out;
}

/**
 * Parses a standard French KaTeX `\begin{array}...\end{array}` variation table or sign table
 * into a structured, strongly-typed `VariationTableData` object.
 * Returns `null` for matrices, probability distributions, statistical tables, etc.
 */
export function parseLatexVariationTable(rawLatex: string): VariationTableData | null {
  if (!rawLatex || typeof rawLatex !== "string") return null;
  const match = rawLatex.match(/\\begin\{array\}(?:\s*\[[^\]]*\])?\s*\{[^}]*\}([\s\S]*?)\\end\{array\}/i);
  if (!match) return null;

  const rows = splitArrayRows(match[1]);
  if (rows.length < 2) return null;

  // Reject statistical / probability / formula-summary tables
  const firstLabelRaw = cleanCell(rows[0][0] || "");
  const firstLabelPlain = firstLabelRaw.replace(/\\(?:text|mathrm)\{([^}]*)\}/g, "$1").trim();
  if (!/^(?:[xtnuq]|\\theta|\\alpha)$/i.test(firstLabelPlain)) {
    return null;
  }

  // Must contain either variation arrows OR a sign row (+/- with 0 or ||)
  const fullBody = match[1];
  const hasArrows = ARROW_UP_RE.test(fullBody) || ARROW_DOWN_RE.test(fullBody) || ARROW_FLAT_RE.test(fullBody);
  const hasExplicitSignRow = rows.slice(1).some((r) => {
    const tokens = r.slice(1).map((c) => cleanCell(c)).filter(Boolean);
    if (tokens.length === 0) return false;
    const allSignLike = tokens.every((t) => HAS_SIGN_TOKEN_RE.test(t) || isDiscontinuityOnly(t) || isSingleBarOnly(t));
    const hasPM = tokens.some((t) => isPureSignPM(t));
    return allSignLike && hasPM;
  });
  if (!hasArrows && !hasExplicitSignRow) return null;

  const headerCells = rows[0].slice(1);
  if (headerCells.length < 2) return null;

  const nonEmptyHeaderIdxs = headerCells
    .map((c, idx) => ({ c: cleanCell(c), idx }))
    .filter((item) => item.c !== "");
  if (nonEmptyHeaderIdxs.length < 2) return null;

  const nodeCols = nonEmptyHeaderIdxs.map((item) => item.idx);
  const gaps: number[] = [];
  for (let i = 1; i < nodeCols.length; i++) gaps.push(nodeCols[i] - nodeCols[i - 1]);
  const interleavedGapCount = gaps.filter((g) => g >= 2).length;
  const isInterleaved = gaps.length > 0 && interleavedGapCount === gaps.length;
  const isMostlyInterleaved = gaps.length > 0 && interleavedGapCount >= Math.ceil(gaps.length / 2);

  const nodes: VariationNode[] = nonEmptyHeaderIdxs.map((item) => ({
    xLatex: item.c,
    marker: "none",
    isDiscontinuity: false,
  }));
  const N = nodes.length;
  const intervals: VariationInterval[] = Array.from({ length: N - 1 }, () => ({
    sign: "",
    arrow: "none" as VariationArrowKind,
  }));

  const bodyRows = rows.slice(1);
  const firstArrowRowIdx = bodyRows.findIndex((r) => rowHasArrow(r.slice(1)));

  // Find true start of the variation block (supports 1-row AND 3-sub-row where label `f(x)` sits on top sub-row!)
  let varStartIdx = firstArrowRowIdx;
  if (firstArrowRowIdx >= 0) {
    while (varStartIdx > 0) {
      const prev = bodyRows[varStartIdx - 1];
      const prevLabel = cleanCell(prev[0] || "");
      const prevCells = prev.slice(1);
      // Never swallow a derivative / sign row (contains + or - tokens)
      if (rowHasPM(prevCells)) break;
      const isUnlabeledTopRow = prevLabel === "";
      const isFunctionLabelWithoutSigns =
        prevLabel !== "" &&
        !/'/.test(prevLabel) &&
        !rowHasPM(prevCells) &&
        rowHasValueLike(prevCells) &&
        varStartIdx === firstArrowRowIdx;
      if (isUnlabeledTopRow || isFunctionLabelWithoutSigns) {
        varStartIdx -= 1;
        // Stop after consuming one labeled top sub-row
        if (isFunctionLabelWithoutSigns) break;
      } else {
        break;
      }
    }
  }

  // Parse sign rows (everything before varStartIdx, or all body rows for pure tableau de signes)
  const signRows: VariationSignRow[] = [];
  const signRowSlice = firstArrowRowIdx >= 0 ? bodyRows.slice(0, varStartIdx) : bodyRows;

  for (const r of signRowSlice) {
    const label = cleanCell(r[0] || "");
    const cells = r.slice(1);

    const nonEmptyTokens = cells.map(cleanCell).filter(Boolean);
    const hasPM = rowHasPM(cells);
    const hasTextInterval = nonEmptyTokens.some((t) => !isDiscontinuityOnly(t) && !isSingleBarOnly(t));

    // Merge label-only continuation row (e.g. `\text{relative} & & & || & &`) into previous sign row
    if (signRows.length > 0 && label && !hasPM && !hasTextInterval) {
      const prev = signRows[signRows.length - 1];
      const mergedLabel = prev.labelLatex.replace(/\\text\{([^}]*)\}/g, "$1").trim();
      const extraLabel = label.replace(/\\text\{([^}]*)\}/g, "$1").trim();
      prev.labelLatex = `\\text{${mergedLabel} ${extraLabel}}`;
      continue;
    }

    if (nonEmptyTokens.length === 0) continue;

    // Extract node markers and interval signs flexibly (supports full interleaved, partial interleaved, and compact!)
    const nodeMarkers: string[] = Array.from({ length: N }, () => "");
    const intervalSigns: string[] = Array.from({ length: N - 1 }, () => "");

    if (isInterleaved) {
      for (let i = 0; i < N; i++) {
        const cIdx = nodeCols[i];
        if (cIdx < cells.length) {
          const norm = normalizeSign(cells[cIdx]);
          if (norm === "0" || norm === "||" || norm === "|") nodeMarkers[i] = norm;
        }
      }
      for (let i = 0; i < N - 1; i++) {
        for (let c = nodeCols[i] + 1; c < nodeCols[i + 1] && c < cells.length; c++) {
          const t = cleanCell(cells[c]);
          if (!t) continue;
          const norm = normalizeSign(t);
          if (norm === "||" || norm === "|") continue;
          intervalSigns[i] = norm;
          break;
        }
      }
    } else if (isMostlyInterleaved && cells.length >= headerCells.length) {
      // Partial interleaved: map nodes at nodeCols and fill interval tokens strictly in between or adjacent
      for (let i = 0; i < N; i++) {
        const cIdx = nodeCols[i];
        if (cIdx < cells.length) {
          const norm = normalizeSign(cells[cIdx]);
          if (norm === "0" || norm === "||" || norm === "|") nodeMarkers[i] = norm;
        }
      }
      for (let i = 0; i < N - 1; i++) {
        for (let c = nodeCols[i] + 1; c < nodeCols[i + 1] && c < cells.length; c++) {
          const norm = normalizeSign(cells[c]);
          if (norm && norm !== "|" && norm !== "||") {
            intervalSigns[i] = norm;
            break;
          }
        }
      }
      // If some interval signs remained empty, stream non-marker tokens left-to-right
      if (intervalSigns.some((s) => !s)) {
        const streamSigns = cells.map(normalizeSign).filter((s) => s === "+" || s === "-" || s === "0");
        if (streamSigns.length === N - 1) {
          for (let i = 0; i < N - 1; i++) {
            if (!intervalSigns[i]) intervalSigns[i] = streamSigns[i];
          }
        }
      }
    } else {
      // Stream-based extraction for compact or shifted sign rows (`- | - 0 +`)
      const tokens = cells.map(normalizeSign).filter(Boolean);
      let intCursor = 0;
      let nodeCursor = 0;
      for (let tIdx = 0; tIdx < tokens.length; tIdx++) {
        const tk = tokens[tIdx];
        if (tk === "||" || tk === "|") {
          const pos = Math.min(N - 1, Math.max(0, intCursor));
          if (!nodeMarkers[pos]) nodeMarkers[pos] = tk;
          nodeCursor = pos + 1;
        } else if (tk === "0" && tokens.some((x) => x === "+" || x === "-")) {
          // A `0` between signs is a node marker (root)
          const pos = Math.min(N - 1, Math.max(nodeCursor, intCursor));
          nodeMarkers[pos] = "0";
          nodeCursor = pos + 1;
        } else if (intCursor < N - 1) {
          intervalSigns[intCursor] = tk;
          intCursor++;
        }
      }
    }

    // Also recover shifted 1-interval sign (e.g. `g'(x) & \Vert & & + & &` where `+` landed on node 1)
    if (hasPM && intervalSigns.every((s) => !s)) {
      const pms = cells.map(normalizeSign).filter((s) => s === "+" || s === "-" || s === "0");
      for (let i = 0; i < Math.min(pms.length, N - 1); i++) {
        intervalSigns[i] = pms[i];
      }
    }

    // Propagate marker onto node (for f'(x) row alignment; NOT yet marking f(x) discontinuous!)
    for (let i = 0; i < N; i++) {
      if (nodeMarkers[i] === "||") {
        nodes[i].marker = "discontinuity";
      } else if (nodeMarkers[i] === "0" && nodes[i].marker !== "discontinuity") {
        nodes[i].marker = "zero";
      }
    }

    signRows.push({
      labelLatex: label || "f'(x)",
      nodeMarkers,
      intervalSigns,
    });
  }

  // Parse primary variation block
  let variationLabelLatex: string | undefined;
  let hasVariationRow = false;

  if (firstArrowRowIdx >= 0) {
    hasVariationRow = true;
    const varRows = bodyRows.slice(varStartIdx);

    for (const r of varRows) {
      const lbl = cleanCell(r[0] || "");
      if (lbl) {
        variationLabelLatex = lbl;
        break;
      }
    }

    // Track explicit `||` found directly in the f(x) row itself
    const explicitVarDisc: boolean[] = Array.from({ length: N }, () => false);
    const allCellsMatchHeader =
      isInterleaved && varRows.every((r) => r.slice(1).length <= headerCells.length);

    if (allCellsMatchHeader) {
      for (let i = 0; i < N; i++) {
        const cIdx = nodeCols[i];
        for (const r of varRows) {
          const cells = r.slice(1);
          if (cIdx >= cells.length) continue;
          const val = cleanCell(cells[cIdx]);
          if (!val) continue;
          const parsed = splitDiscontinuityValue(val);
          if (parsed.isDisc) {
            explicitVarDisc[i] = true;
            if (parsed.left) nodes[i].leftVal = parsed.left;
            if (parsed.right) nodes[i].rightVal = parsed.right;
          } else if (parsed.left && isArrowToken(parsed.left) === "none") {
            if (!nodes[i].leftVal) nodes[i].leftVal = parsed.left;
            else if (explicitVarDisc[i] && !nodes[i].rightVal) nodes[i].rightVal = parsed.left;
          }
        }
      }

      for (let i = 0; i < N - 1; i++) {
        for (const r of varRows) {
          const cells = r.slice(1);
          for (let c = nodeCols[i] + 1; c < nodeCols[i + 1] && c < cells.length; c++) {
            const raw = cleanCell(cells[c]);
            if (!raw) continue;
            const kind = isArrowToken(raw);
            if (kind !== "none") {
              if (intervals[i].arrow === "none") intervals[i].arrow = kind;
              continue;
            }
            // Recover values/limits placed inside spacer columns (e.g. `+\infty` right after `\Vert`,
            // or `-\infty` right before `\Vert`, or `1` shifted next to `0`)
            const parsed = splitDiscontinuityValue(raw);
            if (parsed.isDisc) {
              if (explicitVarDisc[i] || nodes[i].marker === "discontinuity") {
                explicitVarDisc[i] = true;
                if (parsed.left && !nodes[i].leftVal) nodes[i].leftVal = parsed.left;
                if (parsed.right && !nodes[i].rightVal) nodes[i].rightVal = parsed.right;
              } else if (explicitVarDisc[i + 1] || nodes[i + 1].marker === "discontinuity") {
                explicitVarDisc[i + 1] = true;
                if (parsed.left && !nodes[i + 1].leftVal) nodes[i + 1].leftVal = parsed.left;
                if (parsed.right && !nodes[i + 1].rightVal) nodes[i + 1].rightVal = parsed.right;
              }
              continue;
            }
            if (!parsed.left) continue;
            const val = parsed.left;
            const distLeft = c - nodeCols[i];
            const distRight = nodeCols[i + 1] - c;
            const leftIsDisc = explicitVarDisc[i] || nodes[i].marker === "discontinuity";
            const rightIsDisc = explicitVarDisc[i + 1] || nodes[i + 1].marker === "discontinuity";

            if (leftIsDisc && !nodes[i].rightVal && (distLeft <= distRight || nodes[i + 1].leftVal)) {
              nodes[i].rightVal = val;
            } else if (rightIsDisc && !nodes[i + 1].leftVal && (distRight <= distLeft || nodes[i].leftVal)) {
              nodes[i + 1].leftVal = val;
            } else if (!nodes[i].leftVal && (distLeft <= distRight || nodes[i + 1].leftVal)) {
              nodes[i].leftVal = val;
            } else if (!nodes[i + 1].leftVal) {
              nodes[i + 1].leftVal = val;
            } else if (leftIsDisc && !nodes[i].rightVal) {
              nodes[i].rightVal = val;
            } else if (rightIsDisc && !nodes[i + 1].leftVal) {
              nodes[i + 1].leftVal = val;
            }
          }
        }
      }
    } else {
      // Smart stream parser for compact OR misaligned variation rows (e.g. `2 \searrow`, `\Vert | +\infty`)
      for (const r of varRows) {
        const cells = r.slice(1);
        const tokens = cells.flatMap(tokenizeVarCell);
        if (tokens.length === 0) continue;

        let nodeIdx = 0;
        let sawArrowSinceNode = false;
        let lastNodeHadDisc = false;

        // If this is a multi-sub-row matrix with column positions intact, try column alignment first
        const hasMultipleRows = varRows.length > 1;
        if (hasMultipleRows && cells.length >= headerCells.length - 1) {
          // Map arrows strictly into nearest interval
          let intCursor = 0;
          for (let c = 0; c < cells.length; c++) {
            const cts = tokenizeVarCell(cells[c]);
            for (const tk of cts) {
              if (tk.type === "arrow" && intCursor < N - 1) {
                if (intervals[intCursor].arrow === "none") intervals[intCursor].arrow = tk.arrow;
                intCursor++;
              } else if (tk.type === "disc") {
                const nearest = Math.min(
                  N - 1,
                  nodeCols.reduce(
                    (best, col, idx) => (Math.abs(col - c) < Math.abs(nodeCols[best] - c) ? idx : best),
                    0
                  )
                );
                explicitVarDisc[nearest] = true;
              } else if (tk.type === "val") {
                const nearest = Math.min(
                  N - 1,
                  nodeCols.reduce(
                    (best, col, idx) => (Math.abs(col - c) < Math.abs(nodeCols[best] - c) ? idx : best),
                    0
                  )
                );
                if (!nodes[nearest].leftVal) nodes[nearest].leftVal = tk.val;
                else if (explicitVarDisc[nearest] && !nodes[nearest].rightVal && nodes[nearest].leftVal !== tk.val) {
                  nodes[nearest].rightVal = tk.val;
                }
              }
            }
          }
          continue;
        }

        // Pure single-row stream (handles `f(x) & 2 \searrow & 1 & \nearrow +\infty` and extra `\Vert` cols!)
        for (const tk of tokens) {
          if (tk.type === "arrow") {
            if (nodeIdx > 0 && nodeIdx - 1 < N - 1 && intervals[nodeIdx - 1].arrow === "none") {
              intervals[nodeIdx - 1].arrow = tk.arrow;
            } else if (nodeIdx === 0 && intervals[0]?.arrow === "none") {
              intervals[0].arrow = tk.arrow;
            }
            sawArrowSinceNode = true;
            lastNodeHadDisc = false;
          } else if (tk.type === "disc") {
            const target = Math.min(N - 1, sawArrowSinceNode ? nodeIdx : Math.max(0, nodeIdx - 1));
            explicitVarDisc[target] = true;
            lastNodeHadDisc = true;
            if (sawArrowSinceNode) {
              nodeIdx = target + 1;
              sawArrowSinceNode = false;
            }
          } else if (tk.type === "val") {
            if (lastNodeHadDisc && nodeIdx > 0 && !nodes[nodeIdx - 1].rightVal) {
              nodes[nodeIdx - 1].rightVal = tk.val;
              lastNodeHadDisc = false;
            } else if (nodeIdx < N) {
              if (!nodes[nodeIdx].leftVal) nodes[nodeIdx].leftVal = tk.val;
              else if (explicitVarDisc[nodeIdx] && !nodes[nodeIdx].rightVal) nodes[nodeIdx].rightVal = tk.val;
              nodeIdx++;
              sawArrowSinceNode = false;
              lastNodeHadDisc = false;
            }
          }
        }
      }
    }

    // Attach signs from the first-derivative row (f'(x)), falling back to the last sign row
    // so tables that also include f''(x) never attach concavity signs to f(x) arrows.
    const primarySignRow =
      signRows.find((r) => r.labelLatex.includes("'") && !r.labelLatex.includes("''")) ||
      signRows[signRows.length - 1];
    for (let i = 0; i < N - 1; i++) {
      if (primarySignRow) {
        intervals[i].sign = primarySignRow.intervalSigns[i] || "";
      }
      // Recover missing arrow ONLY if row had sign +/- AND no arrow parsed in this interval
      if (intervals[i].arrow === "none" && intervals[i].sign) {
        if (intervals[i].sign === "+") intervals[i].arrow = "up";
        else if (intervals[i].sign === "-") intervals[i].arrow = "down";
      }
    }

    // Determine true continuity vs discontinuity in the f(x) row!
    for (let i = 0; i < N; i++) {
      const node = nodes[i];
      const fPrimeDisc = node.marker === "discontinuity";
      const valHasInf = INFINITY_RE.test(node.leftVal || "") || INFINITY_RE.test(node.rightVal || "");
      const hasBothVals = Boolean(node.leftVal) && Boolean(node.rightVal);

      if (explicitVarDisc[i] || hasBothVals) {
        node.isDiscontinuity = true;
      } else if (fPrimeDisc) {
        if (i === 0) {
          // Boundary x=0: only draw || in f(x) if limit is infinite or explicitly marked in f(x)
          node.isDiscontinuity = valHasInf;
        } else if (i === N - 1) {
          node.isDiscontinuity = valHasInf;
        } else {
          // Interior node with || in f'(x): discontinuity unless single finite value
          node.isDiscontinuity = !node.leftVal || valHasInf;
        }
      } else {
        node.isDiscontinuity = false;
      }

      // Normalize boundary single-limit placement around `||`
      if (node.isDiscontinuity && i === 0 && node.leftVal && !node.rightVal) {
        node.rightVal = node.leftVal;
        node.leftVal = undefined;
      }
    }

    assignVerticalPositions(nodes, intervals);
  } else if (signRows.length > 0) {
    const last = signRows[signRows.length - 1];
    for (let i = 0; i < N - 1; i++) intervals[i].sign = last.intervalSigns[i] || "";
  }

  if (!hasVariationRow && signRows.length === 0) return null;

  const partial: Omit<VariationTableData, "ariaSummary"> = {
    xLabelLatex: firstLabelRaw || "x",
    nodes,
    intervals,
    signRows,
    variationLabelLatex,
    hasVariationRow,
  };
  return {
    ...partial,
    ariaSummary: buildAriaSummary(partial),
  };
}

export function tryParseVariationTable(raw: string | VariationTableData): VariationTableData | null {
  if (!raw) return null;
  if (typeof raw !== "string") return raw.nodes?.length >= 2 ? raw : null;
  const trimmed = raw.trim();
  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed) as VariationTableData;
      return parsed && Array.isArray(parsed.nodes) && parsed.nodes.length >= 2 ? parsed : null;
    } catch {
      return null;
    }
  }
  return parseLatexVariationTable(trimmed);
}

/**
 * Replaces `$$\n\begin{array}...\end{array}\n$$` variation/sign tables (outside existing code fences)
 * with ```` ```variationtable\n{...}\n``` ```` blocks so Remark/ReactMarkdown render the modern
 * React + Tailwind + SVG component everywhere — including inside `<div class="nagchi-answer">` and `<details>`.
 */
export function convertVariationTablesToFences(markdown: string): string {
  if (!markdown || !markdown.includes("\\begin{array}")) return markdown;
  const parts = markdown.split(/(```[\s\S]*?```)/g);
  return parts
    .map((chunk, idx) => {
      if (idx % 2 === 1) return chunk;
      return chunk.replace(/\$\$\s*(\\begin\{array\}(?:\s*\[[^\]]*\])?[\s\S]*?\\end\{array\})\s*\$\$/g, (full, body) => {
        const parsed = parseLatexVariationTable(body);
        if (!parsed) return full;
        return `\n\n\`\`\`variationtable\n${JSON.stringify(parsed)}\n\`\`\`\n\n`;
      });
    })
    .join("")
    .replace(/\n{3,}/g, "\n\n");
}
