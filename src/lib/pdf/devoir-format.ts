export interface DevoirSubQuestion {
  badge: string;
  body: string;
  displayMath: string[];
  figures: string[];
  pointsText: string | null;
  pointsValue: number;
  trailingEquals: boolean;
}

export interface DevoirQuestion {
  badge: string;
  body: string;
  displayMath: string[];
  figures: string[];
  pointsText: string | null;
  pointsValue: number;
  trailingEquals: boolean;
  subQuestions: DevoirSubQuestion[];
}

export interface DevoirIntroBlock {
  kind: "text" | "math" | "figure" | "part";
  content: string;
}

export interface ParsedExerciseProblem {
  intros: DevoirIntroBlock[];
  questions: DevoirQuestion[];
}

export interface DevoirPartGroup {
  partTitle: string | null;
  intros: DevoirIntroBlock[];
  questions: DevoirQuestion[];
}

export function isCollegeLevel(level?: string | null): boolean {
  return Boolean(level && level.startsWith("COLLEGE_"));
}

export function isHomeworkExam(exam: {
  examType?: string | null;
  title?: string | null;
}): boolean {
  if (exam.examType === "HOMEWORK" || exam.examType === "DEVOIR_MAISON") {
    return true;
  }
  return /devoir\s+(?:à\s+la\s+)?maison/i.test(exam.title || "");
}

export function formatMoroccanShortLevel(
  level?: string | null,
  stream?: string | null,
): string {
  const lv = (level || "").toUpperCase();
  const st = (stream || "").toUpperCase();
  if (lv === "COLLEGE_1AC") return "1-APIC";
  if (lv === "COLLEGE_2AC") return "2-APIC";
  if (lv === "COLLEGE_3AC") return "3-APIC";
  if (lv === "LYCEE_TC") {
    if (st === "TC_LETTRES") return "TC-LSH";
    if (st === "TC_TECHNOLOGIE") return "TC-T";
    return "TC-S";
  }
  if (lv === "LYCEE_1BAC") {
    if (st === "SC_MATH_A") return "1BAC-SM-A";
    if (st === "SC_MATH_B") return "1BAC-SM-B";
    if (st === "SC_ECONOMIE") return "1BAC-SEG";
    if (st === "LETTRES_HUMAINES") return "1BAC-LSH";
    return "1BAC-SE";
  }
  if (lv === "LYCEE_2BAC") {
    if (st === "SC_MATH_A") return "2BAC-SM-A";
    if (st === "SC_MATH_B") return "2BAC-SM-B";
    if (st === "SC_PHYSIQUE") return "2BAC-PC";
    if (st === "SC_VIE_TERRE") return "2BAC-SVT";
    if (st === "SC_ECONOMIE") return "2BAC-SEG";
    if (st === "LETTRES_HUMAINES") return "2BAC-LSH";
    return "2BAC";
  }
  return level || "";
}

export function getDefaultClassPrefix(level?: string | null): string {
  if (level === "COLLEGE_1AC") return "1/.........";
  if (level === "COLLEGE_2AC") return "2/.........";
  if (level === "COLLEGE_3AC") return "3/.........";
  return ".........";
}

export function getDevoirHeaderTitle(
  exam: {
    type?: string | null;
    examType?: string | null;
    controlNumber?: number | null;
    title?: string | null;
  },
  customTitle?: string | null,
): string {
  const cleanedCustom = (customTitle || "").trim();
  const isDefaultDbTitle =
    !cleanedCustom ||
    cleanedCustom === exam.title?.trim() ||
    /^Contrôle\s+Continu\s+N°\d+/i.test(cleanedCustom) ||
    /^Devoir\s+surveill[ée]\s+N°\d+/i.test(cleanedCustom) ||
    /^Devoir\s+à\s+la\s+maison\s+N°\d+/i.test(cleanedCustom);

  if (!isDefaultDbTitle) {
    return cleanedCustom;
  }

  if (isHomeworkExam(exam)) {
    return `Devoir à la maison n°${exam.controlNumber || 1}`;
  }
  if (exam.type === "EXAM") {
    if (exam.examType === "NATIONAL") return "Examen National Blanc";
    if (exam.examType === "REGIONAL") return "Examen Régional Normalisé";
    if (exam.examType === "LOCAL") return "Examen Normalisé Local";
    return cleanedCustom || "Examen de Mathématiques";
  }
  return `Devoir surveillé n°${exam.controlNumber || 1}`;
}

export function formatTeacherDisplay(name?: string | null): string {
  const raw = (name || "").trim();
  if (!raw) return "M. Nagchi";
  return raw.replace(/^(?:Pr\.?|Prof\.?|Professeur)\s*:\s*/i, "").trim() || "M. Nagchi";
}

export function formatSchoolDisplay(name?: string | null): string {
  const raw = (name || "").trim();
  if (!raw) return "NAGCHI ACADEMY";
  // Normalize legacy/verbose Nagchi Academy strings (e.g. "NAGCHI MATH ACADEMY — Référentiel National")
  // while leaving any custom teacher/school name completely untouched.
  if (
    /^nagchi(?:\s+math)?\s+academy(?:\s*[—–-]\s*r[ée]f[ée]rentiel\s+national)?$/i.test(raw) ||
    /^plateforme\s+mathsophos\s*[—–-]\s*r[ée]f[ée]rentiel\s+national$/i.test(raw)
  ) {
    return "NAGCHI ACADEMY";
  }
  return raw;
}

export function formatExerciseTotalPoints(points: number | string | undefined): string {
  const n = Number(points);
  if (!Number.isFinite(n)) return "0 point";
  const label = Number.isInteger(n) ? String(n) : String(n).replace(/\.0$/, "");
  return `${label} ${n >= 2 ? "points" : "point"}`;
}

export function formatInlinePointsBadge(pointsText: string | null): string {
  if (!pointsText) return "";
  const cleaned = pointsText.trim().replace(/\s+/g, " ");
  return cleaned.startsWith("(") ? cleaned : `(${cleaned})`;
}

/**
 * Extracts trailing barème like `*(1.5 pt)*`, `(0,75pt)`, `(2 pts)` from a line.
 */
function extractTrailingPoints(raw: string): {
  text: string;
  pointsText: string | null;
  pointsValue: number;
} {
  let text = raw.trim();
  let pointsText: string | null = null;
  let pointsValue = 0;

  const re = /\s*(?:\*\(\s*(\d+(?:[.,]\d+)?)\s*pts?(?:\s+[^)]*)?\s*\)\*|\(\s*(\d+(?:[.,]\d+)?)\s*pts?\s*\))\s*\.?$/i;
  const m = text.match(re);
  if (m) {
    const numStr = (m[1] || m[2]).replace(",", ".");
    const num = parseFloat(numStr);
    if (Number.isFinite(num)) {
      pointsValue = num;
      const unit = num >= 2 ? "pts" : "pt";
      pointsText = `(${numStr} ${unit})`;
      text = text.slice(0, m.index).trim();
    }
  }
  return { text, pointsText, pointsValue };
}

function hasTrailingEquals(text: string): boolean {
  const stripped = text.replace(/\$\s*$/, "").trim();
  return /[=≈]\s*$/.test(stripped) || /=\s*\.\.\.$/.test(stripped) || /\\?=\s*\\text\{\s*\}/.test(text);
}

function stripOutsideMathQuad(text: string): string {
  // Remove stray \quad / \qquad emitted outside $...$ / $$...$$ math blocks
  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);
  return parts
    .map((p, idx) => (idx % 2 === 1 ? p : p.replace(/\s*\\q?quad\b/g, "")))
    .join("");
}

export function normalizeBreaksAndSeparators(text: string): string {
  const parts = String(text || "").split(/(```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);
  return parts
    .map((chunk, idx) => {
      if (idx % 2 === 1) return chunk;
      return chunk
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/\\n(?=(?:[a-h]\)|[0-9]|[\sA-ZÉÈÊÀÇÎÔÙ*\\$]|$))/g, "\n")
        .replace(/[ \t]+\\[ \t]+(?=\*{0,2}(?:\d{1,2}|[a-h])\)\*{0,2}[ \t])/gi, "\n")
        .replace(/([.:?!)])[ \t]+\\[ \t]+(?=\*{0,2}(?:\d{1,2}|[a-h])[.)]\*{0,2}[ \t])/gi, "$1\n");
    })
    .join("");
}

export function splitInlineQuestions(text: string): string {
  // Split inline numbered questions/subquestions (e.g. "1) a) ... b) ... 2) ...") onto own lines
  // while leaving math blocks ($...$, $$...$$) and fenced code blocks untouched.
  const parts = normalizeBreaksAndSeparators(text).split(/(```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);
  const out: string[] = [];
  for (let i = 0; i < parts.length; i++) {
    let chunk = parts[i];
    if (i % 2 === 0) {
      chunk = chunk
        // Convert stray LaTeX French quotes
        .replace(/\\og[ \t]*/g, "« ")
        .replace(/[ \t]*\\fg\.?/g, (m) => (m.endsWith(".") ? " »." : " »"))
        // Put "Partie I/II/III/A/B : ..." on its own line
        .replace(/([^\n])[ \t]+(\*{0,2}Partie\s+(?:[IVX]+|\d+|[A-D])\s*:)/gi, "$1\n\n$2")
        // Split combined "**1) a)**" / "1. a)" -> "**1)**\n  **a)**" / "1.\n  a)"
        .replace(/\*{2}(\d{1,2}[.)])[ \t]+([a-h]\))\*{2}[ \t]*/gi, "**$1**\n  **$2** ")
        .replace(/(\*{2}\d{1,2}[.)]\*{2})[ \t]+(\*{2}[a-h]\)\*{2}[ \t]+)/gi, "$1\n  $2")
        .replace(/(?<!\*)(\d{1,2}[.)])[ \t]+([a-h]\))[ \t]+(?!\*)/gi, "$1\n  $2 ")
        // Put "**2)**" / "2)" / "2." after punctuation/closing paren onto its own line
        .replace(/([.:?!)])[ \t]*(\*{0,2}\d{1,2}\)\*{0,2}(?=[ \t\n]|$))/g, "$1\n\n$2")
        .replace(/([.:?!)])[ \t]+(\*{0,2}\d{1,2}\.\*{0,2}(?=[ \t\n]|$))/g, "$1\n\n$2")
        // Put "**a)**", "**b)**"... after colon, punctuation, or points onto its own line
        .replace(/([:.?!)])[ \t]*(\*{0,2}[a-h]\)\*{0,2}(?=[ \t\n]|$))/gi, "$1\n  $2")
        // Put bold "**2)**" / "**b)**" on its own line even after inline math ($...$ **b)**)
        .replace(/(\*{2}\d{1,2}\)\*{2}[ \t]+)/g, (m, g, offset, full) => {
          const before = full.slice(0, offset);
          if (offset === 0 || /\n[ \t]*$/.test(before)) return m;
          return `\n\n${g}`;
        })
        .replace(/(\*{2}[a-h]\)\*{2}[ \t]+)/gi, (m, g, offset, full) => {
          const before = full.slice(0, offset);
          if (offset === 0 || /\n[ \t]*$/.test(before)) return m;
          return `\n  ${g}`;
        })
        // Put "*(1.5 pt)*" followed immediately by next question onto its own line
        .replace(/(\*\(\s*\d+(?:[.,]\d+)?\s*pts?(?:\s+[^)]*)?\s*\)\*\.?)[ \t]+(\*{0,2}(?:\d{1,2}[.)]|[a-h]\))\*{0,2}[ \t]+)/gi, "$1\n\n$2");
    }
    out.push(chunk);
  }
  return out.join("").replace(/\n{3,}/g, "\n\n");
}

/**
 * Structures exam/exercise solutions cleanly for PDF overview and printing:
 * - Breaks inline `Partie I/II`, `1.`, `1)`, `2.`, `a)`, `b)`... onto their own lines
 *   (including right after closing `$` math tokens like `$0$. 2) a) ...`)
 * - Bolds question/sub-question markers (`**1)**`, `**a)**`) for instant scannability
 * - Never touches `$...$`, `$$...$$`, ```` ```mathfigure ````, or ```` ```variationtable ```` blocks.
 */
export function formatSolutionForPdf(text: string): string {
  const split = splitInlineQuestions(text);
  const parts = split.split(/(```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);
  const out = parts.map((chunk, idx) => {
    if (idx % 2 === 1) return chunk;
    return chunk
      // Handle question markers that directly follow punctuation/spaces after a math block (`$0$. 2) a)`)
      .replace(/([.:;!?])\s+(\*{0,2}(?:Partie\s+(?:[IVX]+|\d+|[A-D])\s*:))/gi, "$1\n\n$2")
      .replace(/([.:;!?])\s+(\d{1,2}[.)])\s+(?=[a-h]\)|[A-ZÉÈÊÀÇÎÔÙ$]|$)/gi, "$1\n\n$2 ")
      .replace(/([.:;!?])\s+([a-h]\))\s+(?=[A-ZÉÈÊÀÇÎÔÙ$a-z(]|$)/g, "$1\n\n$2 ")
      // Put major step transitions onto their own lines so multi-step proofs never pack into walls of text
      .replace(/([.!?])[ \t]+((?:\*{0,2}(?:Initialisation|H[ée]r[ée]dit[ée]|Conclusion|Par\s+cons[ée]quent|En\s+conclusion|D['’]apr[èe]s\s+le\s+TVI|Branches?\s+infinies?|Asymptotes?|Point\s+d['’]inflexion|[ÉE]tude\s+du\s+signe|Tableau\s+de\s+(?:variations|signes)|Remarque)\b))/g, "$1\n\n$2")
      // Split combined line-start `1. a)` -> `1.\n\na)`
      .replace(/^([ \t]*\*{0,2}\d{1,2}[.)]\*{0,2})[ \t]+(\*{0,2}[a-h]\)\*{0,2}[ \t]+)/gm, "$1\n\n$2")
      // Bold bare leading `1)`, `1.`, `2)` or `a)`, `b)` markers (with trailing space OR end-of-line)
      .replace(/^([ \t]*)(\d{1,2}[.)])([ \t]+|$)/gm, "$1**$2**$3")
      .replace(/^([ \t]*)([a-h]\))([ \t]+|$)/gm, "$1**$2**$3")
      // Keep `**1.**` tightly paired above `**a)**` without extra huge vertical gap
      .replace(/^(\*\*\d{1,2}[.)]\*\*)\n+[ \t]*(\*\*[a-h]\)\*\*)/gm, "$1\n$2");
  });
  return out
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Parses an exam exercise markdown string into structured parts (`Partie I`, `Partie II`),
 * intro blocks, level-1 questions (cyan square badges), and level-2 sub-questions (yellow square badges).
 */
export function parseExerciseIntoParts(problem: string): DevoirPartGroup[] {
  const groups: DevoirPartGroup[] = [];
  if (!problem || typeof problem !== "string") return groups;

  let currentGroup: DevoirPartGroup = { partTitle: null, intros: [], questions: [] };
  const ensureGroup = () => {
    if (currentGroup.partTitle || currentGroup.intros.length > 0 || currentGroup.questions.length > 0) {
      groups.push(currentGroup);
    }
    currentGroup = { partTitle: null, intros: [], questions: [] };
  };

  // Tokenize fenced mathfigure blocks and $$...$$ display math blocks while preserving order
  const normalized = problem.replace(/\r\n/g, "\n").trim();
  const blockRe = /(```(?:mathfigure|figure)\s*\n[\s\S]*?```|\$\$[\s\S]*?\$\$)/gi;
  const segments: Array<{ type: "text" | "math" | "figure"; value: string }> = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = blockRe.exec(normalized)) !== null) {
    if (match.index > lastIdx) {
      segments.push({ type: "text", value: normalized.slice(lastIdx, match.index) });
    }
    const token = match[0];
    if (token.startsWith("```")) {
      const inner = token.replace(/^```(?:mathfigure|figure)\s*\n/i, "").replace(/```$/, "").trim();
      segments.push({ type: "figure", value: inner });
    } else {
      const inner = token.replace(/^\$\$/, "").replace(/\$\$$/, "").trim();
      segments.push({ type: "math", value: inner });
    }
    lastIdx = match.index + token.length;
  }
  if (lastIdx < normalized.length) {
    segments.push({ type: "text", value: normalized.slice(lastIdx) });
  }

  let currentQ: DevoirQuestion | null = null;
  let currentSub: DevoirSubQuestion | null = null;
  let letterOnlyMode = false;

  const partStartRe = /^\*{0,2}(Partie\s+(?:[IVX]+|\d+|[A-D])\b[^*\n]*)\*{0,2}$/i;
  const qStartRe = /^(?:\*\*(\d+)\)\*\*|(\d+)\)|\*\*(\d+)\.\*\*|(\d+)\.)\s*(.*)$/;
  const subStartRe = /^(?:\*\*([a-h])\)\*\*|([a-h])\)|\*\*([a-h])\.\*\*|([a-h])\.)\s*(.*)$/i;
  const standalonePtsRe = /^(?:\*\(\s*(\d+(?:[.,]\d+)?)\s*pts?(?:\s+[^)]*)?\s*\)\*|\(\s*(\d+(?:[.,]\d+)?)\s*pts?\s*\))\.?$/i;

  for (const seg of segments) {
    if (seg.type === "math") {
      if (currentSub) currentSub.displayMath.push(seg.value);
      else if (currentQ) currentQ.displayMath.push(seg.value);
      else currentGroup.intros.push({ kind: "math", content: seg.value });
      continue;
    }
    if (seg.type === "figure") {
      if (currentSub) currentSub.figures.push(seg.value);
      else if (currentQ) currentQ.figures.push(seg.value);
      else currentGroup.intros.push({ kind: "figure", content: seg.value });
      continue;
    }

    const cleanedSeg = splitInlineQuestions(stripOutsideMathQuad(seg.value));
    const lines = cleanedSeg.split("\n");
    for (const rawLine of lines) {
      const trimmed = rawLine.replace(/^[\s\u00a0]+/, "").trim();
      // Skip empty lines or orphan punctuation like "." left after $$...$$
      if (!trimmed || /^[.,;]+$/.test(trimmed)) continue;

      // Strip leading orphan ". " right after a display math block
      const cleanLine = trimmed.replace(/^\.\s+(?=[A-ZÉÈÊÀÇÎÔÙ])/, "");

      // Standalone points tag belonging to the previous question/sub-question (e.g. after $$...$$)
      const ptsOnly = cleanLine.match(standalonePtsRe);
      if (ptsOnly && (currentSub || currentQ)) {
        const numStr = (ptsOnly[1] || ptsOnly[2]).replace(",", ".");
        const num = parseFloat(numStr);
        const unit = num >= 2 ? "pts" : "pt";
        if (currentSub) {
          currentSub.pointsText = `(${numStr} ${unit})`;
          currentSub.pointsValue = num;
        } else if (currentQ) {
          currentQ.pointsText = `(${numStr} ${unit})`;
          currentQ.pointsValue = num;
        }
        continue;
      }

      // Detect "Partie I : ...", "Partie II : ...", "Partie A : ..." and start a clean section group
      const partMatch = cleanLine.replace(/^\*\*|\*\*$/g, "").trim().match(partStartRe);
      if (partMatch) {
        ensureGroup();
        currentGroup.partTitle = partMatch[1].replace(/\*\*/g, "").trim();
        currentQ = null;
        currentSub = null;
        letterOnlyMode = false;
        continue;
      }

      const subMatch = cleanLine.match(subStartRe);
      if (subMatch) {
        const badge = (subMatch[1] || subMatch[2] || subMatch[3] || subMatch[4]).toLowerCase();
        const rest = subMatch[5] || "";
        const extracted = extractTrailingPoints(rest);
        // Support top-level letter-only questions (a), b), c)...) when no numeric question exists in this part
        if (!currentQ || letterOnlyMode) {
          letterOnlyMode = true;
          currentQ = {
            badge,
            body: extracted.text,
            displayMath: [],
            figures: [],
            pointsText: extracted.pointsText,
            pointsValue: extracted.pointsValue,
            trailingEquals: hasTrailingEquals(extracted.text),
            subQuestions: [],
          };
          currentSub = null;
          currentGroup.questions.push(currentQ);
          continue;
        }
        currentSub = {
          badge,
          body: extracted.text,
          displayMath: [],
          figures: [],
          pointsText: extracted.pointsText,
          pointsValue: extracted.pointsValue,
          trailingEquals: hasTrailingEquals(extracted.text),
        };
        currentQ.subQuestions.push(currentSub);
        continue;
      }

      const qMatch = cleanLine.match(qStartRe);
      if (qMatch) {
        const badge = qMatch[1] || qMatch[2] || qMatch[3] || qMatch[4];
        const rest = (qMatch[5] || "").trim();
        // In letter-only mode (e.g. "d) ... \n 1. ... \n 2. ..."), numbered items are sub-questions
        if (letterOnlyMode && currentQ) {
          const extracted = extractTrailingPoints(rest);
          currentSub = {
            badge,
            body: extracted.text,
            displayMath: [],
            figures: [],
            pointsText: extracted.pointsText,
            pointsValue: extracted.pointsValue,
            trailingEquals: hasTrailingEquals(extracted.text),
          };
          currentQ.subQuestions.push(currentSub);
          continue;
        }
        // Reuse current question when a repeated bare number precedes sub-questions ("1. a) ... 1. b) ...")
        if (currentQ && currentQ.badge === badge && !rest) {
          currentSub = null;
          continue;
        }
        const extracted = extractTrailingPoints(rest);
        currentQ = {
          badge,
          body: extracted.text,
          displayMath: [],
          figures: [],
          pointsText: extracted.pointsText,
          pointsValue: extracted.pointsValue,
          trailingEquals: hasTrailingEquals(extracted.text),
          subQuestions: [],
        };
        currentSub = null;
        currentGroup.questions.push(currentQ);
        continue;
      }

      // Continuation text belonging to current sub-question / question / intro
      if (currentSub) {
        const extracted = extractTrailingPoints(cleanLine);
        currentSub.body = currentSub.body ? `${currentSub.body}\n${extracted.text}` : extracted.text;
        if (extracted.pointsText && !currentSub.pointsText) {
          currentSub.pointsText = extracted.pointsText;
          currentSub.pointsValue = extracted.pointsValue;
        }
        currentSub.trailingEquals = hasTrailingEquals(currentSub.body);
      } else if (currentQ && currentQ.subQuestions.length === 0) {
        const extracted = extractTrailingPoints(cleanLine);
        currentQ.body = currentQ.body ? `${currentQ.body}\n${extracted.text}` : extracted.text;
        if (extracted.pointsText && !currentQ.pointsText) {
          currentQ.pointsText = extracted.pointsText;
          currentQ.pointsValue = extracted.pointsValue;
        }
        currentQ.trailingEquals = hasTrailingEquals(currentQ.body);
      } else {
        currentGroup.intros.push({ kind: "text", content: cleanLine });
      }
    }
  }

  ensureGroup();
  return groups;
}

export function parseExerciseIntoBlocks(problem: string): ParsedExerciseProblem {
  const parts = parseExerciseIntoParts(problem);
  const intros: DevoirIntroBlock[] = [];
  const questions: DevoirQuestion[] = [];
  for (const p of parts) {
    if (p.partTitle) intros.push({ kind: "part", content: p.partTitle });
    intros.push(...p.intros);
    questions.push(...p.questions);
  }
  return { intros, questions };
}

/**
 * Estimates number of dotted writing lines (`pointillés`) for a Collège DS/Exam leaf question.
 * Respects user density preference so the exam fits cleanly in 1 or 2 A4 pages.
 */
export function estimateDottedLines(
  body: string,
  pointsValue: number,
  hasDisplayMath: boolean,
  density: "normal" | "compact" | "tight",
): number {
  const pts = pointsValue > 0 ? pointsValue : 1;
  const plain = body || "";

  let base = 2;
  if (/compl[eé]ter|v[eé]rifier\s+si/i.test(plain) && pts <= 1) {
    base = 0;
  } else if (/d[eé]montrer|montrer\s+que|justifier|prouver|construire|tracer|probl[eè]me/i.test(plain)) {
    base = pts >= 2 ? 4 : 3;
  } else if (/r[eé]soudre|d[eé]duire|en\s+d[eé]duire|d[eé]terminer|rendre\s+rationnel/i.test(plain)) {
    base = pts >= 1.5 ? 3 : 2;
  } else if (/d[eé]velopper|factoriser|r[eé]duire|calculer|simplifier|comparer|ranger|encadrer/i.test(plain)) {
    if (pts <= 0.75 && !hasDisplayMath && plain.length < 70) base = 1;
    else if (pts >= 2) base = 3;
    else base = 2;
  } else if (pts >= 2.5) {
    base = 4;
  } else if (pts >= 1.5) {
    base = 3;
  } else if (pts <= 0.75 && !hasDisplayMath) {
    base = 1;
  }

  if (density === "compact") return Math.max(0, Math.min(base, base >= 3 ? base - 1 : base));
  if (density === "tight") return Math.max(0, Math.min(2, base - 1));
  return Math.max(0, Math.min(5, base));
}

export function extractExerciseHeadingTitle(rawTitle: string | undefined, idx: number): string {
  const label = `Exercice ${idx + 1}`;
  if (!rawTitle) return label;
  // User LaTeX PDF uses pure clean "Exercice 1", "Exercice 2" with blue bold + dotted leader + points.
  return label;
}

export interface ParsedSolutionMap {
  /** Keyed by "p{partIdx}:{q}" / "{q}" / "p{partIdx}:{q}-{sub}" / "{q}-{sub}". */
  byKey: Record<string, string>;
  /** Any solution content that could not be matched to a numbered question. */
  unmapped: string;
}

/**
 * Strips a simple trailing barème like `*(1.5 pt)*` or `(1 pt)` when the answer is rendered
 * directly under a question that already displays its barème on the right.
 * Keeps explanatory barèmes like `*(0.5 pt pour la méthode, 0.5 pt pour le résultat)*`.
 */
function stripSimpleTrailingPoints(text: string): string {
  return text
    .replace(/\s*(?:\*\(\s*\d+(?:[.,]\d+)?\s*pts?\s*\)\*|\(\s*\d+(?:[.,]\d+)?\s*pts?\s*\))\s*\.?$/i, "")
    .trim();
}

/**
 * Splits a formatted exercise solution string into per-question / per-sub-question answers
 * so Collège DS/Exam corrigés can display the AI Solver-style blue ink directly on the
 * dotted answer lines (`pointillés`) of each question.
 */
export function parseSolutionByQuestion(solution: string): ParsedSolutionMap {
  const byKey: Record<string, string> = {};
  const unmappedLines: string[] = [];
  if (!solution || typeof solution !== "string") {
    return { byKey, unmapped: "" };
  }

  const normalized = splitInlineQuestions(solution.replace(/\r\n/g, "\n")).trim();
  const blockRe = /(```(?:mathfigure|figure)\s*\n[\s\S]*?```|\$\$[\s\S]*?\$\$)/gi;
  const segments: Array<{ type: "text" | "block"; value: string }> = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = blockRe.exec(normalized)) !== null) {
    if (match.index > lastIdx) {
      segments.push({ type: "text", value: normalized.slice(lastIdx, match.index) });
    }
    segments.push({ type: "block", value: match[0] });
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < normalized.length) {
    segments.push({ type: "text", value: normalized.slice(lastIdx) });
  }

  const partStartRe = /^\*{0,2}(Partie\s+(?:[IVX]+|\d+|[A-D])\b[^*\n]*)\*{0,2}$/i;
  const solHeaderRe = /^\*{0,2}(?:corrig[ée](?:\s+d[ée]taill[ée])?(?:\s+de\s+l['’]exercice\s+\d+)?|solution(?:\s+de\s+l['’]exercice\s+\d+)?|correction(?:\s+de\s+l['’]exercice\s+\d+)?)\s*:?\*{0,2}$/i;
  const qStartRe = /^(?:\*\*(\d+)\)\*\*|(\d+)\)|\*\*(\d+)\.\*\*|(\d+)\.)\s*(.*)$/;
  const subStartRe = /^(?:\*\*([a-h])\)\*\*|([a-h])\)|\*\*([a-h])\.\*\*|([a-h])\.)\s*(.*)$/i;

  let partIdx = -1;
  let currentQ: string | null = null;
  let currentSub: string | null = null;
  let letterOnlyMode = false;
  const buckets = new Map<string, string[]>();
  const standaloneKeys = new Set<string>();

  const pushToBucket = (key: string, line: string) => {
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key)!.push(line);
  };

  const activeKey = (): string | null => {
    if (!currentQ) return null;
    const base = currentSub ? `${currentQ}-${currentSub}` : currentQ;
    return partIdx >= 0 ? `p${partIdx}:${base}` : base;
  };

  for (const seg of segments) {
    if (seg.type === "block") {
      const k = activeKey();
      if (k) pushToBucket(k, seg.value);
      else unmappedLines.push(seg.value);
      continue;
    }

    const lines = seg.value.split("\n");
    for (const rawLine of lines) {
      const trimmed = rawLine.replace(/^[\s\u00a0]+/, "").trim();
      if (!trimmed) {
        const k = activeKey();
        if (k) pushToBucket(k, "");
        continue;
      }

      if (solHeaderRe.test(trimmed)) {
        continue;
      }

      const partMatch = trimmed.replace(/^\*\*|\*\*$/g, "").trim().match(partStartRe);
      if (partMatch) {
        partIdx += 1;
        currentQ = null;
        currentSub = null;
        letterOnlyMode = false;
        continue;
      }

      const subMatch = trimmed.match(subStartRe);
      if (subMatch) {
        const badge = (subMatch[1] || subMatch[2] || subMatch[3] || subMatch[4]).toLowerCase();
        const rest = (subMatch[5] || "").trim();
        if (!currentQ || letterOnlyMode) {
          letterOnlyMode = true;
          currentQ = badge;
          currentSub = null;
          const k = activeKey()!;
          standaloneKeys.add(k);
          if (rest) pushToBucket(k, rest);
          continue;
        }
        currentSub = badge;
        const k = activeKey()!;
        if (rest) pushToBucket(k, rest);
        continue;
      }

      const qMatch = trimmed.match(qStartRe);
      if (qMatch) {
        const badge = qMatch[1] || qMatch[2] || qMatch[3] || qMatch[4];
        const rest = (qMatch[5] || "").trim();
        if (letterOnlyMode && currentQ) {
          currentSub = badge;
          const k = activeKey()!;
          if (rest) pushToBucket(k, rest);
          continue;
        }
        currentQ = badge;
        currentSub = null;
        const k = activeKey()!;
        standaloneKeys.add(k);
        if (rest) pushToBucket(k, rest);
        continue;
      }

      const k = activeKey();
      if (k) pushToBucket(k, trimmed);
      else unmappedLines.push(trimmed);
    }
  }

  for (const [key, lines] of buckets.entries()) {
    const joined = stripSimpleTrailingPoints(lines.join("\n").replace(/\n{3,}/g, "\n\n").trim());
    if (!joined) continue;
    byKey[key] = joined;
    // Also expose plain key fallback when not colliding
    const plainKey = key.replace(/^p\d+:/, "");
    if (!byKey[plainKey]) {
      byKey[plainKey] = joined;
    }
  }

  return {
    byKey,
    unmapped: unmappedLines.join("\n").replace(/\n{3,}/g, "\n\n").trim(),
  };
}
