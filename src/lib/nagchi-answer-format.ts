/**
 * Ensures <div class="nagchi-answer"> blocks are surrounded by blank lines
 * outside fenced code blocks so CommonMark (remark / react-markdown) always
 * parses inner Markdown and KaTeX ($...$ / $$...$$) instead of treating the
 * block as raw HTML.
 */
export function normalizeNagchiAnswerBlocks(content: string): string {
  if (!content || !content.includes("nagchi-answer")) return content;

  const parts = content.split(/(```[\s\S]*?```)/g);
  return parts
    .map((part, index) => {
      // Odd indices are fenced code blocks — leave untouched
      if (index % 2 === 1) return part;

      const lines = part.split(/\r?\n/);
      const out: string[] = [];
      let answerDepth = 0;

      for (const line of lines) {
        const isOpen = /<div\s+class\s*=\s*["'][^"']*\bnagchi-answer\b[^"']*["']\s*>/i.test(line);
        const isClose = /<\/div\s*>/i.test(line);

        if (isOpen && !isClose) {
          // Handle inline content after the opening tag on the same line
          const openMatch = line.match(/^(.*?)(<div\s+class\s*=\s*["'][^"']*\bnagchi-answer\b[^"']*["']\s*>)(.*)$/i);
          if (openMatch) {
            const [, before, openTag, after] = openMatch;
            if (before.trim()) out.push(before.trimEnd(), "");
            else if (out.length > 0 && out[out.length - 1] !== "") out.push("");
            out.push(openTag, "");
            if (after.trim()) out.push(after.trimStart());
            answerDepth += 1;
            continue;
          }
        }

        if (isOpen && isClose) {
          const bothMatch = line.match(
            /^(.*?)(<div\s+class\s*=\s*["'][^"']*\bnagchi-answer\b[^"']*["']\s*>)([\s\S]*?)(<\/div\s*>)(.*)$/i
          );
          if (bothMatch) {
            const [, before, openTag, inner, closeTag, after] = bothMatch;
            if (before.trim()) out.push(before.trimEnd(), "");
            else if (out.length > 0 && out[out.length - 1] !== "") out.push("");
            out.push(openTag, "");
            if (inner.trim()) out.push(inner.trim(), "");
            out.push(closeTag, "");
            if (after.trim()) out.push(after.trimStart());
            continue;
          }
        }

        if (isClose && answerDepth > 0) {
          const closeMatch = line.match(/^(.*?)(<\/div\s*>)(.*)$/i);
          if (closeMatch) {
            const [, before, closeTag, after] = closeMatch;
            if (before.trim()) out.push(before.trimEnd(), "");
            else if (out.length > 0 && out[out.length - 1] !== "") out.push("");
            out.push(closeTag, "");
            if (after.trim()) out.push(after.trimStart());
            answerDepth -= 1;
            continue;
          }
        }

        out.push(line);
      }

      return out.join("\n").replace(/\n{3,}/g, "\n\n");
    })
    .join("");
}
