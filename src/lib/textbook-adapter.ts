import {
  TextbookLesson,
  TextbookSection,
  ContentBlock,
  ExerciseBlock,
  SummaryBlock,
} from "@/types/textbook";
import { convertLessonJsonToMarkdown } from "@/lib/markdown-converter";
import { stripChapterHeader } from "@/lib/strip-chapter-header";
import { getOfficialLessonSpec } from "@/lib/moroccan-curriculum-op";

interface RawDbLesson {
  id: string;
  slug?: string | null;
  titleFr: string;
  titleEn?: string | null;
  contentFr?: string | null;
  contentEn?: string | null;
  level: string;
  stream?: string | null;
  semester: number;
  category?: string | null;
  fileUrl?: string | null;
  exercises?: any[];
  chapters?: any[];
}

/**
 * Robust stateful block parser function that matches environment headers accurately,
 * keeps problem, statement, solution, and proof content strictly inside their respective environment cards,
 * and ensures box titles match their content.
 */
function parseSectionBlocks(
  sectionBody: string,
  sectionNumber: number,
): ContentBlock[] {
  const lines = sectionBody.split("\n");
  const blocks: ContentBlock[] = [];

  let defCount = 0;
  let thmCount = 0;
  let exCount = 0;
  let exerciseCount = 0;

  let currentBlock: any = null;

  const flushCurrentBlock = () => {
    if (!currentBlock) return;

    // Extract hints & solutions from <details> blocks when inside an ExerciseBlock
    if (currentBlock.type === "exercise" && currentBlock.statement) {
      let rawStmt = String(currentBlock.statement);
      const extractedHints: string[] = Array.isArray(currentBlock.hints)
        ? [...currentBlock.hints]
        : [];
      let extractedSolution: string = currentBlock.solution
        ? String(currentBlock.solution)
        : "";

      rawStmt = rawStmt.replace(
        /<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi,
        (_m, summaryTitle, body) => {
          const cleanSummary = String(summaryTitle || "")
            .replace(/<[^>]+>/g, "")
            .trim()
            .toLowerCase();
          const cleanBody = String(body || "").trim();
          if (!cleanBody) return "";
          if (/indice|indication|aide|hint/.test(cleanSummary)) {
            const items = cleanBody
              .split("\n")
              .map((l) => l.trim())
              .filter(Boolean)
              .map((l) => l.replace(/^(?:[-•*]|\d+[.)])\s+/, "").trim())
              .filter(Boolean);
            if (items.length > 0) extractedHints.push(...items);
            else extractedHints.push(cleanBody);
            return "";
          }
          if (/solution|corrig|r[ée]ponse/.test(cleanSummary)) {
            extractedSolution = extractedSolution
              ? `${extractedSolution}\n\n${cleanBody}`
              : cleanBody;
            return "";
          }
          return _m;
        },
      );

      currentBlock.statement = rawStmt.trim();
      if (extractedHints.length > 0) currentBlock.hints = extractedHints;
      if (extractedSolution.trim())
        currentBlock.solution = extractedSolution.trim();
    }

    if (currentBlock.hint) {
      const parsedHints = String(currentBlock.hint)
        .split("\n")
        .map((line: string) =>
          line
            .trim()
            .replace(/^(?:[-•*]|\d+[.)])\s+/, "")
            .trim(),
        )
        .filter(Boolean);
      currentBlock.hints = [
        ...(Array.isArray(currentBlock.hints) ? currentBlock.hints : []),
        ...parsedHints,
      ];
      delete currentBlock.hint;
    }

    // Clean up strings
    if (currentBlock.statement)
      currentBlock.statement = currentBlock.statement.trim();
    if (currentBlock.proof) currentBlock.proof = currentBlock.proof.trim();
    if (currentBlock.problem)
      currentBlock.problem = currentBlock.problem.trim();
    if (currentBlock.solution)
      currentBlock.solution = currentBlock.solution.trim();
    if (currentBlock.content)
      currentBlock.content = currentBlock.content.trim();

    // If a definition/theorem/proposition statement ended up empty because the formula was placed on the header line,
    // promote that title text into the statement body so the box never renders title-only.
    if (
      ["definition", "theorem", "proposition", "lemma", "corollary"].includes(
        currentBlock.type,
      ) &&
      !currentBlock.statement &&
      currentBlock.title
    ) {
      currentBlock.statement = currentBlock.title;
      currentBlock.title = undefined;
    }

    // Check if problem contains <details> solution or inline Solution / Résolution
    if (
      currentBlock.type === "example" ||
      currentBlock.type === "application"
    ) {
      if (currentBlock.problem) {
        let rawProb = String(currentBlock.problem);
        let extractedProbSolution = currentBlock.solution
          ? String(currentBlock.solution)
          : "";
        const extractedHints: string[] = Array.isArray(currentBlock.hints)
          ? [...currentBlock.hints]
          : [];
        rawProb = rawProb.replace(
          /<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi,
          (_m, summaryTitle, body) => {
            const cleanSummary = String(summaryTitle || "")
              .replace(/<[^>]+>/g, "")
              .trim()
              .toLowerCase();
            const cleanBody = String(body || "").trim();
            if (!cleanBody) return "";
            if (/indice|indication|aide|hint/.test(cleanSummary)) {
              const items = cleanBody
                .split("\n")
                .map((line: string) =>
                  line
                    .trim()
                    .replace(/^(?:[-•*]|\d+[.)])\s+/, "")
                    .trim(),
                )
                .filter(Boolean);
              if (items.length > 0) extractedHints.push(...items);
              else extractedHints.push(cleanBody);
              return "";
            }
            if (
              /solution|corrig|r[ée]ponse|r[ée]solution|d[ée]monstration|preuve/.test(
                cleanSummary,
              )
            ) {
              extractedProbSolution = extractedProbSolution
                ? `${extractedProbSolution}\n\n${cleanBody}`
                : cleanBody;
              return "";
            }
            return _m;
          },
        );
        currentBlock.problem = rawProb.trim();
        if (extractedProbSolution.trim()) {
          currentBlock.solution = extractedProbSolution.trim();
        }
        if (extractedHints.length > 0) currentBlock.hints = extractedHints;
      }

      if (!currentBlock.solution && currentBlock.problem) {
        const solMatch = currentBlock.problem.match(
          /^([\s\S]*?)(?:\n|\b)(?:Solution|Résolution|Correction)\s*:?\s*([\s\S]*)$/i,
        );
        if (solMatch && solMatch[2].trim()) {
          currentBlock.problem = solMatch[1].trim();
          currentBlock.solution = solMatch[2].trim();
        }
      }
    }

    // Check if statement contains inline Démonstration / Preuve
    if (
      ["theorem", "proposition", "lemma", "corollary"].includes(
        currentBlock.type,
      )
    ) {
      if (!currentBlock.proof && currentBlock.statement) {
        const proofMatch = currentBlock.statement.match(
          /^([\s\S]*?)(?:\n|\b)(?:Démonstration|Preuve|Proof)\s*:?\s*([\s\S]*)$/i,
        );
        if (proofMatch && proofMatch[2].trim()) {
          currentBlock.statement = proofMatch[1].trim();
          currentBlock.proof = proofMatch[2].trim();
        }
      }
    }

    // Ensure non-empty problem or statement
    if (currentBlock.type === "example") {
      if (!currentBlock.problem && currentBlock.solution) {
        currentBlock.problem = currentBlock.title || "Exemple d'application";
      }
    }

    delete currentBlock.activeTarget;
    blocks.push(currentBlock);
    currentBlock = null;
  };

  let inCodeFence = false;
  let inDetails = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();

    if (trimmedLine.startsWith("```")) {
      inCodeFence = !inCodeFence;
      if (currentBlock) {
        currentBlock[currentBlock.activeTarget] =
          (currentBlock[currentBlock.activeTarget] || "") + line + "\n";
      } else {
        currentBlock = {
          id: `sec-${sectionNumber}-b-${blocks.length}`,
          type: "paragraph",
          content: line + "\n",
          activeTarget: "content",
        };
      }
      continue;
    }

    if (inCodeFence) {
      if (currentBlock) {
        currentBlock[currentBlock.activeTarget] =
          (currentBlock[currentBlock.activeTarget] || "") + line + "\n";
      }
      continue;
    }

    // Keep everything inside <details>...</details> inside the current block without splitting on nested headers
    if (/<details\b/i.test(trimmedLine) || inDetails) {
      if (/<details\b/i.test(trimmedLine)) inDetails = true;
      if (currentBlock && currentBlock.activeTarget) {
        currentBlock[currentBlock.activeTarget] =
          (currentBlock[currentBlock.activeTarget] || "") + line + "\n";
      } else {
        currentBlock = {
          id: `sec-${sectionNumber}-b-${blocks.length}`,
          type: "paragraph",
          content: line + "\n",
          activeTarget: "content",
        };
      }
      if (/<\/details>/i.test(trimmedLine)) inDetails = false;
      continue;
    }

    if (/^---+$/.test(trimmedLine)) {
      flushCurrentBlock();
      continue;
    }

    if (!trimmedLine) {
      if (
        currentBlock &&
        currentBlock[currentBlock.activeTarget] !== undefined
      ) {
        currentBlock[currentBlock.activeTarget] += "\n\n";
      }
      continue;
    }

    const cleanHeaderTitle = (raw?: string) =>
      raw
        ? raw
            .replace(/^[\s*_:]+/, "")
            .replace(/(?:\*\*|__|\*|_)+$/, "")
            .trim()
        : undefined;

    // Helper: matches explicit block headers (### heading, **bold**/*italic* prefix, or keyword + number/colon)
    // so ordinary prose like "Propriété admise découlant..." stays inside the current block.
    // Note: (?![a-zA-ZÀ-ÿ]) is used instead of \b because French accented endings (e.g. "é" in Propriété) are \W in JS regex.
    const matchHeader = (keywords: string) => {
      const re = new RegExp(
        `^(?:(?:#{1,4}\\s+(?:\\d+(?:\\.\\d+)*\\.?\\s+)?(?:\\*\\*|__|\\*|_)*|(?:\\*\\*|__|\\*|_)+\\s*(?:\\d+(?:\\.\\d+)*\\.?\\s+)?)(${keywords})(?![a-zA-ZÀ-ÿ])\\s*(?:[0-9.]+)?[\\s*_:–—-]*|(${keywords})(?![a-zA-ZÀ-ÿ])\\s*(?:[0-9.]+\\s*:?|:)\\s*|(${keywords})(?![a-zA-ZÀ-ÿ])\\s*(?:\\*\\*|__|\\*|_)*$)(.*)$`,
        "i",
      );
      const m = trimmedLine.match(re);
      if (!m) return null;
      return {
        keyword: m[1] || m[2] || m[3] || "",
        rest: m[4] || "",
      };
    };

    // 1. Definition check
    const defHeader = matchHeader("Définition|Definition");
    if (defHeader) {
      flushCurrentBlock();
      defCount++;
      const title = cleanHeaderTitle(defHeader.rest);

      currentBlock = {
        id: `sec-${sectionNumber}-b-${blocks.length}`,
        type: "definition",
        number: `${sectionNumber}.${defCount}`,
        title: title || undefined,
        statement: "",
        activeTarget: "statement",
      };
      continue;
    }

    // 2. Theorem / Proposition / Lemma / Corollary check
    const thmHeader = matchHeader(
      "Théorème|Theorem|Proposition|Propriété|Lemme|Corollaire",
    );
    if (thmHeader) {
      flushCurrentBlock();
      thmCount++;
      const matchedKey = thmHeader.keyword;
      const isProp = /Proposition|Propriété/i.test(matchedKey);
      const type = isProp
        ? "proposition"
        : /Lemme/i.test(matchedKey)
          ? "lemma"
          : /Corollaire/i.test(matchedKey)
            ? "corollary"
            : "theorem";
      const title = cleanHeaderTitle(thmHeader.rest);

      currentBlock = {
        id: `sec-${sectionNumber}-b-${blocks.length}`,
        type,
        number: `${sectionNumber}.${thmCount}`,
        title: title || undefined,
        statement: "",
        proof: "",
        activeTarget: "statement",
      };
      continue;
    }

    // 3. Example / Application check
    const exHeader = matchHeader("Exemple|Application");
    if (exHeader) {
      flushCurrentBlock();
      exCount++;
      const title = cleanHeaderTitle(exHeader.rest);

      currentBlock = {
        id: `sec-${sectionNumber}-b-${blocks.length}`,
        type: "example",
        number: `${sectionNumber}.${exCount}`,
        title: title || undefined,
        problem: "",
        hints: [],
        solution: "",
        activeTarget: "problem",
      };
      continue;
    }

    // 4. Method check
    const methodHeader = matchHeader("Méthode|Method");
    if (methodHeader) {
      flushCurrentBlock();
      const title = cleanHeaderTitle(methodHeader.rest);
      currentBlock = {
        id: `sec-${sectionNumber}-b-${blocks.length}`,
        type: "method",
        title: title || "Méthode",
        steps: [],
        content: "",
        activeTarget: "content",
      };
      continue;
    }

    // 5. Remark / Warning / Important check
    const remHeader = matchHeader("Remarque|Important|Attention|Warning");
    if (remHeader) {
      flushCurrentBlock();
      const matchedKey = remHeader.keyword;
      const type = /Attention|Warning/i.test(matchedKey)
        ? "warning"
        : /Important/i.test(matchedKey)
          ? "important"
          : "remark";
      const content = cleanHeaderTitle(remHeader.rest) || "";

      currentBlock = {
        id: `sec-${sectionNumber}-b-${blocks.length}`,
        type,
        content: content,
        activeTarget: "content",
      };
      continue;
    }

    // 5b. Interactive Application Exercise (**Exercice N** / ### Exercice N)
    const exBlockMatch = trimmedLine.match(
      /^(?:#{2,4}\s*)?(?:\*\*|__)?\s*Exercice(?:\s+(\d+))?(?:\s*[:.\-–—]\s*(.*))?(?:\*\*|__)?$/i,
    );
    if (exBlockMatch && !/Exercices\s+d['’]Application/i.test(trimmedLine)) {
      flushCurrentBlock();
      exerciseCount++;
      const exNum = exBlockMatch[1] ? Number(exBlockMatch[1]) : exerciseCount;
      const exTitle = cleanHeaderTitle(exBlockMatch[2]);
      currentBlock = {
        id: `sec-${sectionNumber}-b-${blocks.length}`,
        type: "exercise",
        number: exNum,
        title: exTitle || undefined,
        difficulty: 1,
        statement: "",
        hints: [],
        solution: "",
        activeTarget: "statement",
      };
      continue;
    }

    // 6. Sub-section marker: Démonstration / Preuve
    const proofMarker = trimmedLine.match(
      /^(?:(?:#{3,4}\s+|(?:\*\*|__|\*|_)+\s*)(?:Démonstration|Preuve|Proof)[\s*_:]*|(?:Démonstration|Preuve|Proof)\s*(?::|\*\*|__|[*_]+|$)[\s*_]*)(.*)$/i,
    );
    const cleanMarkerBody = (s?: string) =>
      s ? s.replace(/^[\s*_:]+/, "").trim() : "";
    if (proofMarker) {
      const proofBody = cleanMarkerBody(proofMarker[1]);
      if (
        currentBlock &&
        ["theorem", "proposition", "lemma", "corollary"].includes(
          currentBlock.type,
        )
      ) {
        currentBlock.activeTarget = "proof";
        if (proofBody) currentBlock.proof += proofBody + "\n";
        continue;
      } else if (currentBlock && currentBlock.type === "example") {
        currentBlock.activeTarget = "solution";
        if (proofBody) currentBlock.solution += proofBody + "\n";
        continue;
      } else {
        // Attach to previous theorem if valid
        const lastBlock = blocks[blocks.length - 1] as any;
        if (
          lastBlock &&
          ["theorem", "proposition", "lemma", "corollary"].includes(
            lastBlock.type,
          ) &&
          !lastBlock.proof
        ) {
          lastBlock.proof = proofBody;
          currentBlock = lastBlock;
          currentBlock.activeTarget = "proof";
          blocks.pop();
          continue;
        } else {
          flushCurrentBlock();
          currentBlock = {
            id: `sec-${sectionNumber}-b-${blocks.length}`,
            type: "proof",
            content: proofBody,
            activeTarget: "content",
          };
          continue;
        }
      }
    }

    // 7. Sub-section marker: Hints / Indications
    const hintMarker = trimmedLine.match(
      /^(?:(?:#{3,4}\s+|(?:\*\*|__|\*|_)+\s*)(?:Indice|Indications?|Aides?|Hints?)[\s*_:]*|(?:Indice|Indications?|Aides?|Hints?)\s*(?::|\*\*|__|[*_]+|$)[\s*_]*)(.*)$/i,
    );
    if (
      hintMarker &&
      currentBlock &&
      (currentBlock.type === "example" ||
        currentBlock.type === "application" ||
        currentBlock.type === "exercise")
    ) {
      currentBlock.activeTarget = "hint";
      const hintBody = cleanMarkerBody(hintMarker[1]);
      if (hintBody)
        currentBlock.hint = (currentBlock.hint || "") + hintBody + "\n";
      continue;
    }

    // 8. Sub-section marker: Solution / Résolution / Correction
    const solMarker = trimmedLine.match(
      /^(?:(?:#{3,4}\s+|(?:\*\*|__|\*|_)+\s*)(?:Solution|Résolution|Correction)[\s*_:]*|(?:Solution|Résolution|Correction)\s*(?::|\*\*|__|[*_]+|$)[\s*_]*)(.*)$/i,
    );
    if (solMarker) {
      const solBody = cleanMarkerBody(solMarker[1]);
      if (
        currentBlock &&
        (currentBlock.type === "example" || currentBlock.type === "exercise")
      ) {
        currentBlock.activeTarget = "solution";
        if (solBody) currentBlock.solution += solBody + "\n";
        continue;
      } else if (
        currentBlock &&
        ["theorem", "proposition", "lemma", "corollary"].includes(
          currentBlock.type,
        )
      ) {
        currentBlock.activeTarget = "proof";
        if (solBody) currentBlock.proof += solBody + "\n";
        continue;
      }
    }

    // 9. Sub-section marker: Problème / Énoncé
    const probMarker = trimmedLine.match(
      /^(?:(?:#{3,4}\s+|(?:\*\*|__|\*|_)+\s*)(?:Problème|Énoncé)[\s*_:]*|(?:Problème|Énoncé)\s*(?::|\*\*|__|[*_]+|$)[\s*_]*)(.*)$/i,
    );
    if (probMarker) {
      const probBody = cleanMarkerBody(probMarker[1]);
      if (
        currentBlock &&
        (currentBlock.type === "example" || currentBlock.type === "exercise")
      ) {
        currentBlock.activeTarget = "problem";
        if (probBody) currentBlock.problem += "Problème : " + probBody + "\n";
        else currentBlock.problem += "Problème : ";
        continue;
      } else if (
        currentBlock &&
        ["theorem", "proposition", "lemma", "corollary", "definition"].includes(
          currentBlock.type,
        )
      ) {
        currentBlock.activeTarget = "statement";
        if (probBody) currentBlock.statement += probBody + "\n";
        continue;
      }
    }

    // 9. Standalone Title Extraction for Example / Theorem / Definition if title wasn't on header line
    if (currentBlock && !currentBlock.title) {
      const titleCandidate = trimmedLine.match(
        /^(?:\*\*|__|\*|_)*(Exemple\s+\d+[^:\n]*|[A-ZÀ-ÿ0-9\s'’-]{3,60})(?:\*\*|__|\*|_)*:?$/,
      );
      if (
        titleCandidate &&
        (currentBlock[currentBlock.activeTarget] === "" ||
          currentBlock[currentBlock.activeTarget] === "\n\n")
      ) {
        currentBlock.title = titleCandidate[1].trim();
        continue;
      }
    }

    // Default: Append line to current activeTarget or start paragraph block
    if (currentBlock) {
      if (
        currentBlock.activeTarget === "content" &&
        currentBlock.type === "method"
      ) {
        currentBlock.steps = currentBlock.steps || [];
        currentBlock.steps.push(trimmedLine);
      } else {
        currentBlock[currentBlock.activeTarget] =
          (currentBlock[currentBlock.activeTarget] || "") + line + "\n";
      }
    } else {
      currentBlock = {
        id: `sec-${sectionNumber}-b-${blocks.length}`,
        type: "paragraph",
        content: line + "\n",
        activeTarget: "content",
      };
    }
  }

  flushCurrentBlock();
  return blocks;
}

/**
 * Intelligent Read-Only Runtime Adapter:
 * Converts legacy DB records (Markdown or legacy JSON) into structured TextbookLesson (Schema v2).
 * Preserves 100% of existing text, formulas, exercises, hints, solutions, images, and videos.
 */
export function toTextbookLesson(lesson: RawDbLesson): TextbookLesson {
  const contentRaw = lesson.contentFr || "";

  // 1. Try parsing directly if it's already a Schema v2 JSON
  try {
    const parsed = JSON.parse(contentRaw);
    if (
      parsed &&
      parsed.schemaVersion === 2 &&
      Array.isArray(parsed.sections)
    ) {
      return {
        ...parsed,
        id: lesson.id,
        slug: lesson.slug || "",
        title: lesson.titleFr,
        titleEn: lesson.titleEn,
        level: lesson.level,
        stream: lesson.stream,
        semester: lesson.semester,
        category: lesson.category,
        fileUrl: lesson.fileUrl,
      };
    }
  } catch {
    // Not a direct v2 JSON structure, proceed to parse markdown/legacy content
  }

  // 2. Normalize content (convert legacy JSON to markdown if applicable)
  let markdown = contentRaw;
  try {
    const parsedLegacy = JSON.parse(contentRaw);
    if (
      parsedLegacy &&
      (parsedLegacy.lesson ||
        parsedLegacy.title ||
        parsedLegacy.introduction ||
        parsedLegacy.definitions)
    ) {
      markdown = convertLessonJsonToMarkdown(parsedLegacy);
    }
  } catch {
    // Content is already Markdown
  }

  markdown = stripChapterHeader(markdown);

  // 3. Extract metadata, objectives, prerequisites, summary
  const objectives: string[] = [];
  const prerequisites: string[] = [];
  const vocabulary: { term: string; definition: string }[] = [];
  let extractedSummary: SummaryBlock | undefined;

  const objMatch = markdown.match(
    /(?:^|\n)#{1,2}\s*(?:Objectifs(?:\s+d'apprentissage)?|Capacit[ée]s\s+attendues)[^\n]*\n([\s\S]*?)(?=\n#{1,2}\s|$)/i,
  );
  if (objMatch) {
    objMatch[1].split("\n").forEach((line) => {
      const clean = line.replace(/^[\s*•-]+/, "").trim();
      if (clean) objectives.push(clean);
    });
  }

  const preMatch = markdown.match(
    /(?:^|\n)#{1,2}\s*(?:Pr[ée]requis|Prerequisites)[^\n]*\n([\s\S]*?)(?=\n#{1,2}\s|$)/i,
  );
  if (preMatch) {
    preMatch[1].split("\n").forEach((line) => {
      const clean = line.replace(/^[\s*•-]+/, "").trim();
      if (clean) prerequisites.push(clean);
    });
  }

  // 4. Split content into structured sections based on Heading 1 or Heading 2
  const sectionChunks = markdown.split(/\n(?=#{1,2}\s+)/);
  const sections: TextbookSection[] = [];
  let sectionCounter = 0;

  sectionChunks.forEach((chunk) => {
    const trimmed = chunk.trim();
    if (!trimmed) return;

    const headingMatch = trimmed.match(/^#{1,2}\s+(.+)$/m);
    let sectionTitle = "Généralités";
    let body = trimmed;

    if (headingMatch) {
      sectionTitle = headingMatch[1].replace(/^[0-9.]+\s*/, "").trim();
      body = trimmed.replace(/^#{1,2}\s+.+$/m, "").trim();
    }

    if (
      /^(Objectifs|Capacit[ée]s|Pr[ée]requis|Prerequisites)/i.test(sectionTitle)
    ) {
      return;
    }

    if (/^R[ée]sum[ée](\s+du\s+cours)?$/i.test(sectionTitle) && body) {
      const keyPoints = body
        .split("\n")
        .map((l) => l.replace(/^[\s*•-]+/, "").trim())
        .filter(Boolean);
      if (keyPoints.length > 0) {
        const keyDefinitions = keyPoints.filter((p) =>
          /définition|notation|ensemble|domaine/i.test(p),
        );
        const keyResults = keyPoints.filter((p) => !keyDefinitions.includes(p));
        extractedSummary = {
          id: "summary-block",
          type: "summary",
          keyDefinitions:
            keyDefinitions.length > 0 ? keyDefinitions : undefined,
          keyResults: keyResults.length > 0 ? keyResults : keyPoints,
        };
        return;
      }
    }

    sectionCounter++;
    const blocks = parseSectionBlocks(body, sectionCounter);

    sections.push({
      id: `sec-${sectionCounter}`,
      number: sectionCounter,
      title: sectionTitle,
      blocks,
    });
  });

  if (sections.length === 0) {
    sections.push({
      id: "sec-1",
      number: 1,
      title: "Contenu du cours",
      blocks: parseSectionBlocks(markdown, 1),
    });
  }

  // 5. Adapt attached DB Exercises if present
  const exercises: ExerciseBlock[] = [];
  if (lesson.exercises && Array.isArray(lesson.exercises)) {
    lesson.exercises.forEach((ex, idx) => {
      exercises.push({
        id: ex.id || `ex-${idx + 1}`,
        type: "exercise",
        number: `${idx + 1}`,
        statement: ex.problemTextFr || ex.statement || "",
        difficulty: ex.difficulty || 2,
        hints: ex.hints || [],
        solution: ex.solutionFr || ex.solution || "",
      });
    });
  }

  const opSpec = getOfficialLessonSpec(
    lesson.level,
    lesson.stream,
    lesson.titleFr,
  );

  return {
    schemaVersion: 2,
    id: lesson.id,
    slug: lesson.slug || "",
    title: lesson.titleFr,
    titleEn: lesson.titleEn,
    level: lesson.level,
    stream: lesson.stream,
    semester: lesson.semester,
    category: lesson.category,
    fileUrl: lesson.fileUrl,
    metadata: {
      professorName:
        process.env.NEXT_PUBLIC_PROFESSOR_NAME || "Prof:Mohamed Nagchi",
      estimatedDuration: opSpec?.officialHours || "2h 30min",
      difficulty: "Fondamental",
      objectives:
        objectives.length > 0
          ? objectives
          : opSpec?.capacities || [
              "Comprendre les notions fondamentales du chapitre",
              "Savoir appliquer les définitions et théorèmes principaux",
              "Résoudre les exercices d'application directe",
            ],
      prerequisites:
        prerequisites.length > 0
          ? prerequisites
          : opSpec?.prerequisites || ["Rappels des niveaux précédents"],
      vocabulary: vocabulary,
    },
    sections,
    exercises: exercises.length > 0 ? exercises : undefined,
    summary: extractedSummary,
    rawMarkdownFallback: markdown,
  };
}
