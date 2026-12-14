import katex from "katex";
import { FICHE_KATEX_MACROS } from "../src/lib/katex-macros";
import {
  renderMathFigureSvg,
  tryParseMathFigureSpec,
  validateMathFigureSpec,
} from "../src/lib/math-figure-svg";
import { latexPreprocessor } from "../src/lib/latex-preprocessor";
import { formatFicheHtmlText } from "../src/lib/latex-repair";
import type { FicheSeedRecord } from "../prisma/data/fiches-3ac-s1";

export interface ValidationIssue {
  fiche: string;
  location: string;
  kind: "mathfigure" | "katex" | "structure";
  message: string;
}

export function validateTextBlock(
  rawText: string,
  ficheTitle: string,
  location: string
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!rawText) return issues;

  // 1. Validate every ```mathfigure ... ``` block
  const figRegex = /```(?:mathfigure|figure)\s*\r?\n([\s\S]*?)```/gi;
  let m: RegExpExecArray | null;
  let figIdx = 0;
  while ((m = figRegex.exec(rawText)) !== null) {
    figIdx++;
    const body = m[1];
    const spec = tryParseMathFigureSpec(body);
    if (!spec) {
      issues.push({
        fiche: ficheTitle,
        location: `${location} [fig #${figIdx}]`,
        kind: "mathfigure",
        message: "JSON mathfigure invalide",
      });
      continue;
    }
    const check = validateMathFigureSpec(spec, rawText);
    if (!check.valid) {
      issues.push({
        fiche: ficheTitle,
        location: `${location} [fig #${figIdx}]`,
        kind: "mathfigure",
        message: check.issues.join(" ; "),
      });
    }
    const svg = renderMathFigureSvg(spec);
    if (!svg || !svg.includes("<svg")) {
      issues.push({
        fiche: ficheTitle,
        location: `${location} [fig #${figIdx}]`,
        kind: "mathfigure",
        message: "Le rendu SVG a retourné vide",
      });
    }
  }

  // 2. Run formatFicheHtmlText + normalizeLatex (same pipeline as browser),
  //    then strip <figure>...</figure> and validate every $...$ / $$...$$ with strict KaTeX!
  const formatted = formatFicheHtmlText(rawText);
  const normalized = latexPreprocessor
    .normalizeLatex(formatted)
    .replace(/<figure[\s\S]*?<\/figure>/gi, "");

  // Also check balanced single $ outside $$...$$
  const withoutDisplay = normalized.replace(/\$\$[\s\S]*?\$\$/g, "");
  const singleDollars = (withoutDisplay.match(/(?<!\\)\$/g) || []).length;
  if (singleDollars % 2 !== 0) {
    issues.push({
      fiche: ficheTitle,
      location,
      kind: "katex",
      message: `Délimiteurs $ impairs (${singleDollars}) dans: ${withoutDisplay.slice(0, 120)}...`,
    });
  }

  const mathRe = /\$\$([\s\S]*?)\$\$|\$([^$\n]+?)\$/g;
  let mm: RegExpExecArray | null;
  while ((mm = mathRe.exec(normalized)) !== null) {
    const isDisplay = mm[1] !== undefined;
    const expr = (mm[1] ?? mm[2] ?? "").trim();
    if (!expr) continue;
    try {
      katex.renderToString(expr, {
        displayMode: isDisplay,
        throwOnError: true,
        strict: false,
        macros: FICHE_KATEX_MACROS,
      });
    } catch (err: any) {
      issues.push({
        fiche: ficheTitle,
        location,
        kind: "katex",
        message: `KaTeX error on "${expr}": ${err?.message || err}`,
      });
    }
  }

  return issues;
}

export function validateFicheRecord(fiche: FicheSeedRecord): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const label = `${fiche.gradeLevel} | ${fiche.stream} | ${fiche.lessonTitle}`;

  issues.push(
    ...validateTextBlock(fiche.lessonTitle, label, "lessonTitle"),
    ...validateTextBlock(fiche.capacities, label, "capacities"),
    ...validateTextBlock(fiche.programContents, label, "programContents"),
    ...validateTextBlock(fiche.pedagogicalGuidelines, label, "pedagogicalGuidelines"),
    ...validateTextBlock(fiche.prerequisites, label, "prerequisites"),
    ...validateTextBlock(fiche.extensions, label, "extensions")
  );

  if (!Array.isArray(fiche.content) || fiche.content.length === 0) {
    issues.push({
      fiche: label,
      location: "content",
      kind: "structure",
      message: "Aucune séance définie",
    });
    return issues;
  }

  fiche.content.forEach((s, idx) => {
    const sLoc = `session[${idx}] (${s.title})`;
    if (s.kind === "exercices") {
      (s.exercicesRows || []).forEach((r, rIdx) => {
        issues.push(
          ...validateTextBlock(r.apprenant, label, `${sLoc}.exercicesRows[${rIdx}].apprenant`),
          ...validateTextBlock(r.enseignant, label, `${sLoc}.exercicesRows[${rIdx}].enseignant`)
        );
      });
    } else {
      (s.planification || []).forEach((p, pIdx) => {
        issues.push(
          ...validateTextBlock(p.apprenant, label, `${sLoc}.planif[${pIdx}].apprenant`),
          ...validateTextBlock(p.enseignant, label, `${sLoc}.planif[${pIdx}].enseignant`)
        );
      });
      issues.push(
        ...validateTextBlock(s.tissageEvaluation || "", label, `${sLoc}.tissageEvaluation`),
        ...validateTextBlock(s.cours || "", label, `${sLoc}.cours`),
        ...validateTextBlock(s.notes || "", label, `${sLoc}.notes`)
      );
      if (s.continuation) {
        issues.push(
          ...validateTextBlock(s.continuation.tissageEvaluation || "", label, `${sLoc}.continuation.tissageEvaluation`),
          ...validateTextBlock(s.continuation.cours || "", label, `${sLoc}.continuation.cours`),
          ...validateTextBlock(s.continuation.notes || "", label, `${sLoc}.continuation.notes`)
        );
      }
      if (Array.isArray(s.continuations)) {
        s.continuations.forEach((cont, cIdx) => {
          issues.push(
            ...validateTextBlock(cont.tissageEvaluation || "", label, `${sLoc}.continuations[${cIdx}].tissageEvaluation`),
            ...validateTextBlock(cont.cours || "", label, `${sLoc}.continuations[${cIdx}].cours`),
            ...validateTextBlock(cont.notes || "", label, `${sLoc}.continuations[${cIdx}].notes`)
          );
        });
      }
    }
  });

  return issues;
}
