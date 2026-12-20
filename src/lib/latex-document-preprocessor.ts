/**
 * LaTeX Document Command Preprocessor
 *
 * Converts common LaTeX document structure commands to Markdown equivalents
 * ONLY outside math mode ($...$, $$...$$, \[...\], \(...\)) and fenced code blocks,
 * so commands like \textbf{...}, \textit{...}, \underline{...}, and \\ inside
 * \begin{array}...\end{array} or display equations are NEVER corrupted.
 */

const PROTECTED_SEGMENT_RE =
  /(```[\s\S]*?```|\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\\begin\{(?:array|tabular|matrix|pmatrix|bmatrix|vmatrix|cases|aligned|align\*?|gather\*?|equation\*?)\}[\s\S]*?\\end\{(?:array|tabular|matrix|pmatrix|bmatrix|vmatrix|cases|aligned|align\*?|gather\*?|equation\*?)\}|\$(?:\\.|[^$\\\n])+?\$)/g;

export class LatexDocumentPreprocessor {
  /**
   * Convert LaTeX document commands to Markdown while preserving all math & code blocks intact.
   */
  static convertToMarkdown(content: string): string {
    if (!content) return "";

    const parts = content.split(PROTECTED_SEGMENT_RE);
    return parts
      .map((part, index) => {
        // Odd indices are protected (code blocks, math blocks, LaTeX math environments)
        if (index % 2 === 1) return part;

        let processed = part;
        processed = this.convertItemize(processed);
        processed = this.convertEnumerate(processed);
        processed = this.convertTextBold(processed);
        processed = this.convertTextItalic(processed);
        processed = this.convertUnderline(processed);
        processed = this.convertSection(processed);
        processed = this.convertSubsection(processed);
        processed = this.convertSubsubsection(processed);
        processed = processed.replace(/\\\\/g, "<br/>");
        return processed;
      })
      .join("");
  }

  private static convertItemize(content: string): string {
    const itemizeRegex = /\\begin\{itemize\}([\s\S]*?)\\end\{itemize\}/g;
    return content.replace(itemizeRegex, (_, itemsContent) => {
      const items = itemsContent
        .split(/\\item\s+/)
        .filter((item: string) => item.trim());
      return "\n" + items.map((item: string) => `- ${item.trim()}`).join("\n") + "\n";
    });
  }

  private static convertEnumerate(content: string): string {
    const enumerateRegex = /\\begin\{enumerate\}([\s\S]*?)\\end\{enumerate\}/g;
    return content.replace(enumerateRegex, (_, itemsContent) => {
      const items = itemsContent
        .split(/\\item\s+/)
        .filter((item: string) => item.trim());
      return (
        "\n" +
        items
          .map((item: string, index: number) => `${index + 1}. ${item.trim()}`)
          .join("\n") +
        "\n"
      );
    });
  }

  private static convertTextBold(content: string): string {
    return content.replace(/\\textbf\{([^}]+)\}/g, "**$1**");
  }

  private static convertTextItalic(content: string): string {
    return content.replace(/\\textit\{([^}]+)\}/g, "*$1*");
  }

  private static convertUnderline(content: string): string {
    return content.replace(/\\underline\{([^}]+)\}/g, "<u>$1</u>");
  }

  private static convertSection(content: string): string {
    return content.replace(/\\section\{([^}]+)\}/g, "\n## $1\n");
  }

  private static convertSubsection(content: string): string {
    return content.replace(/\\subsection\{([^}]+)\}/g, "\n### $1\n");
  }

  private static convertSubsubsection(content: string): string {
    return content.replace(/\\subsubsection\{([^}]+)\}/g, "\n#### $1\n");
  }
}

export const latexDocumentPreprocessor = LatexDocumentPreprocessor;
