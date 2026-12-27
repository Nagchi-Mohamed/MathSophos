import { repairCorruptedLatex } from "@/lib/latex-repair";

// Node.js / Browser LaTeX Preprocessor
export const latexPreprocessor = {
  /**
   * Convert \begin{tabular} to \begin{array} for KaTeX compatibility
   * KaTeX doesn't support tabular, but array works well for mathematical tables
   */
  convertTabularToArray: (content: string) => {
    return content
      .replace(/\\begin{tabular}(\{[^}]*\})?/g, (_, alignment) => {
        return `\\begin{array}${alignment || "{c}"}`;
      })
      .replace(/\\end{tabular}/g, "\\end{array}");
  },

  normalizeDelimiters: (content: string) => {
    // Convert various LaTeX delimiters to standard $...$ / $$...$$ KaTeX format
    // Protect fenced code blocks so JSON mathfigures are never modified
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts
      .map((part, idx) => {
        if (idx % 2 === 1) return part;

        let normalized = part
          .replace(/\\\[/g, "$$")
          .replace(/\\\]/g, "$$")
          .replace(/\\\(/g, "$")
          .replace(/\\\)/g, "$")
          .replace(/\\begin{equation\*?}/g, "$$")
          .replace(/\\end{equation\*?}/g, "$$")
          // Precise fixes for common rendering artifacts
          .replace(/qeq1/g, "q \\neq 1")
          .replace(/q\\neq1/g, "q \\neq 1")
          .replace(/\(où\s*qeq1\)/g, "(où $q \\neq 1$)")
          .replace(/\\neq\s*1/g, "\\neq 1");

        // Convert tabular to array for KaTeX compatibility
        normalized = repairCorruptedLatex(
          latexPreprocessor.convertTabularToArray(normalized)
        );

        // Prevent accidental 4-space indented Markdown code blocks on math/question lines
        normalized = normalized.replace(/^[ ]{4,}(?=(?:\$\$|\$|[a-zA-Z0-9*•-]))/gm, "");

        // Promote inline `$\begin{array}...\end{array}$` to display `$$\n...\n$$` so variation/sign
        // tables always render as centered standalone cards instead of sticking beside prose.
        normalized = normalized.replace(
          /(?<!\$)\$(?!\$)([^$]*?\\begin\{array\}[\s\S]*?\\end\{array\}[^$]*?)(?<!\$)\$(?!\$)/g,
          (_m, inner) => `\n\n$$\n${String(inner).replace(/^\r?\n+|\r?\n+$/g, "").trim()}\n$$\n\n`
        );

        // Ensure `$$...$$` blocks have opening/closing $$ on their own lines,
        // because remark-math breaks display math or drops metadata when text shares the $$ line.
        normalized = normalized.replace(/^[ \t]*\$\$([\s\S]*?)\$\$[ \t]*(\.?)[ \t]*(\*\([^)\n]*pts?[^)\n]*\)\*)?[ \t]*$/gm, (_m, inner, _dot, pts) => {
          const trimmed = String(inner).replace(/^\r?\n+|\r?\n+$/g, "").trim();
          return pts ? `\n\n$$\n${trimmed}\n$$\n\n${pts}` : `\n\n$$\n${trimmed}\n$$\n\n`;
        });
        normalized = normalized.replace(/\$\$([\s\S]*?)\$\$/g, (match, inner) => {
          if (!inner.includes("\n") && !inner.includes("\r") && !inner.includes("\\begin{array}")) return match;
          const trimmed = inner.replace(/^\r?\n+|\r?\n+$/g, "").trim();
          return `\n\n$$\n${trimmed}\n$$\n\n`;
        });
        normalized = normalized.replace(/\n\n[ \t]+(?=(?:\d+[.)]|[a-h]\)|Partie\b|\*\*))/gi, "\n\n");
        normalized = normalized.replace(/\n{3,}/g, "\n\n");

        return normalized;
      })
      .join("");
  },

  wrapDisplayMath: (content: string) => {
    return content.replace(/\$\$([\s\S]*?)\$\$/g, (_match, inner) => `\n\n$$\n${String(inner).trim()}\n$$\n\n`);
  },

  escapeHTML: (content: string) => {
    return content
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  },

  /**
   * Wrap standalone LaTeX commands in delimiters outside math mode, code blocks, SVG, and raw LaTeX envs.
   */
  wrapStandaloneLatexCommands: (content: string) => {
    const latexCommands = [
      // Math symbols
      "\\\\mathbb", "\\\\mathcal", "\\\\mathfrak", "\\\\mathbf", "\\\\mathrm",
      // Greek letters
      "\\\\alpha", "\\\\beta", "\\\\gamma", "\\\\delta", "\\\\epsilon", "\\\\zeta", "\\\\eta", "\\\\theta",
      "\\\\iota", "\\\\kappa", "\\\\lambda", "\\\\mu", "\\\\nu", "\\\\xi", "\\\\pi", "\\\\rho",
      "\\\\sigma", "\\\\tau", "\\\\upsilon", "\\\\phi", "\\\\chi", "\\\\psi", "\\\\omega",
      "\\\\Gamma", "\\\\Delta", "\\\\Theta", "\\\\Lambda", "\\\\Xi", "\\\\Pi", "\\\\Sigma",
      "\\\\Upsilon", "\\\\Phi", "\\\\Psi", "\\\\Omega",
      // Relations and operators
      "\\\\in", "\\\\notin", "\\\\subset", "\\\\subseteq", "\\\\supset", "\\\\supseteq",
      "\\\\cup", "\\\\cap", "\\\\setminus", "\\\\emptyset", "\\\\infty",
      "\\\\leq", "\\\\geq", "\\\\neq", "\\\\approx", "\\\\equiv", "\\\\sim",
      "\\\\times", "\\\\div", "\\\\pm", "\\\\mp", "\\\\cdot", "\\\\circ",
      "\\\\mid", "\\\\nmid", "\\\\parallel", "\\\\perp",
      // Functions
      "\\\\sin", "\\\\cos", "\\\\tan", "\\\\cot", "\\\\sec", "\\\\csc",
      "\\\\arcsin", "\\\\arccos", "\\\\arctan",
      "\\\\sinh", "\\\\cosh", "\\\\tanh",
      "\\\\log", "\\\\ln", "\\\\exp",
      "\\\\lim", "\\\\sup", "\\\\inf", "\\\\max", "\\\\min",
      "\\\\sum", "\\\\prod", "\\\\int", "\\\\oint",
      // Arrows
      "\\\\rightarrow", "\\\\leftarrow", "\\\\leftrightarrow",
      "\\\\Rightarrow", "\\\\Leftarrow", "\\\\Leftrightarrow",
      "\\\\implies", "\\\\iff",
      // Others (including \dfrac, \overrightarrow, \widehat)
      "\\\\dfrac", "\\\\frac", "\\\\sqrt", "\\\\overline", "\\\\underline",
      "\\\\overrightarrow", "\\\\widehat", "\\\\vec", "\\\\hat", "\\\\tilde", "\\\\bar",
    ];

    // Capture full 1-arg or 2-arg LaTeX commands (so \frac{\pi}{2} stays intact)
    const commandPattern = new RegExp(
      `(${latexCommands.join("|")})(?![a-zA-Z])(?:\\[[^\\]]*\\])?(?:\\{[^{}]*\\}(?:\\{[^{}]*\\})?|\\s+[a-zA-Z0-9]+)?`,
      "g"
    );

    // Protect fenced code blocks, SVGs, HTML tags, existing math, and raw LaTeX environments
    const protectedRegex =
      /(```[\s\S]*?```|<svg\b[\s\S]*?<\/svg>|\$\$[\s\S]*?\$\$|\$[^$\n]+?\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\\begin\{(?:array|tabular|matrix|pmatrix|bmatrix|vmatrix|cases|aligned|align\*?|gather\*?|equation\*?)\}[\s\S]*?\\end\{(?:array|tabular|matrix|pmatrix|bmatrix|vmatrix|cases|aligned|align\*?|gather\*?|equation\*?)\}|<[^>]+>)/g;

    const parts: string[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = protectedRegex.exec(content)) !== null) {
      const textBefore = content.substring(lastIndex, match.index);
      if (textBefore) {
        parts.push(textBefore.replace(commandPattern, "$$$&$$"));
      }
      parts.push(match[0]);
      lastIndex = match.index + match[0].length;
    }

    const remainingText = content.substring(lastIndex);
    if (remainingText) {
      parts.push(remainingText.replace(commandPattern, "$$$&$$"));
    }

    return parts.join("");
  },

  normalizeLatex: (content: string) => {
    let normalized = latexPreprocessor.wrapStandaloneLatexCommands(content);
    normalized = latexPreprocessor.normalizeDelimiters(normalized);
    return normalized;
  },
};
