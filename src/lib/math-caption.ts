import katex from "katex";
import { FICHE_KATEX_MACROS } from "@/lib/katex-macros";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderBareMathTokenToHtml(token: string): string {
  // Handle nested C_{f^-1} / C_{f^{-1}} style expressions nicely
  const esc = (x: string) => escapeHtml(x);
  return token
    .replace(/\b(\w+)\^\{([^}]+)\}/g, (_m, base, sup) => `${esc(base)}<sup>${renderInlineSupSub(sup)}</sup>`)
    .replace(/\b(\w+)_\{([^}]+)\}/g, (_m, base, sub) => `${esc(base)}<sub>${renderInlineSupSub(sub)}</sub>`);
}

function renderInlineSupSub(raw: string): string {
  // Inside a superscript/subscript like "f^-1" or "n+1" or "-x"
  const escaped = escapeHtml(raw);
  return escaped
    .replace(/\^\{([^}]+)\}/g, (_m, g) => `<sup>${g}</sup>`)
    .replace(/\^(\([^)]+\)|-?\d+|[a-zA-Z])/g, (_m, g) => `<sup>${String(g).replace(/^\((.*)\)$/, "$1")}</sup>`)
    .replace(/_\{([^}]+)\}/g, (_m, g) => `<sub>${g}</sub>`)
    .replace(/_([a-zA-Z0-9]+)/g, (_m, g) => `<sub>${g}</sub>`);
}

function formatPlainTextMathToHtml(plain: string): string {
  // First protect & render bare LaTeX commands (e.g. (\Delta), \pi, \vec{u}, \frac{a}{b}) via KaTeX
  const katexChunks: string[] = [];
  const stash = (html: string) => {
    const idx = katexChunks.length;
    katexChunks.push(html);
    return `\uE000${idx}\uE001`;
  };

  let s = plain.replace(
    /\\(?:dfrac|frac)\{[^{}]*\}\{[^{}]*\}|\\sqrt(?:\[[^\]]*\])?\{[^{}]*\}|\\(?:overrightarrow|vec|hat|widehat|overline|bar|mathbb|mathcal|text|mathrm|mathbf)\{[^{}]*\}|\\(?:Delta|Omega|Gamma|Sigma|Lambda|Theta|Phi|Psi|alpha|beta|gamma|delta|epsilon|varepsilon|theta|lambda|mu|pi|rho|sigma|varphi|phi|omega|infty|leq|geq|neq|approx|equiv|implies|iff|Rightarrow|Leftrightarrow|rightarrow|to|times|cdot|perp|parallel|in|notin|subset|cup|cap|pm|mp)(?![a-zA-Z])/g,
    (cmd) => {
      try {
        return stash(
          katex.renderToString(cmd, {
            displayMode: false,
            throwOnError: false,
            strict: false,
            macros: FICHE_KATEX_MACROS,
          })
        );
      } catch {
        return cmd;
      }
    }
  );

  // Friendly plain-text math notation normalization before HTML escaping (handles nested sqrt(x+sqrt(x)))
  for (let p = 0; p < 2; p++) {
    s = s.replace(/\bsqrt\(([^()]*(?:\([^()]*\)[^()]*)*)\)/gi, "√($1)");
  }
  s = s
    .replace(/\b([A-Za-z0-9]+)_prime\b/g, "$1'")
    .replace(/>=/g, "≥")
    .replace(/<=/g, "≤")
    .replace(/\+inf(?![a-zA-Z])/gi, "+∞")
    .replace(/-inf(?![a-zA-Z])/gi, "-∞")
    .replace(/(?<=[0-9a-zA-Z)])\s*\*\s*(?=[0-9a-zA-Z(])/g, "·");

  // Tokenize superscripts/subscripts & render with real <sup>/<sub> tags while escaping all text
  const tokenRe =
    /\^\{([^}]+)\}|\^\(([^()]+)\)|\^(-?\d+|[a-zA-Z])|_\{([^}]+)\}|(?<=[a-zA-Z0-9)])_([a-zA-Z0-9]{1,3})(?![a-zA-Z0-9_])/g;

  let out = "";
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(s)) !== null) {
    if (m.index > last) {
      out += escapeHtml(s.slice(last, m.index));
    }
    if (m[1] !== undefined) {
      out += `<sup>${renderInlineSupSub(m[1])}</sup>`;
    } else if (m[2] !== undefined) {
      out += `<sup>${renderInlineSupSub(m[2])}</sup>`;
    } else if (m[3] !== undefined) {
      out += `<sup>${escapeHtml(m[3])}</sup>`;
    } else if (m[4] !== undefined) {
      out += `<sub>${renderInlineSupSub(m[4])}</sub>`;
    } else if (m[5] !== undefined) {
      out += `<sub>${escapeHtml(m[5])}</sub>`;
    }
    last = m.index + m[0].length;
  }
  if (last < s.length) {
    out += escapeHtml(s.slice(last));
  }

  // Note: restore stashed KaTeX chunks (their sentinel chars were left untouched by escapeHtml)
  return out.replace(/\uE000(\d+)\uE001/g, (_, idx) => katexChunks[Number(idx)] || "");
}

/**
 * Renders a math figure caption into rich HTML using KaTeX for `$...$`/`$$...$$`/`\[...\]`/`\(...\)`
 * and bare LaTeX commands, plus crisp `<sup>`/`<sub>` and Unicode symbols for plain-text math
 * like `e^x`, `e^(-x)`, `f^{-1}(x)`, `C_{f^-1}`, `u_{n+1}`, `sqrt(R^2 - d^2)`.
 */
export function renderMathCaptionHtml(caption: string): string {
  if (!caption) return "";
  const re = /\$\$([\s\S]*?)\$\$|\\\[([\s\S]*?)\\\]|\$([^$\n]+?)\$|\\\(([\s\S]*?)\\\)/g;
  let out = "";
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(caption)) !== null) {
    if (m.index > last) {
      out += formatPlainTextMathToHtml(caption.slice(last, m.index));
    }
    const expr = (m[1] ?? m[2] ?? m[3] ?? m[4] ?? "").trim();
    const isDisplay = m[1] !== undefined || m[2] !== undefined;
    if (!expr) {
      out += escapeHtml(m[0]);
    } else {
      try {
        out += katex.renderToString(expr, {
          displayMode: isDisplay,
          throwOnError: false,
          strict: false,
          macros: FICHE_KATEX_MACROS,
        });
      } catch {
        out += escapeHtml(m[0]);
      }
    }
    last = m.index + m[0].length;
  }
  if (last < caption.length) {
    out += formatPlainTextMathToHtml(caption.slice(last));
  }
  return out;
}

// Keep unused helper referenced cleanly if needed
void renderBareMathTokenToHtml;
