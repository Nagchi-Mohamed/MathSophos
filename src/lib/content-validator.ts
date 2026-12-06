/**
 * Content Validation & Ministerial Scope Guard System
 * Validates KaTeX/LaTeX syntax, detects AI artifacts, and enforces Moroccan MENPS program boundaries.
 */

import { repairCorruptedLatex } from "@/lib/latex-repair";

export interface ScopeValidationResult {
  isWithinScope: boolean;
  violations: string[];
}

export class ContentValidator {
  private static readonly REJECTION_PATTERNS = [
    /uéglin|teintze|Vivérification|cognatrice/i,
    /S_3\s*e\s*1|Slim\(.*?\)|SDf|equitimptique/i,
    /Extra-close branc|missing open brace/i,
    /Sx\d|S\d\s+Sx\d/,
    /\\ln\(ab\)\s*=\s*\\ln\(a\s*\+\s*b\)/,
    /\\to\s*\\\+\s*\\ln\(nx\)/,
    /Vrac\{/,
    /\\frac\{[^}]*$|\\lim_\{[^}]*$/,
    /\\frac\{5-\\frac\{5\+\\frac\{5\+8\}4/,
  ];

  private static readonly MATHEMATICAL_ERRORS = [
    /\\ln\([^)]*\s*\+\s*[^)]*\)\s*=\s*\\ln\([^)]*\)\s*\\cdot\s*\\ln\([^)]*\)/i,
    /\\ln\(ab\)\s*=\s*\\ln\(a\s*\+\s*b\)\\ln\(b\)/i,
    /\\log_a x = \\frac{\\ln x}{\\ln a\\ln b}/,
  ];

  static validateContent(content: string): {
    isValid: boolean;
    errors: string[];
    shouldReject: boolean;
  } {
    const errors: string[] = [];

    const hasRejectionPattern = this.REJECTION_PATTERNS.some((pattern) =>
      pattern.test(content)
    );
    if (hasRejectionPattern) {
      errors.push("Content contains forbidden nonsense text or patterns");
    }

    const hasMathErrors = this.MATHEMATICAL_ERRORS.some((pattern) =>
      pattern.test(content)
    );
    if (hasMathErrors) {
      errors.push("Content contains mathematically incorrect statements");
    }

    if (/\\latex\{/.test(content)) {
      errors.push("Content contains legacy \\latex{...} macro instead of $...$");
    }

    const latexErrors = this.validateLatexSyntax(content);
    errors.push(...latexErrors);

    const shouldReject = hasRejectionPattern || hasMathErrors || latexErrors.length > 8;

    return {
      isValid: errors.length === 0,
      errors,
      shouldReject,
    };
  }

  static validateLatexSyntax(content: string): string[] {
    const errors: string[] = [];

    const latexBlocks = content.match(/\$\$[\s\S]*?\$\$|\$[^$\n]+?\$/g) || [];
    latexBlocks.forEach((block, index) => {
      const openBraces = (block.match(/(?<!\\)\{/g) || []).length;
      const closeBraces = (block.match(/(?<!\\)\}/g) || []).length;

      if (openBraces !== closeBraces) {
        errors.push(`Unbalanced braces in LaTeX block ${index + 1}: ${block.substring(0, 50)}...`);
      }

      if (block.includes("\\frac{") && !block.includes("}{")) {
        // Check nested or single-token \frac if missing }{
        if (!/\\frac\{[^}]+\}\{/.test(block)) {
          errors.push(`Possible malformed \\frac in block ${index + 1}: ${block.substring(0, 50)}...`);
        }
      }
    });

    return errors;
  }

  /**
   * Validates that generated math content does not leak Hors-Programme concepts
   * for the specified Moroccan level and stream.
   */
  static validateScope(
    content: string,
    level: string,
    stream?: string | null
  ): ScopeValidationResult {
    const violations: string[] = [];
    // Remove lines that explicitly warn students that something is "hors-programme"
    const text = (content || "")
      .split("\n")
      .filter((line) => !/hors[- ]programme|ne\s+pas\s+utiliser|ne\s+rel[eè]ve\s+pas\s+du\s+programme/i.test(line))
      .join("\n");

    // Universal Lycée/Collège ban: Règle de L'Hôpital & Développements limités
    if (level !== "UNIVERSITY") {
      if (/r[eè]gle\s+de\s+l['’]?h[oô]pital/i.test(text)) {
        violations.push("Règle de L'Hôpital est hors-programme dans le secondaire marocain.");
      }
      if (/d[ée]veloppements?\s+limit[ée]s?/i.test(text)) {
        violations.push("Les développements limités sont hors-programme au lycée marocain.");
      }
    }

    // Collège checks
    if (level.startsWith("COLLEGE_")) {
      if (/\\lim_|d[ée]riv[ée]e|int[ée]grale|\\int_|logarithme|\\ln\s*\(|exponentielle|nombre\s+complexe/i.test(text)) {
        violations.push("Notions de lycée/supérieur détectées dans une leçon de Collège.");
      }
      if (level === "COLLEGE_1AC" && /th[ée]or[eè]me\s+de\s+pythagore|th[ée]or[eè]me\s+de\s+thal[eè]s|racine\s+carr[ée]e/i.test(text)) {
        violations.push("Pythagore, Thalès ou racines carrées sont hors-programme en 1AC.");
      }
    }

    // Tronc Commun checks
    if (level === "LYCEE_TC") {
      if (/d[ée]riv[ée]e\s+d['’]une\s+fonction|\\lim_\{|nombre\s+complexe|\\int_|logarithme\s+n[ée]p[ée]rien/i.test(text)) {
        violations.push("Limites, dérivées, intégrales, ln ou complexes sont hors-programme en Tronc Commun.");
      }
    }

    // 1BAC checks
    if (level === "LYCEE_1BAC") {
      if (/logarithme\s+n[ée]p[ée]rien|fonction\s+exponentielle|calcul\s+int[ée]gral|\\int_|nombre\s+complexe|th[ée]or[eè]me\s+de\s+rolle/i.test(text)) {
        violations.push("ln, exp, intégrales, complexes ou Rolle sont réservés à la 2ème Bac.");
      }
      if (stream === "SC_EXPERIMENTAL") {
        if (/th[ée]or[eè]me\s+de\s+b[ée]zout|th[ée]or[eè]me\s+de\s+gauss|congruence\s+modulo/i.test(text)) {
          violations.push("L'arithmétique dans Z / congruences est réservée aux Sciences Mathématiques.");
        }
      }
    }

    // 2BAC PC / SVT strict checks
    if (level === "LYCEE_2BAC" && (stream === "SC_PHYSIQUE" || stream === "SC_VIE_TERRE")) {
      if (/racines?\s+n-?i[eè]mes?\s+(?:d['’]un\s+(?:nombre\s+)?complexe|de\s+l['’]unit[ée])/i.test(text)) {
        violations.push("Les racines n-ièmes d'un nombre complexe sont STRICTEMENT hors-programme en 2BAC PC/SVT (réservées aux SM).");
      }
      if (/similitudes?\s+directes?/i.test(text)) {
        violations.push("Les similitudes directes sont hors-programme en 2BAC PC/SVT (réservées aux SM).");
      }
      if (/th[ée]or[eè]me\s+de\s+rolle|accroissements\s+finis|\bTAF\b|\bIAF\b/i.test(text)) {
        violations.push("Rolle, TAF et IAF sont hors-programme en 2BAC PC/SVT (réservés aux SM).");
      }
      if (/th[ée]or[eè]me\s+de\s+b[ée]zout|th[ée]or[eè]me\s+de\s+gauss|structures?\s+alg[ée]briques?|sous-groupes?|espaces?\s+vectoriels?/i.test(text)) {
        violations.push("Arithmétique (Bézout/Gauss), structures algébriques et espaces vectoriels sont hors-programme en 2BAC PC/SVT.");
      }
    }

    return {
      isWithinScope: violations.length === 0,
      violations,
    };
  }

  static sanitizeContent(content: string): { sanitized: string; wasModified: boolean } {
    let sanitized = content;
    let wasModified = false;

    // Convert legacy \latex{...} wrappers into $...$
    if (/\\latex\{/.test(sanitized)) {
      sanitized = sanitized.replace(/\\latex\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g, "$$$1$$");
      wasModified = true;
    }

    const garbagePatterns: [RegExp, string][] = [
      [/uéglin\(teintze\)/g, ""],
      [/Vivérification légale/g, ""],
      [/Établissement d'étude/g, ""],
      [/cognatrice/g, ""],
      [/S_3\s*e\s*1/g, ""],
      [/Slim\([^)]*\)/g, ""],
      [/SDf/g, ""],
      [/equitimptique/g, ""],
      [/Extra-close branc or missing open brace/g, ""],
      [/Sx\d/g, "x"],
      [/S\d\s+Sx\d/g, "Si x"],
      [/\\begin\{tabular\}/g, "\\begin{array}"],
      [/\\end\{tabular\}/g, "\\end{array}"],
    ];

    garbagePatterns.forEach(([pattern, replacement]) => {
      if (pattern.test(sanitized)) {
        sanitized = sanitized.replace(pattern, replacement);
        wasModified = true;
      }
    });

    if (/\\ln\(ab\)\s*=\s*\\ln\(a\s*\+\s*b\)/.test(sanitized)) {
      sanitized = sanitized.replace(
        /\\ln\(ab\)\s*=\s*\\ln\(a\s*\+\s*b\)\\ln\(b\)/g,
        "$\\ln(ab) = \\ln a + \\ln b$"
      );
      wasModified = true;
    }

    const repaired = repairCorruptedLatex(sanitized);
    if (repaired !== sanitized) {
      sanitized = repaired;
      wasModified = true;
    }

    return { sanitized, wasModified };
  }
}
