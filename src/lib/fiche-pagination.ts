/**
 * Splits a Moroccan pedagogical fiche column (cours, tissageEvaluation, notes, etc.)
 * into indivisible atomic blocks so figures, tables, LaTeX arrays, display equations,
 * and lists are NEVER sliced across A4 page boundaries.
 */

const PROTECTED_OUTER_BLOCK_RE = new RegExp(
  [
    // Fenced mathfigure / figure blocks (JSON spec -> SVG <figure>)
    "```(?:mathfigure|figure)\\s*\\r?\\n[\\s\\S]*?```",
    // Side-by-side or 2x2 figure layouts
    '<div\\s+class="fiche-fig-(?:row|grid-2)[^"]*"[^>]*>[\\s\\S]*?<\\/div>',
    // Inline HTML figures, tables, lists
    "<figure\\b[\\s\\S]*?<\\/figure>",
    "<table\\b[\\s\\S]*?<\\/table>",
    "<ul\\b[\\s\\S]*?<\\/ul>",
    "<ol\\b[\\s\\S]*?<\\/ol>",
    // Display math blocks (must precede inline math and bare LaTeX envs)
    "\\$\\$[\\s\\S]*?\\$\\$",
    "\\\\\\[[\\s\\S]*?\\\\\\]",
  ].join("|"),
  "gi"
);

const INLINE_MATH_SAFE_RE =
  /\\\([^\\\r\n]*(?:\\(?!\))[^\\\r\n]*)*\\\)|(?<!\\|\$)\$(?!\$)[^$\r\n]+?(?<!\\|\$)\$(?!\$)/g;

const BARE_LATEX_ENV_RE =
  /\\begin\{(array|tabular|matrix|pmatrix|bmatrix|vmatrix|cases|aligned|align\*?|gather\*?|equation\*?|itemize|enumerate|center)\}[\s\S]*?\\end\{\1\}/gi;

export interface FicheAtom {
  content: string;
  /** Extra top spacing (px) when preceded by a blank line / double <br> */
  gapBefore: number;
  /** True for atomic visual blocks that must never be split */
  isVisualBlock: boolean;
  /** True for short standalone headings (e.g. "Théorème :" / "Exemple :") so they stay glued to the next block */
  isHeading: boolean;
}

function stripInternalMarkers(raw: string): string {
  return String(raw || "").replace(
    /(?:<!--\s*)?\[\[(?:FIGURE_TRIGGER|FIGURE_REQUEST)\s*:\s*[\s\S]*?\]\](?:\s*-->)?/gi,
    ""
  );
}

function isPureShortHeading(raw: string): boolean {
  const plain = raw
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!plain || plain.length > 105) return false;
  if (/[:：]$/.test(plain)) return true;
  if (
    /<span[^>]*class="[^"]*fiche-(?:red|green|blue|h-red|h-green|h-blue)[^"]*"[^>]*>[\s\S]*?<\/span>\s*$/i.test(
      raw.trim()
    ) &&
    plain.length <= 90
  ) {
    return true;
  }
  return false;
}

function isVisualAtom(raw: string): boolean {
  const t = raw.trim();
  return (
    /^```(?:mathfigure|figure)\b/i.test(t) ||
    /^<(?:figure|table|ul|ol)\b/i.test(t) ||
    /^<div\s+class="fiche-fig-/i.test(t) ||
    /^\$\$/.test(t) ||
    /^\\\[/.test(t) ||
    /^\\begin\{(?:array|tabular|matrix|pmatrix|bmatrix|vmatrix|cases|aligned|align\*?|gather\*?|equation\*?)\}/i.test(t)
  );
}

export function splitFicheColumnIntoAtoms(rawInput: string): FicheAtom[] {
  const input = stripInternalMarkers(rawInput).trim();
  if (!input) return [];

  // 1. Protect indivisible visual/display blocks first (figures, tables, lists, $$...$$, \[...\]).
  const protectedBlocks: string[] = [];
  const outerMasked = input.replace(PROTECTED_OUTER_BLOCK_RE, (m) => {
    const idx = protectedBlocks.length;
    protectedBlocks.push(m.trim());
    return `\n\n__MS_FICHE_ATOM_${idx}__\n\n`;
  });

  // 2. Mask single-line inline math ($...$, \(...\)) BEFORE scanning bare \begin{...} environments
  //    so $\begin{cases}...\end{cases}$ or $\begin{pmatrix}...\end{pmatrix}$ is NEVER sliced out of $...$.
  const inlineMathTokens: string[] = [];
  const inlineMasked = outerMasked.replace(INLINE_MATH_SAFE_RE, (m) => {
    const idx = inlineMathTokens.length;
    inlineMathTokens.push(m);
    return `__MS_FICHE_IM_${idx}__`;
  });

  // 3. Protect genuinely bare LaTeX environments that sit outside any math delimiter.
  const masked = inlineMasked.replace(BARE_LATEX_ENV_RE, (m) => {
    const idx = protectedBlocks.length;
    protectedBlocks.push(restoreInlineMath(m.trim()));
    return `\n\n__MS_FICHE_ATOM_${idx}__\n\n`;
  });

  const restoreInlineMath = (s: string) =>
    inlineMathTokens.length === 0
      ? s
      : s.replace(/__MS_FICHE_IM_(\d+)__/g, (_, idx) => inlineMathTokens[Number(idx)] || "");

  // Split outside protected blocks on line breaks (<br>, <br/>, \n), remembering whether
  // a break was a double/paragraph break so visual rhythm matches original spacing.
  const tokenRe = /((?:<br\s*\/?>\s*|\r?\n)+)/gi;
  const parts = masked.split(tokenRe);
  const atoms: FicheAtom[] = [];
  let pendingGap = 0;

  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i];
    if (i % 2 === 1) {
      // Separator chunk
      const breakCount = (seg.match(/<br\s*\/?>|\r?\n/gi) || []).length;
      if (breakCount >= 2) {
        pendingGap = 5;
      } else if (pendingGap < 2) {
        pendingGap = 1.5;
      }
      continue;
    }

    const trimmed = seg.trim();
    if (!trimmed) continue;

    // Restore sentinel if this segment is a protected atomic block
    const sentinelMatch = trimmed.match(/^__MS_FICHE_ATOM_(\d+)__$/);
    if (sentinelMatch) {
      const content = protectedBlocks[Number(sentinelMatch[1])] || "";
      if (content) {
        atoms.push({
          content,
          gapBefore: atoms.length === 0 ? 0 : Math.max(pendingGap, 3),
          isVisualBlock: isVisualAtom(content),
          isHeading: false,
        });
      }
      pendingGap = 0;
      continue;
    }

    // Handle rare inline sentinel mixed with surrounding text on the same line
    if (trimmed.includes("__MS_FICHE_ATOM_")) {
      const subParts = trimmed.split(/(__MS_FICHE_ATOM_\d+__)/g);
      for (const sp of subParts) {
        const st = sp.trim();
        if (!st) continue;
        const sm = st.match(/^__MS_FICHE_ATOM_(\d+)__$/);
        if (sm) {
          const content = protectedBlocks[Number(sm[1])] || "";
          if (content) {
            atoms.push({
              content,
              gapBefore: atoms.length === 0 ? 0 : Math.max(pendingGap, 3),
              isVisualBlock: isVisualAtom(content),
              isHeading: false,
            });
          }
        } else {
          const restored = restoreInlineMath(st);
          atoms.push({
            content: restored,
            gapBefore: atoms.length === 0 ? 0 : pendingGap,
            isVisualBlock: false,
            isHeading: isPureShortHeading(restored),
          });
        }
        pendingGap = 1.5;
      }
      pendingGap = 0;
      continue;
    }

    const restored = restoreInlineMath(trimmed);
    atoms.push({
      content: restored,
      gapBefore: atoms.length === 0 ? 0 : pendingGap,
      isVisualBlock: false,
      isHeading: isPureShortHeading(restored),
    });
    pendingGap = 0;
  }

  return atoms;
}
