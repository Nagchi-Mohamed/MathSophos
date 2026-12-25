import { convertMathFigureBlocksToHtml } from "./math-figure-svg";

/**
 * Preventive & Curative LaTeX Repair Utilities
 * 1. Prevents JSON.parse / JSON5 from corrupting LaTeX commands (\neq, \frac, \text, \sqrt, \le, \ge).
 * 2. Repairs corrupted LaTeX in existing DB records and runtime rendering.
 */

/**
 * Escapes bare LaTeX backslashes inside JSON string literals BEFORE JSON.parse
 * so commands like \neq, \frac, \text, \beta, \right, \sqrt, \le are never corrupted.
 */
export function repairLatexJsonBeforeParse(jsonString: string): string {
  if (!jsonString) return jsonString;

  let out = "";
  let i = 0;
  let inString = false;
  const len = jsonString.length;

  while (i < len) {
    const char = jsonString[i];

    if (char === '"') {
      let backslashCount = 0;
      let j = i - 1;
      while (j >= 0 && jsonString[j] === "\\") {
        backslashCount++;
        j--;
      }
      if (backslashCount % 2 === 0) inString = !inString;
      out += char;
      i++;
      continue;
    }

    if (inString) {
      // Raw control characters inside string literal
      if (char === "\n") {
        // Check if this raw newline was actually \neq / \nabla / \notin / \newline
        const rest = jsonString.slice(i + 1);
        if (/^(?:eq(?![a-zA-Z])|abla(?![a-zA-Z])|ewline(?![a-zA-Z])|otin(?![a-zA-Z]))/.test(rest)) {
          out += "\\\\n";
        } else {
          out += "\\n";
        }
        i++;
        continue;
      }
      if (char === "\r") {
        const rest = jsonString.slice(i + 1);
        if (/^(?:ight|ho|angle)/.test(rest)) out += "\\\\r";
        else out += "\\r";
        i++;
        continue;
      }
      if (char === "\t") {
        const rest = jsonString.slice(i + 1);
        if (/^(?:ext|imes|heta|an|au|o(?![a-zA-Z])|riangle|op|ilde)/.test(rest)) out += "\\\\t";
        else out += "\\t";
        i++;
        continue;
      }
      if (char === "\b") {
        const rest = jsonString.slice(i + 1);
        if (/^(?:eta|ar|inom|egin|ig)/.test(rest)) out += "\\\\b";
        else out += "\\b";
        i++;
        continue;
      }
      if (char === "\f") {
        const rest = jsonString.slice(i + 1);
        if (/^(?:rac|orall)/.test(rest)) out += "\\\\f";
        else out += "\\f";
        i++;
        continue;
      }

      if (char === "\\" && i + 1 < len) {
        const next = jsonString[i + 1];
        const restAfterNext = jsonString.slice(i + 2);

        // Already double-escaped backslash
        if (next === "\\") {
          out += "\\\\";
          i += 2;
          continue;
        }
        if (next === '"' || next === "/") {
          out += char + next;
          i += 2;
          continue;
        }
        // Valid JSON escapes that collide with LaTeX commands (\neq, \frac, \text, \times, \theta, \beta, \right)
        if (next === "n") {
          if (/^(?:eq(?![a-zA-Z])|earrow(?![a-zA-Z])|abla(?![a-zA-Z])|ewline(?![a-zA-Z])|otin(?![a-zA-Z])|u(?![a-zA-Z])|atural|eighbor|less|gtr|mid|parallel)/.test(restAfterNext)) {
            out += "\\\\n";
          } else {
            out += "\\n";
          }
          i += 2;
          continue;
        }
        if (next === "f") {
          if (/^(?:rac(?![a-zA-Z])|orall(?![a-zA-Z]))/.test(restAfterNext)) {
            out += "\\\\f";
          } else {
            out += "\\f";
          }
          i += 2;
          continue;
        }
        if (next === "t") {
          if (/^(?:ext|imes|heta|h(?![a-zA-Z])|an(?![a-zA-Z])|au(?![a-zA-Z])|o(?![a-zA-Z])|riangle|op)/.test(restAfterNext)) {
            out += "\\\\t";
          } else {
            out += "\\t";
          }
          i += 2;
          continue;
        }
        if (next === "r") {
          if (/^(?:ight|ho(?![a-zA-Z])|angle)/.test(restAfterNext)) {
            out += "\\\\r";
          } else {
            out += "\\r";
          }
          i += 2;
          continue;
        }
        if (next === "b") {
          if (/^(?:eta(?![a-zA-Z])|ar(?![a-zA-Z])|inom|egin|ig)/.test(restAfterNext)) {
            out += "\\\\b";
          } else {
            out += "\\b";
          }
          i += 2;
          continue;
        }
        if (next === "u" && /^[0-9a-fA-F]{4}/.test(restAfterNext)) {
          out += "\\u";
          i += 2;
          continue;
        }

        // Any other backslash (\s, \l, \g, \a, \c, \d, \i, \m, \p, \v, \{, \}) -> escape it!
        out += "\\\\";
        i++;
        continue;
      }

      if (char === "\\" && i + 1 === len) {
        out += "\\\\";
        i++;
        continue;
      }
    }

    out += char;
    i++;
  }

  return out;
}

const BARE_LATEX_COMMANDS = [
  "sqrt",
  "frac",
  "infty",
  "mathbb",
  "mathcal",
  "mathrm",
  "searrow",
  "nearrow",
  "overrightarrow",
  "overline",
  "underline",
  "Rightarrow",
  "Leftarrow",
  "Leftrightarrow",
  "rightarrow",
  "leftarrow",
  "leftrightarrow",
  "approx",
  "equiv",
  "notin",
  "subset",
  "subseteq",
  "supset",
  "emptyset",
  "forall",
  "exists",
  "cdot",
  "times",
  "div",
  "neq",
  "leq",
  "geq",
  "pm",
  "mp",
  "cup",
  "cap",
  "sin",
  "cos",
  "tan",
  "ln",
  "log",
  "exp",
  "lim",
  "sum",
  "prod",
  "int",
  "alpha",
  "beta",
  "gamma",
  "delta",
  "epsilon",
  "theta",
  "lambda",
  "sigma",
  "omega",
  "Delta",
  "Omega",
  "Gamma",
  "Sigma",
  "vec",
  "hat",
  "left",
  "right",
  "begin",
  "end",
  "hline",
];

const BARE_CMD_REGEX = new RegExp(
  `(?<![a-zA-Z_\\\\])(${BARE_LATEX_COMMANDS.join("|")})(?![a-zA-Z_])`,
  "g"
);

/**
 * Stack-based delimiter balancer for French half-open intervals (`\left]a; b\left[`):
 * 1) Reverts accidental `\right[` when no unmatched `\left` precedes it (e.g. after `\cup`)
 * 2) Converts a trailing unpaired `\left[` closing an earlier `\left[` or `\left]` into `\right[`.
 */
export function balanceFrenchIntervalBrackets(math: string): string {
  const tokenRe =
    /\\(?:left|right)(?:\\[{}|]|\\langle|\\rangle|\\lfloor|\\rfloor|\\lceil|\\rceil|[^\s\w\\])/g;
  const tokens: Array<{ idx: number; len: number; isLeft: boolean; delim: string }> = [];
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(math)) !== null) {
    const text = m[0];
    const isLeft = text.startsWith("\\left");
    const delim = isLeft ? text.slice(5) : text.slice(6);
    tokens.push({ idx: m.index, len: text.length, isLeft, delim });
  }
  if (tokens.length === 0) return math;

  const replacements = new Map<number, string>();
  const stack: number[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok.isLeft) {
      stack.push(i);
    } else if (tok.delim === "[" && stack.length === 0) {
      replacements.set(i, "\\left[");
      stack.push(i);
    } else if (stack.length > 0) {
      stack.pop();
    }
  }

  if (stack.length >= 2) {
    const remStack: number[] = [];
    for (const idx of stack) {
      const tok = tokens[idx];
      if (tok.delim === "[" && remStack.length > 0) {
        const prevIdx = remStack[remStack.length - 1];
        const prevDelim = tokens[prevIdx].delim;
        if (prevDelim === "[" || prevDelim === "]") {
          replacements.set(idx, "\\right[");
          remStack.pop();
          continue;
        }
      }
      remStack.push(idx);
    }
  }

  if (replacements.size === 0) return math;
  let out = "";
  let cursor = 0;
  for (let i = 0; i < tokens.length; i++) {
    const rep = replacements.get(i);
    if (!rep) continue;
    const tok = tokens[i];
    out += math.slice(cursor, tok.idx) + rep;
    cursor = tok.idx + tok.len;
  }
  return out + math.slice(cursor);
}

function repairMathSegment(inner: string, isDisplay: boolean): string {
  let fixed = inner;

  // Repair control characters if any leaked into math
  fixed = fixed
    .replace(/\x0c(?=[a-zA-Z])/g, "\\f")
    .replace(/\x08(?=[a-zA-Z])/g, "\\b")
    .replace(/\x0b(?=[a-zA-Z])/g, "\\v")
    .replace(/\x09(?=(?:ext|imes|heta|h\b|an|au|o\b|riangle|op))/g, "\\t")
    .replace(/\x0d(?=(?:ight|ho|angle))/g, "\\r")
    .replace(/\r?\n\s*(?=(?:eq\b|earrow\b|abla\b|otin\b|ewline\b|atural\b))/g, "\\n");

  // Repair corrupted infinity signs (-^\infty or +^\infty -> -\infty / +\infty)
  fixed = fixed.replace(/([+-])\^\s*\\infty\b/g, "$1\\infty");

  // Repair stray leading dots inside exponents (e.g. e^{.i\theta} -> e^{i\theta}, e^.x -> e^x)
  fixed = fixed
    .replace(/\^\{\s*\.(?=[a-zA-Z\\])/g, "^{")
    .replace(/\^\.(?=[a-zA-Z])/g, "^")
    .replace(/e\^([0-9]+[a-zA-Z])(?![a-zA-Z0-9])/g, "e^{$1}")
    .replace(/\\left\{/g, "\\left\\{")
    .replace(/\\right\}/g, "\\right\\}")
    .replace(/\\\\\}/g, "\\}");

  fixed = balanceFrenchIntervalBrackets(fixed);

  // Repair single-backslash matrix/cases row breaks (\begin{pmatrix} 1 \ -2 \ 3 \end{pmatrix} -> \\)
  fixed = fixed.replace(
    /\\begin\{(pmatrix|bmatrix|vmatrix|Bmatrix|Vmatrix|cases)\}([\s\S]*?)\\end\{\1\}/g,
    (_m, env, body) => {
      const fixedBody = String(body).replace(/(?<!\\)\\\s+(?=[^a-zA-Z\s\\])/g, "\\\\ ");
      return `\\begin{${env}}${fixedBody}\\end{${env}}`;
    }
  );

  // Repair )eq or ]eq or }eq or var\neq missing backslash (e.g. g(x)eq 0)
  fixed = fixed.replace(/([)\]}\d])\s*eq(?=\s*[\d\-+a-zA-Z(\\[{])/g, "$1 \\neq ");

  // Collapse stray newlines inside inline math ($...$) so remark-math parses them cleanly
  if (!isDisplay) {
    fixed = fixed.replace(/\s*\r?\n\s*/g, " ").trim();
  }

  // Temporarily mask \text{...} blocks so French words inside \text{} aren't altered
  const textBlocks: string[] = [];
  fixed = fixed.replace(/\\text\{[^}]*\}/g, (m) => {
    const idx = textBlocks.length;
    textBlocks.push(m);
    return `__TEXT_BLOCK_${idx}__`;
  });

  // Restore missing backslashes on bare LaTeX commands inside math delimiters
  fixed = fixed.replace(BARE_CMD_REGEX, "\\$1");

  // Restore \text{...} blocks
  fixed = fixed.replace(/__TEXT_BLOCK_(\d+)__/g, (_, idx) => textBlocks[Number(idx)] || "");

  return fixed;
}

/**
 * Repairs corrupted LaTeX in Markdown/HTML content (backticks around $...$, control chars,
 * newlines inside inline math, missing backslashes on math commands inside $...$/$$...$$).
 */
export function repairCorruptedLatex(input: string): string {
  if (!input) return input;

  let out = input;

  // 0. Protect fenced code blocks (especially ```mathfigure ... ```) from LaTeX regexes
  const codeFences: string[] = [];
  out = out.replace(/```[\s\S]*?```/g, (m) => {
    const idx = codeFences.length;
    codeFences.push(m);
    return `__MS_CODE_FENCE_${idx}__`;
  });

  // 1. Convert legacy \latex{...} to $...$ and strip stray Indic/Khmer/Thai encoding artifacts
  out = out
    .replace(/[\u0E00-\u1FFF]/g, "")
    .replace(/\\latex\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g, "$$$1$$");

  // 2. Strip markdown backticks wrapping $...$ or $$...$$ (including optional inner spaces)
  // Also strip orphan backticks directly glued before/after math delimiters (`$ABC$ or `$$AC=4$$)
  out = out
    .replace(/`\s*(\$\$[\s\S]*?\$\$|\$[^`\n$]+?\$)\s*`/g, "$1")
    .replace(/`+(?=\$\$?[^\s`$])/g, "")
    .replace(/(?<=[^\s`$]\$\$?)`+/g, "");
  // Fix unclosed math inside backticks like `$-2 < 0` -> $-2 < 0$
  out = out.replace(/`\s*(?<!\$)\$(?!\$)([^`$\n]{1,120}?)\s*`/g, (_, inner) => `$${inner.trim()}$`);

  // 2b. Repair corrupted "\le <French noun>" produced outside math delimiters
  // (e.g. "Par \le critère", "Calculer \le déterminant", "sur \le degré", "caractérisant \le sous-espace")
  out = out.replace(
    /(?<![a-zA-Z])\\le\s+(pied|segment|triangle|c[oô]t[eé]|rapport|th[eé]or[eè]me|calcul|point|milieu|cercle|rayon|diam[eè]tre|plan|carr[eé]|produit|syst[eè]me|cas|reste|quotient|graphe|sommet|bord|vecteur|nombre|polyn[oô]me|premier|second|plus|moins|m[eê]me|centre|p[eé]rim[eè]tre|volume|aire|crit[eè]re|d[eé]terminant|degr[eé]|d[eé]veloppement|sous-espace|sous-groupe|r[eé]sultat|module|chapitre|rang|noyau|lemme|corollaire|groupe|corps|anneau|sens|limite|domaine|signe|terme|membre|champ|flux|argument|conjugu[eé]|coefficient|facteur|diviseur|multiple|seuil|voisinage|compact|ferm[eé]|ouvert|fronti[eè]re|proc[eé]d[eé]|principe|passage|changement|mod[eè]le|cadre|format|lien|choix|double|tripl[eé]|sup|inf|max|min)(?![a-zA-ZÀ-ÿ])/gi,
    "le $1"
  );

  // 2c. Repair "_Variables :_ <raw LaTeX>" lines emitted without $...$ delimiters
  out = out
    .split("\n")
    .map((line) => {
      if (!/^\s*(?:_|__|\*\*|\*)?\s*Variables\s*:\s*(?:_|__|\*\*|\*)?\s*/i.test(line)) {
        return line;
      }
      if (
        !/\\(?:in|notin|mathcal|mathbb|mathfrak|text|alpha|beta|gamma|delta|epsilon|varepsilon|theta|lambda|mu|sigma|omega|phi|varphi|psi|pi|infty|sqrt|frac|le|ge|leq|geq|neq|subset|subseteq|cup|cap|setminus|times|cdot|sum|int|prod)\b/.test(line) &&
        !/\b[A-Za-z]_[A-Za-z0-9]+\b/.test(line)
      ) {
        return line;
      }
      const prefixMatch = line.match(/^(\s*(?:_|__|\*\*|\*)?\s*Variables\s*:\s*(?:_|__|\*\*|\*)?\s*)(.*)$/i);
      if (!prefixMatch) return line;
      const [, prefix, rest] = prefixMatch;
      // If it already contains balanced $...$, only wrap un-delimited LaTeX spans outside $...$
      const parts = rest.split(/(\$(?:\\.|[^$\\\n])+?\$)/g);
      const fixedRest = parts
        .map((part, idx) => {
          if (idx % 2 === 1) return part;
          // Normalize \text{ ou } / \text{ et } BEFORE splitting so we never tear inside \text{...}
          const normalized = part
            .replace(/\s*\\text\{\s*ou\s*\}\s*/gi, " ou ")
            .replace(/\s*\\text\{\s*et\s*\}\s*/gi, " et ");
          // Wrap each "ou" / "et" / "," / ":" separated chunk that contains LaTeX commands or subscripts
          return normalized
            .split(/(\s+:\s+|\s+est\s+|\s+sont\s+|\s+ou\s+|\s+et\s+|,\s+)/i)
            .map((chunk) => {
              const trimmed = chunk.trim();
              if (!trimmed) return chunk;
              if (
                /\\(?:in|notin|mathcal|mathbb|mathfrak|alpha|beta|gamma|delta|epsilon|varepsilon|theta|lambda|mu|sigma|omega|phi|varphi|psi|pi|infty|sqrt|frac|le|ge|leq|geq|neq|subset|subseteq|cup|cap|setminus|times|cdot|sum|int|prod)\b/.test(trimmed) ||
                /^[A-Za-z]_[A-Za-z0-9{}\\]+$/.test(trimmed)
              ) {
                const lead = chunk.match(/^\s*/)?.[0] || "";
                const trail = chunk.match(/\s*$/)?.[0] || "";
                return `${lead}$${trimmed}$${trail}`;
              }
              return chunk;
            })
            .join("");
        })
        .join("");
      return prefix + fixedRest;
    })
    .join("\n");

  // 3. Repair raw ASCII control characters anywhere AND double-escaped literal "\n" text sequences
  out = out
    .replace(/\x0c(?=[a-zA-Z])/g, "\\f")
    .replace(/\x08(?=[a-zA-Z])/g, "\\b")
    .replace(/\x09(?=(?:ext|imes|heta|an|au|o\b|riangle|op))/g, "\\t")
    .replace(/\x0d(?=(?:ight|ho|angle))/g, "\\r")
    .replace(
      /\\n(?!(?:eq|ne|eg|u|abla|ot|otin|mid|less|gtr|leq|geq|parallel|subseteq|supseteq|exists|rightarrow|leftarrow|Rightarrow|Leftrightarrow|warrow|earrow|atural|ormalsize|ewline|oindent|onumber|otag|obreakspace|olimits|cong|sim|approx|vdash|vDash|VDash|triangleleft|triangleright)(?![a-zA-Z]))/g,
      (match, offset: number, full: string) => {
        let bs = 0;
        let p = offset - 1;
        while (p >= 0 && full[p] === "\\") {
          bs++;
          p--;
        }
        return bs % 2 === 1 ? match : "\n";
      }
    );

  // 3b. Fix mismatched delimiters like $$formula$ or $formula$$ without corrupting adjacent balanced math
  const preBalancedDisplay: string[] = [];
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, (m) => {
    // Only protect genuine balanced display blocks (no lone single $ inside)
    if (m.slice(2, -2).includes("$")) return m;
    const idx = preBalancedDisplay.length;
    preBalancedDisplay.push(m);
    return `__MS_PRE_DISP_${idx}__`;
  });
  out = out
    .replace(/\$\$([^$\n]{1,120}?)(?<!\$)\$(?!\$)/g, (m, inner) =>
      /[=\\^_<>0-9]/.test(inner) && !/[,;]|\b(on|et|ou|pour|avec|donc|alors|est|sont|qui|que|sur|par|dans)\b/i.test(inner)
        ? `$$${inner.trim()}$$`
        : m
    )
    .replace(/__MS_PRE_DISP_(\d+)__/g, (_, idx) => preBalancedDisplay[Number(idx)] || "")
    // Fix unclosed trailing $ in table cell like "| B^2 = (\sqrt{22})^2$|" where opening $ was missed
    .replace(/(\|\s*)([^|$\n]*\\[a-zA-Z][^|$\n]*?)(?<!\\)\$(\s*\|)/g, (_m, pre, mid, post) => `${pre}$${mid.trim()}$${post}`);

  // 4. Repair & protect display math blocks $$...$$ so line-by-line inline pass stays phase-locked
  const displayBlocks: string[] = [];
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, (_, inner) => {
    const idx = displayBlocks.length;
    displayBlocks.push(`$$${repairMathSegment(inner, true)}$$`);
    return `__MS_DISPLAY_MATH_${idx}__`;
  });

  // 5a. Repair genuinely split single-newline inline math: $\n\mathbb{R}$, $g(x)\n eq 0$, $1\n otin A$, etc.
  out = out
    .replace(/(?<!\$)\$(?!\$)\s*\r?\n\s*(\\[a-zA-Z][^$\n]{0,160}?)(?<!\$)\$(?!\$)/g, (_, inner) => {
      return `$${repairMathSegment(inner, false)}$`;
    })
    .replace(/(?<!\$)\$(?!\$)([^$\n]{1,160}?)\r?\n\s*((?:eq|otin|earrow|abla|ewline|atural)\b[^$\n]{0,100}?)(?<!\$)\$(?!\$)/g, (_, a, b) => {
      return `$${repairMathSegment(`${a}\n${b}`, false)}$`;
    });

  // 5b. Repair inline math blocks line-by-line so an orphan $ on one line never desyncs the whole file
  out = out
    .split("\n")
    .map((line) => {
      let fixedLine = line;
      // Fix glued French text eating adjacent math delimiters like "$1 \notin A$car l'équation$1 - \frac{1}{n}$" or missing space
      fixedLine = fixedLine.replace(/\$([a-zàâäéèêëîïôöùûüç]{2,})\s+/gi, "$ $1 ");
      const singleCount = (fixedLine.match(/(?<!\\|\$)\$(?!\$)/g) || []).length;
      if (singleCount % 2 === 1) {
        // Fix misplaced $ glued to French connectors (e.g. "$|u_n-l|<\varepsilon pour tout$n \ge N$" -> "$|u_n-l|<\varepsilon$ pour tout $n \ge N$")
        fixedLine = fixedLine.replace(
          /\s+(pour tout|tels? ques?|ce qui prouve que|ce qui donne|avec|donc|alors|soit)\s*\$(?=[a-zA-Z\\(])/gi,
          (_, kw) => `$ ${kw} $`
        );
      }
      // Wrap bare \mathbb{X} / \mathcal{X} / \setminus / simple "var \in Set" outside $...$
      if (/^#{1,4}\s/.test(fixedLine) && /\\(?:mathbb|mathcal|setminus)\b/.test(fixedLine) && !fixedLine.includes("$")) {
        fixedLine = fixedLine
          .replace(/\\(?:mathbb|mathcal)\{[A-Z]\}'?/g, (m) => `$${m}$`)
          .replace(/\\setminus\b/g, "$\\setminus$");
      }
      // Clean stray "~(\text{...})" outside math mode
      if (!fixedLine.includes("$")) {
        fixedLine = fixedLine.replace(/~\(\\text\{([^}]+)\}\)/g, " ($1)");
      }
      // Protect inline math on this line and wrap common bare LaTeX expressions in prose
      const inlineTokens: string[] = [];
      fixedLine = fixedLine.replace(/(?<!\$)\$(?!\$)([^$\n]{1,400}?)(?<!\$)\$(?!\$)/g, (m, inner) => {
        const idx = inlineTokens.length;
        inlineTokens.push(`$${repairMathSegment(inner, false)}$`);
        return `__MS_IL_${idx}__`;
      });
      if (/\\(?:mathbb|mathcal|in|subset|setminus|sqrt|infty|alpha|beta|gamma|delta|theta|lambda|mu|sigma|omega|phi|psi|pi)\b/.test(fixedLine)) {
        fixedLine = fixedLine
          .replace(/(?<!\$)(N_\{?\\infty\}?\([a-zA-Z]\)\s*=\s*\\max\([^)]+\)|N_2\([a-zA-Z]\)\s*=\s*\\sqrt\{[^{}]*\})(?!\$)/g, "$$$1$$")
          .replace(/([A-Za-z0-9_^{}'()\\-]+(?:\s*=\s*\\[a-zA-Z]+(?:\{[^{}]*\})*(?:\([^()]*\))?)?\s*\\(?:in|notin|subset|subseteq)\b\s*(?:\\(?:mathbb|mathcal)\{[A-Za-z]\}|[A-Za-z])(?:\^[*+0-9a-zA-Z])?)/g, "$$$1$$")
          .replace(/(?<!\$)(\\(?:mathbb|mathcal)\{[A-Za-z]\}'?)(?!\$)/g, "$$$1$$")
          .replace(/(?<!\$)(\\setminus)(?!\$)/g, "$$$1$$");
      }
      return fixedLine.replace(/__MS_IL_(\d+)__/g, (_, idx) => inlineTokens[Number(idx)] || "");
    })
    .join("\n");

  // Restore display math blocks
  out = out.replace(/__MS_DISPLAY_MATH_(\d+)__/g, (_, idx) => displayBlocks[Number(idx)] || "");

  // 6. Clean double backslashes accidentally created by over-escaping single commands in prose
  out = out.replace(/(?<!\\)\\\\(neq|leq|geq|le|ge|sqrt|frac|mathbb|times|cdot|alpha|beta|gamma|delta|theta|infty|sin|cos|tan|ln|log|lim|sum|int|vec|overrightarrow|left|right)\b/g, "\\$1");

  // 7. Restore fenced code blocks untouched
  out = out.replace(/__MS_CODE_FENCE_(\d+)__/g, (_, idx) => codeFences[Number(idx)] || "");

  return out;
}

/**
 * Shared HTML preparation for Moroccan Fiches Pédagogiques (online view & print view).
 * Repairs corrupted LaTeX, strips code backticks wrapping math, converts TeX accents/macros,
 * renders vector MathFigures, and safely translates Markdown bold/italic/bullets outside math delimiters.
 */
export function formatFicheHtmlText(content: string): string {
  if (!content) return "";

  const svgBlocks: string[] = [];
  let prepped = repairCorruptedLatex(content)
    .replace(/(?:<!--\s*)?\[\[(?:FIGURE_TRIGGER|FIGURE_REQUEST)\s*:\s*[\s\S]*?\]\](?:\s*-->)?/gi, "");
  // Render ```mathfigure``` blocks to crisp vector <figure><svg> and protect them + HTML tables/lists from <br> injection
  prepped = convertMathFigureBlocksToHtml(prepped)
    .replace(/<figure[\s\S]*?<\/figure>/g, (m) => {
      const idx = svgBlocks.length;
      svgBlocks.push(m);
      return `__MS_FICHE_SVG_${idx}__`;
    })
    .replace(/<(table|ul|ol)\b[\s\S]*?<\/\1>/gi, (m) => {
      const idx = svgBlocks.length;
      svgBlocks.push(m);
      return `__MS_FICHE_SVG_${idx}__`;
    });

  let text = prepped
    // Strip backticks around inline or display math: `$x$` -> $x$
    .replace(/`+(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)`+/g, "$1")
    // French TeX accents
    .replace(/\\'[Ee]/g, "é")
    .replace(/\\`[Ee]/g, "è")
    .replace(/\\\^[Ee]/g, "ê")
    .replace(/\\'[Aa]/g, "á")
    .replace(/\\`[Aa]/g, "à")
    .replace(/\\\^[Aa]/g, "â")
    .replace(/\\\^[Ii]/g, "î")
    .replace(/\\\^[Oo]/g, "ô")
    .replace(/\\`[Uu]/g, "ù")
    .replace(/\\\^[Uu]/g, "û")
    .replace(/\\c\{c\}/gi, "ç")
    // Common custom macros in Moroccan fiches
    .replace(/\\heading\{([^}]+)\}/g, '<strong class="text-blue-900 dark:text-blue-400 font-bold block mt-3 mb-1 text-sm uppercase tracking-wide">$1</strong>')
    .replace(/\\sub\{([^}]+)\}/g, '<strong class="text-primary font-bold inline-block mt-2 mb-1 mr-1">$1</strong>')
    .replace(/\\appli\{([^}]*)\}/g, '<strong class="text-emerald-700 dark:text-emerald-400 font-bold block mt-3 mb-1">Application $1</strong>')
    // Text formatting macros
    .replace(/\\textbf\{([^}]+)\}/g, "<strong>$1</strong>")
    .replace(/\\textit\{([^}]+)\}/g, "<em>$1</em>")
    .replace(/\\underline\{([^}]+)\}/g, "<u>$1</u>")
    // Spacing
    .replace(/\\(smallskip|medskip|bigskip)/g, "<br>")
    // Center environment
    .replace(/\\begin\{center\}([\s\S]*?)\\end\{center\}/g, '<div class="text-center my-2">$1</div>')
    // Itemize & Enumerate environments
    .replace(/\\begin\{itemize\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{itemize\}/g, (_m, items) => {
      const lis = items.split("\\item").filter((s: string) => s.trim()).map((s: string) => `<li>${s.trim()}</li>`).join("");
      return `<ul class="list-disc pl-5 my-2 space-y-1">${lis}</ul>`;
    })
    .replace(/\\begin\{enumerate\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{enumerate\}/g, (_m, items) => {
      const lis = items.split("\\item").filter((s: string) => s.trim()).map((s: string) => `<li>${s.trim()}</li>`).join("");
      return `<ol class="list-decimal pl-5 my-2 space-y-1">${lis}</ol>`;
    })
    .replace(/\\item\s+/g, "<br>• ")
    .replace(/\\(noindent|leavevmode)/g, "");

  // Format Markdown bold, italic & bullets strictly OUTSIDE math delimiters
  const mathSegments: string[] = [];
  let maskedText = text.replace(
    /(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\))/g,
    (m) => {
      const idx = mathSegments.length;
      mathSegments.push(m);
      return `__MS_MATH_${idx}__`;
    }
  );
  maskedText = maskedText
    .replace(/\\quad/g, "&nbsp;&nbsp;")
    .replace(/\\qquad/g, "&nbsp;&nbsp;&nbsp;&nbsp;")
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(?<![*\w])\*([^*\n]+)\*(?![*\w])/g, "<em>$1</em>")
    .replace(/^\s*[-•]\s+/gm, "• ")
    .replace(/\n\n+/g, "<br><br>")
    .replace(/\n/g, "<br>");

  text = maskedText.replace(
    /__MS_MATH_(\d+)__/g,
    (_, idx) => mathSegments[Number(idx)] || ""
  );

  const restored = text.replace(/__MS_FICHE_SVG_(\d+)__/g, (_, idx) => svgBlocks[Number(idx)] || "");
  return restored.replace(
    /<div class="(fiche-fig-(?:row|grid-2))">([\s\S]*?)<\/div>/g,
    (_m, cls, inner) => `<div class="${cls}">${String(inner).replace(/(?:<br\s*\/?>|\s)+(?=<figure)|(?<=<\/figure>)(?:<br\s*\/?>|\s)+/gi, "")}</div>`
  );
}
