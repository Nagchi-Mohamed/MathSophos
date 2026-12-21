import { tryParseMathFigureSpec, validateMathFigureSpec } from "@/lib/math-figure-svg";

/**
 * Markdown conversion utilities — Produces TextbookReader-compatible Markdown with KaTeX math.
 */

const normalizeNewlines = (text: string): string => {
  if (!text) return text;
  return text
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\n{3,}/g, "\n\n");
};

export function formatMathFigureFence(fig: any): string {
  if (!fig) return "";
  if (typeof fig === "object" && typeof fig.description === "string" && !fig.points && !fig.constructions && !fig.ggbCommands && !fig.functions) {
    return `\n[[FIGURE_TRIGGER:${JSON.stringify(fig)}]]\n\n`;
  }
  const raw = typeof fig === "string" ? fig : JSON.stringify(fig);
  const spec = tryParseMathFigureSpec(raw);
  if (!spec) return "";
  const check = validateMathFigureSpec(spec);
  if (!check.valid) return "";
  return `\n\`\`\`mathfigure\n${JSON.stringify(spec)}\n\`\`\`\n\n`;
}

/**
 * Convert AI-generated lesson JSON to structured Textbook Markdown format.
 * Uses `### Définition`, `### Théorème`, `### Exemple`, `### Méthode`, `### Remarque`, `### Attention`
 * so `textbook-adapter.ts` renders rich interactive textbook blocks.
 */
export function convertLessonJsonToMarkdown(lessonData: any, header?: string): string {
  const lesson = lessonData.lesson || lessonData;
  let markdown = header || "";

  // Objectives (Capacités attendues) — parsed by textbook-adapter into the Objectives banner
  const objectives = lesson.objectives || lesson.capacities;
  if (Array.isArray(objectives) && objectives.length > 0) {
    markdown += `## Objectifs d'apprentissage\n\n`;
    objectives.forEach((obj: string) => {
      markdown += `- ${normalizeNewlines(String(obj)).trim()}\n`;
    });
    markdown += `\n`;
  }

  // Prerequisites — parsed by textbook-adapter into the Prerequisites banner
  if (Array.isArray(lesson.prerequisites) && lesson.prerequisites.length > 0) {
    markdown += `## Prérequis\n\n`;
    lesson.prerequisites.forEach((pre: string) => {
      markdown += `- ${normalizeNewlines(String(pre)).trim()}\n`;
    });
    markdown += `\n`;
  }

  let sectionCount = 0;

  // 1. Introduction & Situation-problème / Activité préparatoire
  const activity = lesson.preparatoryActivity || lesson.activite;
  if (lesson.introduction || activity) {
    sectionCount++;
    markdown += `## ${sectionCount}. Introduction et Activité d'approche\n\n`;
    if (lesson.introduction) {
      markdown += `${normalizeNewlines(lesson.introduction)}\n\n`;
    }
    if (activity) {
      const actTitle = activity.title || "Situation-problème et Activité préparatoire";
      markdown += `### Exemple ${sectionCount}.1 : ${actTitle}\n\n`;
      if (activity.problem || activity.statement) {
        markdown += `_Problème :_ ${normalizeNewlines(activity.problem || activity.statement)}\n\n`;
      }
      if (activity.figure) {
        markdown += formatMathFigureFence(activity.figure);
      }
      if (activity.solution || activity.synthesis) {
        markdown += `_Solution :_\n\n${normalizeNewlines(activity.solution || activity.synthesis)}\n\n`;
      }
    }
  }

  // Optional top-level visual figures array
  if (Array.isArray(lesson.figures) && lesson.figures.length > 0) {
    lesson.figures.forEach((fig: any) => {
      markdown += formatMathFigureFence(fig);
    });
  }

  // 2. Definitions
  if (Array.isArray(lesson.definitions) && lesson.definitions.length > 0) {
    sectionCount++;
    markdown += `## ${sectionCount}. Définitions et Notions Fondamentales\n\n`;
    lesson.definitions.forEach((def: any, idx: number) => {
      const term = def.term || `Notion ${idx + 1}`;
      markdown += `### Définition ${sectionCount}.${idx + 1} : ${term}\n\n`;
      markdown += `${normalizeNewlines(def.definition || "")}\n\n`;
      if (def.figure) {
        markdown += formatMathFigureFence(def.figure);
      }
      if (def.example) {
        markdown += `### Exemple ${sectionCount}.${idx + 1} : Application directe\n\n`;
        markdown += `_Problème :_ ${normalizeNewlines(def.example)}\n\n`;
      }
    });
  }

  // 3. Theorems & Properties
  if (Array.isArray(lesson.theorems) && lesson.theorems.length > 0) {
    sectionCount++;
    markdown += `## ${sectionCount}. Théorèmes et Propriétés\n\n`;
    lesson.theorems.forEach((theorem: any, idx: number) => {
      const name = theorem.name || `Propriété ${idx + 1}`;
      const isTheorem = /th[ée]or[eè]me|lemme|corollaire/i.test(name);
      const label = isTheorem ? "Théorème" : "Propriété";
      markdown += `### ${label} ${sectionCount}.${idx + 1} : ${name}\n\n`;
      markdown += `${normalizeNewlines(theorem.statement || "")}\n\n`;
      if (theorem.figure) {
        markdown += formatMathFigureFence(theorem.figure);
      }
      if (theorem.proof) {
        markdown += `_Démonstration :_\n\n${normalizeNewlines(theorem.proof)}\n\n`;
      }
      if (theorem.application) {
        markdown += `### Exemple ${sectionCount}.${idx + 1} : Application — ${name}\n\n`;
        markdown += `_Problème :_ ${normalizeNewlines(theorem.application)}\n\n`;
      }
    });
  }

  // 4. Formulas & Methods
  const methods = lesson.methods || lesson.methodes;
  if (
    (Array.isArray(lesson.formulas) && lesson.formulas.length > 0) ||
    (Array.isArray(methods) && methods.length > 0)
  ) {
    sectionCount++;
    markdown += `## ${sectionCount}. Formules Clés et Méthodes\n\n`;
    if (Array.isArray(lesson.formulas)) {
      lesson.formulas.forEach((formula: any, idx: number) => {
        let cleanFormula = (formula.formula || "").trim();
        if (cleanFormula.startsWith("$$") && cleanFormula.endsWith("$$")) {
          cleanFormula = cleanFormula.slice(2, -2);
        } else if (cleanFormula.startsWith("$") && cleanFormula.endsWith("$")) {
          cleanFormula = cleanFormula.slice(1, -1);
        } else if (cleanFormula.startsWith("\\[") && cleanFormula.endsWith("\\]")) {
          cleanFormula = cleanFormula.slice(2, -2);
        }
        markdown += `### Propriété ${sectionCount}.${idx + 1} : Formule essentielle\n\n`;
        markdown += `$$${cleanFormula}$$\n\n`;
        if (formula.explanation) {
          markdown += `${normalizeNewlines(formula.explanation)}\n\n`;
        }
        if (formula.variables) {
          const rawVars = normalizeNewlines(String(formula.variables)).trim();
          const hasLatex = /\\(?:in|notin|mathcal|mathbb|text|sqrt|frac|alpha|beta|gamma|delta|theta|lambda|mu|sigma|omega|phi|psi|pi|le|ge|leq|geq|neq|subset)\b/.test(rawVars);
          const safeVars = hasLatex && !rawVars.includes("$")
            ? `$${rawVars.replace(/\\text\{\s*ou\s*\}/gi, "$ ou $").replace(/\\text\{\s*et\s*\}/gi, "$ et $")}$`.replace(/\$\s*\$/g, "")
            : rawVars;
          markdown += `_Variables :_ ${safeVars}\n\n`;
        }
      });
    }
    if (Array.isArray(methods)) {
      methods.forEach((m: any) => {
        markdown += `### Méthode : ${m.title || "Démarche méthodologique"}\n\n`;
        if (Array.isArray(m.steps)) {
          m.steps.forEach((s: string, i: number) => {
            markdown += `${i + 1}. ${normalizeNewlines(s)}\n`;
          });
          markdown += `\n`;
        } else if (m.content) {
          markdown += `${normalizeNewlines(m.content)}\n\n`;
        }
      });
    }
  }

  // 5. Generic sections (if audit returned sections[])
  if (Array.isArray(lesson.sections) && lesson.sections.length > 0) {
    lesson.sections.forEach((sec: any) => {
      sectionCount++;
      markdown += `## ${sectionCount}. ${sec.title || "Approfondissement"}\n\n`;
      markdown += `${normalizeNewlines(sec.content || "")}\n\n`;
    });
  }

  // 6. Examples
  if (Array.isArray(lesson.examples) && lesson.examples.length > 0) {
    sectionCount++;
    markdown += `## ${sectionCount}. Exemples d'Application Résolus\n\n`;
    lesson.examples.forEach((example: any, index: number) => {
      markdown += `### Exemple ${sectionCount}.${index + 1} : ${example.title || `Exemple ${index + 1}`}\n\n`;
      if (example.problem) {
        markdown += `_Problème :_ ${normalizeNewlines(example.problem)}\n\n`;
      }
      if (example.figure) {
        markdown += formatMathFigureFence(example.figure);
      }
      if (example.solution) {
        markdown += `_Solution :_\n\n${normalizeNewlines(example.solution)}\n\n`;
      }
      if (example.explanation) {
        markdown += `### Méthode : Point clé de l'exemple ${index + 1}\n\n${normalizeNewlines(example.explanation)}\n\n`;
      }
    });
  }

  // 7. Exercises inside lesson
  if (Array.isArray(lesson.exercises) && lesson.exercises.length > 0) {
    sectionCount++;
    markdown += `## ${sectionCount}. Exercices d'Application\n\n`;
    lesson.exercises.forEach((exercise: any, index: number) => {
      markdown += `**Exercice ${index + 1}**\n\n`;
      markdown += `${normalizeNewlines(exercise.question || "")}\n\n`;
      if (exercise.figure) {
        markdown += formatMathFigureFence(exercise.figure);
      }
      if (Array.isArray(exercise.hints) && exercise.hints.length > 0) {
        markdown += `<details>\n<summary>Indices</summary>\n\n`;
        exercise.hints.forEach((hint: string) => {
          markdown += `- ${normalizeNewlines(hint)}\n`;
        });
        markdown += `\n</details>\n\n`;
      }
      const sol = exercise.solution || exercise.answer;
      if (sol) {
        markdown += `<details>\n<summary>Solution</summary>\n\n${normalizeNewlines(sol)}\n\n</details>\n\n`;
      }
      markdown += `---\n\n`;
    });
  }

  // 8. Common Mistakes & Remarks
  if (Array.isArray(lesson.commonMistakes) && lesson.commonMistakes.length > 0) {
    sectionCount++;
    markdown += `## ${sectionCount}. Erreurs Courantes à Éviter\n\n`;
    lesson.commonMistakes.forEach((mistake: string) => {
      markdown += `### Attention : Erreur fréquente\n\n${normalizeNewlines(mistake)}\n\n`;
    });
  }

  // 9. Summary
  if (lesson.summary) {
    sectionCount++;
    markdown += `## ${sectionCount}. Résumé\n\n${normalizeNewlines(lesson.summary)}\n\n`;
  }

  // Legacy nested structure fallback
  const content = lesson.content;
  if (content) {
    if (content.introduction && !lesson.introduction) {
      markdown += `## Introduction\n\n`;
      if (content.introduction.hook) markdown += `${content.introduction.hook}\n\n`;
      if (content.introduction.real_world_connection) {
        markdown += `**Application pratique :** ${content.introduction.real_world_connection}\n\n`;
      }
    }
    if (content.theory?.definitions?.length > 0 && !lesson.definitions) {
      markdown += `## Définitions\n\n`;
      content.theory.definitions.forEach((def: any, idx: number) => {
        markdown += `### Définition ${idx + 1} : ${def.term}\n\n${def.definition}\n\n`;
        if (def.example) markdown += `*Exemple :* ${def.example}\n\n`;
      });
    }
    if (content.summary?.key_points?.length > 0 && !lesson.summary) {
      markdown += `## Résumé\n\n`;
      content.summary.key_points.forEach((point: string) => {
        markdown += `- ${point}\n`;
      });
      markdown += `\n`;
    }
  }

  return markdown;
}

/**
 * Convert AI-generated exercise JSON to Markdown format
 */
export function convertExerciseJsonToMarkdown(exerciseData: any, forPdf: boolean = false): string {
  const exercise = exerciseData.exercise || exerciseData;
  let markdown = "";

  if (exercise.problemText) {
    markdown += `## Énoncé\n\n${normalizeNewlines(exercise.problemText)}\n\n`;
  }

  if (exercise.hints && exercise.hints.length > 0) {
    markdown += `## Indices\n\n`;
    exercise.hints.forEach((hint: string, index: number) => {
      const normalizedHint = normalizeNewlines(hint);
      if (forPdf) {
        markdown += `### Indice ${index + 1}\n\n${normalizedHint}\n\n`;
      } else {
        markdown += `<details>\n<summary>Indice ${index + 1}</summary>\n\n${normalizedHint}\n\n</details>\n\n`;
      }
    });
  }

  if (exercise.solution) {
    const solution = normalizeNewlines(exercise.solution);
    if (forPdf) {
      markdown += `## Solution\n\n${solution}\n\n`;
    } else {
      markdown += `<details>\n<summary>Solution</summary>\n\n${solution}\n\n</details>\n\n`;
    }
  }

  if (exercise.answer && exercise.answer !== exercise.solution) {
    const answer = normalizeNewlines(exercise.answer);
    if (forPdf) {
      markdown += `## Réponse\n\n${answer}\n\n`;
    } else {
      markdown += `<details>\n<summary>Réponse</summary>\n\n${answer}\n\n</details>\n\n`;
    }
  }

  if (exercise.explanation) {
    const explanation = normalizeNewlines(exercise.explanation);
    if (forPdf) {
      markdown += `## Explication\n\n${explanation}\n\n`;
    } else {
      markdown += `<details>\n<summary>Explication</summary>\n\n${explanation}\n\n</details>\n\n`;
    }
  }

  return markdown;
}
