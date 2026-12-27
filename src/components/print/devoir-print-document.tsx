"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import { latexPreprocessor } from "@/lib/latex-preprocessor";
import { normalizeNagchiAnswerBlocks } from "@/lib/nagchi-answer-format";
import { FICHE_KATEX_MACROS } from "@/lib/katex-macros";
import { renderMathFigureSvg, tryParseMathFigureSpec } from "@/lib/math-figure-svg";
import { renderMathCaptionHtml } from "@/lib/math-caption";
import { VariationTable } from "@/components/text/variation-table";
import { convertVariationTablesToFences } from "@/lib/variation-table-parser";
import {
  DevoirQuestion,
  DevoirSubQuestion,
  estimateDottedLines,
  formatExerciseTotalPoints,
  formatMoroccanShortLevel,
  formatSchoolDisplay,
  formatSolutionForPdf,
  formatTeacherDisplay,
  getDefaultClassPrefix,
  getDevoirHeaderTitle,
  isCollegeLevel,
  isHomeworkExam,
  normalizeBreaksAndSeparators,
  parseExerciseIntoParts,
  parseSolutionByQuestion,
} from "@/lib/pdf/devoir-format";

interface ExamExerciseData {
  title?: string;
  problem?: string;
  solution?: string;
  points?: number;
  spaceLines?: number;
}

interface DevoirPrintDocumentProps {
  exam: {
    id: string;
    title: string;
    type: string;
    examType: string | null;
    controlNumber: number | null;
    level: string;
    stream: string | null;
    semester: number;
    content: {
      duration?: string;
      totalPoints?: number;
      exercises?: ExamExerciseData[];
    };
  };
  teacherName?: string;
  schoolName?: string;
  schoolYear?: string;
  className?: string;
  customTitle?: string;
  levelOverride?: string;
  streamOverride?: string;
  semesterOverride?: string;
  durationOverride?: string;
  showExercises: boolean;
  showSolutions: boolean;
  layoutMode: "auto" | "1" | "2";
  densityOverride?: "auto" | "compact" | "normal" | "comfortable";
}

function DevoirFigure({ rawSpec }: { rawSpec: string }) {
  const parsed = useMemo(() => tryParseMathFigureSpec(rawSpec), [rawSpec]);
  const svgHtml = useMemo(() => (parsed ? renderMathFigureSvg(parsed) : null), [parsed]);
  const captionHtml = useMemo(
    () => (parsed?.caption ? renderMathCaptionHtml(parsed.caption) : ""),
    [parsed?.caption],
  );
  if (!parsed || !svgHtml) return null;
  return (
    <figure className="devoir-figure">
      <div
        className="devoir-figure-svg"
        dangerouslySetInnerHTML={{ __html: svgHtml }}
      />
      {parsed.caption && (
        <figcaption
          className="devoir-figure-caption"
          dangerouslySetInnerHTML={{ __html: captionHtml }}
        />
      )}
    </figure>
  );
}

function DevoirInlineMath({ content }: { content: string }) {
  const processed = useMemo(
    () => convertVariationTablesToFences(latexPreprocessor.normalizeDelimiters(content || "")),
    [content],
  );
  if (!processed.trim()) return null;
  return (
    <span className="devoir-inline-md">
      <ReactMarkdown
        remarkPlugins={[remarkMath, remarkGfm, remarkBreaks]}
        rehypePlugins={[rehypeRaw, [rehypeKatex, { strict: false, trust: true, throwOnError: false, macros: FICHE_KATEX_MACROS }]]}
        components={{
          p: ({ children }) => <>{children}</>,
          table: ({ children }) => (
            <div className="devoir-ans-table-wrap">
              <table className="devoir-problem-table">{children}</table>
            </div>
          ),
          code: ({ className, children }: any) => {
            const match = /language-(\w+)/.exec(className || "");
            const lang = match?.[1]?.toLowerCase();
            const raw = (Array.isArray(children) ? children.join("") : String(children ?? "")).replace(/\n$/, "");
            if (lang === "mathfigure" || lang === "figure") {
              return <DevoirFigure rawSpec={raw} />;
            }
            if (lang === "variationtable") {
              return <VariationTable spec={raw} compact theme="light" />;
            }
            return <code>{children}</code>;
          },
          pre: ({ node, children, ...props }: any) => {
            const childClass = String(node?.children?.[0]?.properties?.className || "");
            if (childClass.includes("language-mathfigure") || childClass.includes("language-figure") || childClass.includes("language-variationtable")) {
              return <>{children}</>;
            }
            return <pre {...props}>{children}</pre>;
          },
        }}
      >
        {processed}
      </ReactMarkdown>
    </span>
  );
}

function DevoirBlockMath({ latex }: { latex: string }) {
  const wrapped = `$$\n${latex.trim()}\n$$`;
  return (
    <div className="devoir-display-math">
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[[rehypeKatex, { strict: false, trust: true, throwOnError: false, macros: FICHE_KATEX_MACROS }]]}
      >
        {wrapped}
      </ReactMarkdown>
    </div>
  );
}

function DevoirSolverAnswer({ content }: { content: string }) {
  const processed = useMemo(() => {
    if (!content) return "";
    const cleaned = formatSolutionForPdf(
      normalizeBreaksAndSeparators(
        latexPreprocessor
          .normalizeDelimiters(content)
          .replace(/(?:<!--\s*)?\[\[(?:FIGURE_TRIGGER|FIGURE_REQUEST)\s*:[\s\S]*?\]\](?:\s*-->)?/gi, "")
      )
        // Remove orphan leading periods left after display math blocks (e.g. "$$ ... $$\n. Donc")
        .replace(/^[ \t]*\.[ \t]*$/gm, "")
        .replace(/^[ \t]*\.[ \t]+(?=[A-ZÉÈÊÀÇÎÔÙ])/gm, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim(),
    );
    return convertVariationTablesToFences(normalizeNagchiAnswerBlocks(cleaned));
  }, [content]);

  return (
    <div className="nagchi-answer devoir-solver-answer">
      <ReactMarkdown
        remarkPlugins={[remarkMath, remarkGfm, remarkBreaks]}
        rehypePlugins={[rehypeRaw, [rehypeKatex, { strict: false, trust: true, throwOnError: false, macros: FICHE_KATEX_MACROS }]]}
        components={{
          p: ({ children }) => <p className="devoir-ans-p">{children}</p>,
          ul: ({ children }) => <ul className="devoir-ans-ul">{children}</ul>,
          ol: ({ children }) => <ol className="devoir-ans-ol">{children}</ol>,
          li: ({ children }) => <li className="devoir-ans-li">{children}</li>,
          strong: ({ children }) => <strong>{children}</strong>,
          code: ({ className, children }: any) => {
            const match = /language-(\w+)/.exec(className || "");
            const lang = match?.[1]?.toLowerCase();
            const raw = (Array.isArray(children) ? children.join("") : String(children ?? "")).replace(/\n$/, "");
            if (lang === "mathfigure" || lang === "figure") {
              return <DevoirFigure rawSpec={raw} />;
            }
            if (lang === "variationtable") {
              return <VariationTable spec={raw} compact theme="light" />;
            }
            return <code>{children}</code>;
          },
          pre: ({ node, children, ...props }: any) => {
            const childClass = String(node?.children?.[0]?.properties?.className || "");
            if (childClass.includes("language-mathfigure") || childClass.includes("language-figure") || childClass.includes("language-variationtable")) {
              return <>{children}</>;
            }
            return <pre {...props}>{children}</pre>;
          },
          table: ({ children }) => (
            <div className="devoir-ans-table-wrap">
              <table className="devoir-ans-table">{children}</table>
            </div>
          ),
        }}
      >
        {processed}
      </ReactMarkdown>
    </div>
  );
}

/**
 * Crisp vector CSS double cadre matching the PDF Solver AI frame:
 * - Outer red border (`0.9pt solid #dc2626`) at `2.5mm` inset on every A4 edge
 * - Inner black border (`0.9pt solid #000000`) at `5mm` inset on every A4 edge
 * Pure CSS borders stay razor-sharp at every zoom level and DPI (zero SVG stretch distortion).
 */
function SolverStyleDoubleCadre() {
  return (
    <div className="devoir-page-frame" aria-hidden="true">
      <div className="devoir-page-frame-red" />
      <div className="devoir-page-frame-black" />
    </div>
  );
}

function SmileyIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      className="devoir-smiley"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10.5" fill="#fde047" stroke="#000000" strokeWidth="1.2" />
      <circle cx="8.5" cy="9.5" r="1.3" fill="#000000" />
      <circle cx="15.5" cy="9.5" r="1.3" fill="#000000" />
      <path d="M 7.5 14.2 Q 12 18.8 16.5 14.2" fill="none" stroke="#000000" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function DottedLines({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <div className="devoir-dotlines" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="devoir-dotline" />
      ))}
    </div>
  );
}

/**
 * Renders an AI Solver-style blue italic solution DIRECTLY in place of the dotted writing
 * lines (`pointillés`) on Collège DS/Exam corrigés — zero blank dotted padding, zero dotted
 * backdrop behind the text, strictly tight natural height.
 */
function InlineSolutionBlock({
  content,
  density,
}: {
  content: string;
  density: "normal" | "compact" | "tight";
}) {
  return (
    <div className={`devoir-inline-solution devoir-inline-solution-${density}`}>
      <DevoirSolverAnswer content={content} />
    </div>
  );
}

export function DevoirPrintDocument({
  exam,
  teacherName,
  schoolName,
  schoolYear,
  className,
  customTitle,
  semesterOverride,
  durationOverride,
  showExercises,
  showSolutions,
  layoutMode,
  densityOverride = "auto",
}: DevoirPrintDocumentProps) {
  const isCollege = isCollegeLevel(exam.level);
  const isHomework = isHomeworkExam(exam);
  const isCollegeSheet = isCollege && !isHomework;
  const showDottedSpace = showExercises && !showSolutions && isCollegeSheet;
  const isInlineAnswerOnDots = showExercises && showSolutions && isCollegeSheet;
  const needsAutoFit = showExercises && isCollegeSheet;
  const showStudentLine = showExercises && !showSolutions && isCollegeSheet;

  const displayTeacher = formatTeacherDisplay(teacherName);
  const displaySchool = formatSchoolDisplay(schoolName);
  const displayYear = (schoolYear || "2026/2027").trim() || "2026/2027";
  const displaySemester = (semesterOverride || String(exam.semester || 1)).trim();
  const displayShortLevel = formatMoroccanShortLevel(exam.level, exam.stream);
  const displayTitle = getDevoirHeaderTitle(exam, customTitle);
  const displayClass = (className || "").trim() || getDefaultClassPrefix(exam.level);
  const displayDuration = (durationOverride || exam.content?.duration || "").trim();

  const exercises = useMemo(
    () => (Array.isArray(exam.content?.exercises) ? exam.content.exercises : []),
    [exam.content?.exercises],
  );

  const parsedExercises = useMemo(
    () =>
      exercises.map((ex, idx) => {
        const parts = parseExerciseIntoParts(ex.problem || "");
        const solution = ex.solution || "";
        const solMap = isInlineAnswerOnDots ? parseSolutionByQuestion(solution) : null;

        // Track which solution keys match rendered questions so zero solution text is ever lost
        const matchedAnswers = new Map<string, string>();
        let fallbackSolution = solution;
        if (solMap) {
          const usedKeys = new Set<string>();
          const hasPartPrefixes = Object.keys(solMap.byKey).some((k) => /^p\d+:/.test(k));
          const lookup = (partIdx: number, qBadge: string, subBadge?: string): string | null => {
            const base = subBadge ? `${qBadge}-${subBadge}` : qBadge;
            const partKey = `p${partIdx}:${base}`;
            if (solMap.byKey[partKey]) {
              usedKeys.add(partKey);
              if (!hasPartPrefixes || parts.length <= 1) usedKeys.add(base);
              return solMap.byKey[partKey];
            }
            if (!hasPartPrefixes && parts.length <= 1 && solMap.byKey[base]) {
              usedKeys.add(base);
              return solMap.byKey[base];
            }
            // If a flat question "q" in problem has sub-answers "q-a", "q-b"... in solution, combine them inline
            if (!subBadge) {
              const prefix = hasPartPrefixes && parts.length > 1 ? `p${partIdx}:${qBadge}-` : `${qBadge}-`;
              const subEntries = Object.entries(solMap.byKey).filter(
                ([k]) =>
                  k.startsWith(prefix) &&
                  (hasPartPrefixes && parts.length > 1 ? true : !/^p\d+:/.test(k)),
              );
              if (subEntries.length > 0) {
                subEntries.sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
                const combined = subEntries
                  .map(([k, v]) => {
                    usedKeys.add(k);
                    const subLabel = k.split("-").slice(1).join("-");
                    return `**${subLabel})** ${v}`;
                  })
                  .join("\n\n");
                return combined;
              }
            }
            return null;
          };

          let leafTotal = 0;
          let leafMatched = 0;
          parts.forEach((part, pi) => {
            part.questions.forEach((q) => {
              if (q.subQuestions.length > 0) {
                q.subQuestions.forEach((sq) => {
                  leafTotal += 1;
                  const ans = lookup(pi, q.badge, sq.badge);
                  if (ans) {
                    matchedAnswers.set(`p${pi}:${q.badge}-${sq.badge}`, ans);
                    leafMatched += 1;
                  }
                });
              } else {
                leafTotal += 1;
                const ans = lookup(pi, q.badge);
                if (ans) {
                  matchedAnswers.set(`p${pi}:${q.badge}`, ans);
                  leafMatched += 1;
                }
              }
            });
          });

          // Ignore redundant short parent lead-in text (e.g. "Simplifions les nombres :")
          // when every sub-question of that parent already matched inline.
          const redundantParentKeys = new Set<string>();
          parts.forEach((part, pi) => {
            part.questions.forEach((q) => {
              if (q.subQuestions.length === 0) return;
              const allSubsMatched = q.subQuestions.every((sq) =>
                matchedAnswers.has(`p${pi}:${q.badge}-${sq.badge}`),
              );
              if (!allSubsMatched) return;
              const pk = hasPartPrefixes && parts.length > 1 ? `p${pi}:${q.badge}` : q.badge;
              const pVal = (solMap.byKey[pk] || "").trim();
              if (
                pVal &&
                pVal.length <= 140 &&
                !pVal.includes("$$") &&
                !pVal.includes("```") &&
                (/:\s*$/.test(pVal) ||
                  /^(?:calculons|r[ée]solvons|simplifions|r[ée]duisons|comparons|respectons|appliquons|d[ée]veloppons|factorisons|encadrons)\b/i.test(
                    pVal,
                  ))
              ) {
                redundantParentKeys.add(pk);
              }
            });
          });

          // Only render truly unmatched solution pieces in the bottom block
          const leftovers: string[] = [];
          if (solMap.unmapped) leftovers.push(solMap.unmapped);
          for (const [k, val] of Object.entries(solMap.byKey)) {
            const isPartKey = /^p\d+:/.test(k);
            if (hasPartPrefixes && parts.length > 1) {
              if (!isPartKey) continue;
              if (!usedKeys.has(k) && !redundantParentKeys.has(k)) {
                const rawBase = k.replace(/^p\d+:/, "");
                const label = rawBase.includes("-")
                  ? `${rawBase.split("-")[0]}) ${rawBase.split("-")[1]})`
                  : `${rawBase})`;
                leftovers.push(`**${label}** ${val}`);
              }
            } else {
              if (isPartKey) continue;
              if (!usedKeys.has(k) && !redundantParentKeys.has(k)) {
                const label = k.includes("-") ? `${k.split("-")[0]}) ${k.split("-")[1]})` : `${k})`;
                leftovers.push(`**${label}** ${val}`);
              }
            }
          }

          if (leafMatched > 0) {
            fallbackSolution = leftovers.join("\n\n").trim();
          } else {
            fallbackSolution = solution;
          }
        }

        return {
          idx,
          points: ex.points ?? 0,
          solution,
          parts,
          matchedAnswers,
          fallbackSolution,
        };
      }),
    [exercises, isInlineAnswerOnDots],
  );

  // Auto-fit state ONLY for Collège DS/Exam (guarantees 1 or 2 A4 pages cleanly!)
  const [fitState, setFitState] = useState<{
    columns: 1 | 2;
    density: "normal" | "compact" | "tight";
    ready: boolean;
  }>({
    columns: layoutMode === "2" ? 2 : 1,
    density: "normal",
    ready: !needsAutoFit,
  });

  const measureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const signalReady = () => {
      document.documentElement.setAttribute("data-devoir-ready", "true");
      if (!document.getElementById("print-ready")) {
        const div = document.createElement("div");
        div.id = "print-ready";
        document.body.appendChild(div);
      }
    };

    if (!needsAutoFit) {
      setFitState({
        columns: layoutMode === "2" ? 2 : 1,
        density: densityOverride === "compact" ? "compact" : "normal",
        ready: true,
      });
      let cancelled = false;
      const fontsReady = (document as Document & { fonts?: { ready?: Promise<unknown> } }).fonts?.ready;
      Promise.resolve(fontsReady)
        .catch(() => {})
        .finally(() => {
          if (cancelled) return;
          requestAnimationFrame(() => {
            window.dispatchEvent(new Event("resize"));
            requestAnimationFrame(() => {
              if (!cancelled) setTimeout(signalReady, 180);
            });
          });
        });
      return () => {
        cancelled = true;
      };
    }

    // Reset measurement cycle when props change
    setFitState({
      columns: layoutMode === "2" ? 2 : 1,
      density: "normal",
      ready: false,
    });
  }, [needsAutoFit, layoutMode, exam.id, showSolutions, showExercises]);

  useEffect(() => {
    if (!needsAutoFit || fitState.ready) return;

    const timer = setTimeout(() => {
      const el = measureRef.current;
      if (!el) return;

      // 1mm ≈ 3.7795px at 96dpi; usable height per A4 page inside border+spacers = 297-28 = 269mm (~1016px).
      // Reserve extra margin so "Fin... Bon courage" never spills alone onto a 3rd page!
      const MAX_TWO_PAGES_PX = 1890;
      const height = el.scrollHeight;

      if (height <= MAX_TWO_PAGES_PX) {
        setFitState((prev) => ({ ...prev, ready: true }));
        document.documentElement.setAttribute("data-devoir-ready", "true");
        if (!document.getElementById("print-ready")) {
          const div = document.createElement("div");
          div.id = "print-ready";
          document.body.appendChild(div);
        }
        return;
      }

      // Escalate smoothly to keep Collège DS/Exam strictly within 1 or 2 A4 pages!
      if (fitState.columns === 1 && fitState.density === "normal") {
        setFitState({ columns: 1, density: "compact", ready: false });
      } else if (layoutMode !== "1" && fitState.columns === 1 && fitState.density === "compact") {
        setFitState({ columns: 2, density: "compact", ready: false });
      } else if (fitState.density !== "tight") {
        setFitState({ columns: layoutMode === "1" ? 1 : 2, density: "tight", ready: false });
      } else {
        setFitState((prev) => ({ ...prev, ready: true }));
        document.documentElement.setAttribute("data-devoir-ready", "true");
        if (!document.getElementById("print-ready")) {
          const div = document.createElement("div");
          div.id = "print-ready";
          document.body.appendChild(div);
        }
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [needsAutoFit, fitState, layoutMode]);

  const effectiveCols = layoutMode === "2" ? 2 : layoutMode === "1" ? 1 : fitState.columns;
  const effectiveDensity =
    densityOverride === "compact"
      ? "compact"
      : densityOverride === "comfortable"
        ? "comfortable"
        : densityOverride === "normal"
          ? "normal"
          : fitState.density;
  const dotDensity: "normal" | "compact" | "tight" =
    effectiveDensity === "comfortable" ? "normal" : effectiveDensity;

  const renderSubQuestion = (
    sq: DevoirSubQuestion,
    key: string,
    inlineAnswer?: string,
  ) => {
    const dotCount = showDottedSpace
      ? estimateDottedLines(sq.body, sq.pointsValue, sq.displayMath.length > 0, dotDensity)
      : 0;
    return (
      <div key={key} className="devoir-subq">
        <div className="devoir-q-row">
          <span className="devoir-badge-sub">{sq.badge}</span>
          <div className="devoir-q-content">
            <div className="devoir-q-line">
              <span className={`devoir-q-text ${sq.pointsText ? "" : "devoir-q-text-full"}`}>
                <DevoirInlineMath content={sq.body} />
              </span>
              {sq.pointsText && (
                <>
                  <span className="devoir-leader" aria-hidden="true" />
                  <span className="devoir-pts">{sq.pointsText}</span>
                </>
              )}
            </div>
            {sq.displayMath.map((m, mi) => (
              <DevoirBlockMath key={mi} latex={m} />
            ))}
            {sq.figures.map((f, fi) => (
              <DevoirFigure key={fi} rawSpec={f} />
            ))}
            {isInlineAnswerOnDots && inlineAnswer ? (
              <InlineSolutionBlock content={inlineAnswer} density={dotDensity} />
            ) : dotCount > 0 ? (
              <DottedLines count={dotCount} />
            ) : null}
          </div>
        </div>
      </div>
    );
  };

  const renderQuestion = (
    q: DevoirQuestion,
    key: string,
    partIdx: number,
    matchedAnswers: Map<string, string>,
  ) => {
    const hasSubs = q.subQuestions.length > 0;
    const dotCount = showDottedSpace && !hasSubs
      ? estimateDottedLines(q.body, q.pointsValue, q.displayMath.length > 0, dotDensity)
      : 0;
    const qInlineAnswer = !hasSubs && isInlineAnswerOnDots ? matchedAnswers.get(`p${partIdx}:${q.badge}`) : undefined;

    return (
      <div key={key} className="devoir-q">
        <div className="devoir-q-row">
          <span className="devoir-badge-q">{q.badge}</span>
          <div className="devoir-q-content">
            {(q.body || q.pointsText) && (
              <div className="devoir-q-line">
                <span className={`devoir-q-text ${!hasSubs && q.pointsText ? "" : "devoir-q-text-full"}`}>
                  <DevoirInlineMath content={q.body} />
                </span>
                {!hasSubs && q.pointsText && (
                  <>
                    <span className="devoir-leader" aria-hidden="true" />
                    <span className="devoir-pts">{q.pointsText}</span>
                  </>
                )}
              </div>
            )}
            {q.displayMath.map((m, mi) => (
              <DevoirBlockMath key={mi} latex={m} />
            ))}
            {q.figures.map((f, fi) => (
              <DevoirFigure key={fi} rawSpec={f} />
            ))}
            {isInlineAnswerOnDots && qInlineAnswer ? (
              <InlineSolutionBlock content={qInlineAnswer} density={dotDensity} />
            ) : dotCount > 0 ? (
              <DottedLines count={dotCount} />
            ) : null}
            {hasSubs && (
              <div className="devoir-subq-list">
                {q.subQuestions.map((sq, si) =>
                  renderSubQuestion(
                    sq,
                    `${key}-s${si}`,
                    isInlineAnswerOnDots ? matchedAnswers.get(`p${partIdx}:${q.badge}-${sq.badge}`) : undefined,
                  ),
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const headerBlock = (
    <>
      <div className="devoir-header-box">
        <div className="devoir-header-row">
          <div className="devoir-hdr-left devoir-hdr-prof">
            <span className="devoir-script">Pr</span> : <span className="devoir-script">{displayTeacher}</span>
          </div>
          <div className="devoir-hdr-center devoir-hdr-title">
            {displayTitle}
            {showSolutions ? <span className="devoir-hdr-corrige"> — Corrigé</span> : null}
          </div>
          <div className="devoir-hdr-right devoir-hdr-school">
            {displaySchool}
          </div>
        </div>
        <div className="devoir-header-row devoir-header-row-bottom">
          <div className="devoir-hdr-left devoir-hdr-year">
            {displayYear}
          </div>
          <div className="devoir-hdr-center devoir-hdr-sem">
            <span className="devoir-script">S</span>emestre {displaySemester}
            {displayDuration && !isHomework ? (
              <span className="devoir-hdr-dur"> &nbsp;•&nbsp; Durée : {displayDuration}</span>
            ) : null}
          </div>
          <div className="devoir-hdr-right devoir-hdr-level">
            {displayShortLevel}
          </div>
        </div>
      </div>
      <div className="devoir-purple-cyan-rule" />
      {showStudentLine && (
        <div className="devoir-student-row">
          <span className="devoir-student-name-label">Nom et prénom :</span>
          <span className="devoir-student-dotfill" />
          <span className="devoir-student-class">Classe : {displayClass}</span>
          <span className="devoir-student-num">N° : ........</span>
        </div>
      )}
    </>
  );

  const exercisesBlock = (
    <div
      className={`devoir-exercises ${effectiveCols === 2 ? "devoir-two-col" : ""} devoir-density-${effectiveDensity}`}
    >
      {parsedExercises.map(({ idx, points, solution, parts, matchedAnswers, fallbackSolution }) => {
        const bottomSolution = isInlineAnswerOnDots ? fallbackSolution : solution;
        return (
          <section key={idx} className="devoir-exercise">
            <div className="devoir-ex-header">
              <span className="devoir-ex-title">Exercice {idx + 1}</span>
            </div>
            <div className="devoir-ex-points-row">
              <span className="devoir-leader" aria-hidden="true" />
              <span className="devoir-ex-points">{formatExerciseTotalPoints(points)}</span>
            </div>

            {showExercises && (
              <div className="devoir-ex-body">
                {parts.map((part, pi) => (
                  <div key={pi} className={part.partTitle ? "devoir-part-group" : ""}>
                    {part.partTitle && (
                      <h4 className="devoir-part-title">
                        <DevoirInlineMath content={part.partTitle} />
                      </h4>
                    )}
                    {part.intros.map((blk, bi) =>
                      blk.kind === "math" ? (
                        <DevoirBlockMath key={bi} latex={blk.content} />
                      ) : blk.kind === "figure" ? (
                        <DevoirFigure key={bi} rawSpec={blk.content} />
                      ) : (
                        <p key={bi} className="devoir-intro-p">
                          <DevoirInlineMath content={blk.content} />
                        </p>
                      ),
                    )}
                    {part.questions.length > 0 && (
                      <div className="devoir-q-list">
                        {part.questions.map((q, qi) =>
                          renderQuestion(q, `ex${idx}-p${pi}-q${qi}`, pi, matchedAnswers),
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {showSolutions && (!isInlineAnswerOnDots || Boolean(bottomSolution?.trim())) && (
              <div className="devoir-solution-block">
                <div className="devoir-solution-label">
                  {isInlineAnswerOnDots && matchedAnswers.size > 0 ? "Complément de solution :" : "Solution :"}
                </div>
                <DevoirSolverAnswer content={bottomSolution || "*Aucune solution fournie*"} />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );

  const closingFooter = (
    <div className="devoir-closing">
      <span>Fin... Bon courage</span>
      <SmileyIcon />
    </div>
  );

  return (
    <div
      className="devoir-document-root"
      data-devoir-ready={fitState.ready ? "true" : "false"}
      data-devoir-columns={String(effectiveCols)}
      data-devoir-density={effectiveDensity}
    >
      <style dangerouslySetInnerHTML={{ __html: DEVOIR_PRINT_CSS }} />

      {/* Repeating crisp Solver-AI-style double cadre on every printed A4 page */}
      <SolverStyleDoubleCadre />

      {/* Screen preview wrapper showing authentic A4 margins; Print uses table spacers so pages never clip the border */}
      <div className="devoir-print-shell" ref={measureRef}>
        <table className="devoir-layout-table">
          <thead>
            <tr>
              <td>
                <div className="devoir-page-spacer-top" />
              </td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="devoir-content-cell">
                {headerBlock}
                {exercisesBlock}
                {closingFooter}
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td>
                <div className="devoir-page-spacer-bottom" />
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

const DEVOIR_PRINT_CSS = `
  @page {
    size: A4 portrait;
    margin: 0;
  }

  .devoir-document-root {
    background: #ffffff;
    color: #000000;
    font-family: var(--font-devoir-serif), "Tinos", "Times New Roman", "Liberation Serif", Georgia, serif;
    font-size: 10.5pt;
    line-height: 1.38;
    min-height: 100vh;
    position: relative;
    text-rendering: geometricPrecision;
    -webkit-font-smoothing: antialiased;
  }

  .devoir-document-root * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  /* Crisp vector double cadre matching PDF Solver AI (2.5mm red outer + 5mm black inner) */
  .devoir-page-frame {
    position: fixed;
    top: 0;
    left: 0;
    width: 210mm;
    height: 297mm;
    pointer-events: none;
    z-index: 9999;
  }
  .devoir-page-frame-red {
    position: absolute;
    top: 2.5mm;
    left: 2.5mm;
    right: 2.5mm;
    bottom: 2.5mm;
    border: 0.9pt solid #dc2626;
  }
  .devoir-page-frame-black {
    position: absolute;
    top: 5mm;
    left: 5mm;
    right: 5mm;
    bottom: 5mm;
    border: 0.9pt solid #000000;
  }

  /* Keep screen preview crisp like an A4 sheet with identical double cadre */
  @media screen {
    .devoir-document-root {
      background: #e2e8f0;
      padding: 16px 0 32px;
    }
    .devoir-page-frame {
      display: none;
    }
    .devoir-print-shell {
      width: 210mm;
      max-width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: #ffffff;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.2);
      position: relative;
      overflow-x: hidden;
    }
    .devoir-print-shell::before {
      content: "";
      position: absolute;
      inset: 2.5mm;
      border: 0.9pt solid #dc2626;
      pointer-events: none;
      z-index: 50;
    }
    .devoir-print-shell::after {
      content: "";
      position: absolute;
      inset: 5mm;
      border: 0.9pt solid #000000;
      pointer-events: none;
      z-index: 51;
    }
    .devoir-content-cell {
      padding: 11mm 11mm 12mm 11mm;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      overflow-wrap: break-word;
      word-break: normal;
    }
    .devoir-page-spacer-top,
    .devoir-page-spacer-bottom {
      height: 0;
    }
  }

  @media print {
    html, body {
      background: #ffffff !important;
      color: #000000 !important;
      margin: 0 !important;
      padding: 0 !important;
      width: 210mm !important;
    }
    .devoir-document-root {
      background: #ffffff !important;
      padding: 0 !important;
      margin: 0 !important;
    }
    .devoir-print-shell {
      width: 210mm;
      max-width: 210mm;
      margin: 0;
      padding: 0;
      box-shadow: none;
      border: none;
      outline: none;
      overflow: visible;
    }
    .devoir-page-frame {
      display: block;
    }
    .devoir-page-spacer-top {
      height: 11mm;
    }
    .devoir-page-spacer-bottom {
      height: 11mm;
    }
    .devoir-content-cell {
      padding: 0 11mm;
      vertical-align: top;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      overflow-wrap: break-word;
      word-break: normal;
    }
  }

  .devoir-layout-table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
  }
  .devoir-layout-table thead {
    display: table-header-group;
  }
  .devoir-layout-table tfoot {
    display: table-footer-group;
  }

  /* ---- Header Banner (tcolorbox gradient match) ---- */
  .devoir-header-box {
    background: linear-gradient(to bottom, #d6e4ff 0%, #eaf1ff 100%);
    border-top: 1px solid #93a7cb;
    border-bottom: 1px solid #93a7cb;
    border-left: 2px solid #ffffff;
    border-right: 2px solid #ffffff;
    border-radius: 3px;
    padding: 9px 14px 8px;
    margin-bottom: 7px;
  }

  .devoir-header-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: baseline;
    gap: 10px;
  }

  .devoir-header-row-bottom {
    margin-top: 8px;
  }

  .devoir-hdr-left {
    text-align: left;
    font-weight: 700;
    font-size: 10.5pt;
    color: #000000;
    min-width: 0;
    overflow-wrap: break-word;
  }

  .devoir-hdr-prof {
    text-decoration: none;
  }
  .devoir-hdr-prof .devoir-script:last-child {
    text-decoration: underline;
    text-decoration-thickness: 0.7px;
    text-underline-offset: 2px;
  }

  .devoir-script {
    font-family: var(--font-devoir-script), "Gelasio", "Georgia", "Palatino Linotype", "Times New Roman", serif;
    font-style: italic;
  }

  .devoir-hdr-center {
    text-align: center;
    font-weight: 700;
    font-size: 11.5pt;
    white-space: nowrap;
  }

  .devoir-hdr-title {
    color: #0000d6;
  }

  .devoir-hdr-corrige {
    color: #1546b8;
    font-style: italic;
    font-size: 10.5pt;
  }

  .devoir-hdr-sem {
    color: #c026d3;
    font-size: 10.5pt;
  }

  .devoir-hdr-dur {
    color: #334155;
    font-weight: 600;
    font-size: 9pt;
  }

  .devoir-hdr-right {
    text-align: right;
    font-weight: 700;
    font-size: 10.5pt;
    color: #000000;
    min-width: 0;
    overflow-wrap: break-word;
    white-space: normal;
  }
  .devoir-hdr-level {
    white-space: nowrap;
  }

  .devoir-purple-cyan-rule {
    height: 1.6px;
    width: 100%;
    background: linear-gradient(to right, #9333ea 0%, #6366f1 50%, #06b6d4 100%);
    margin: 6px 0 8px;
  }

  .devoir-student-row {
    display: flex;
    align-items: baseline;
    gap: 8px;
    font-style: italic;
    font-size: 10pt;
    color: #000000;
    margin: 6px 0 10px;
  }

  .devoir-student-dotfill {
    flex: 1;
    border-bottom: 1.1px dotted #1e293b;
    transform: translateY(-2px);
    min-width: 40px;
  }

  .devoir-student-class,
  .devoir-student-num {
    white-space: nowrap;
  }

  /* ---- Exercises ---- */
  .devoir-exercises {
    display: block;
  }

  .devoir-two-col {
    column-count: 2;
    column-gap: 7mm;
    column-rule: 0.5pt solid #64748b;
  }

  .devoir-two-col .katex {
    font-size: 0.84em;
    white-space: normal;
  }
  .devoir-two-col .katex .base {
    white-space: nowrap;
  }
  .devoir-two-col .katex-display {
    font-size: 0.84em;
    overflow: hidden;
  }
  .devoir-two-col .devoir-inline-solution {
    max-width: 100%;
    overflow-wrap: break-word;
    word-break: normal;
  }
  .devoir-two-col .devoir-ans-table {
    font-size: 7.6pt;
  }
  .devoir-two-col .devoir-problem-table {
    font-size: 7.8pt;
  }
  .devoir-two-col .devoir-q-text {
    font-size: 8.2pt;
    line-height: 1.24;
  }
  .devoir-two-col .devoir-intro-p {
    font-size: 8.1pt;
    line-height: 1.22;
  }
  .devoir-two-col .devoir-q-list,
  .devoir-two-col .devoir-subq-list {
    gap: 1.5px;
  }
  .devoir-two-col .devoir-ans-table th,
  .devoir-two-col .devoir-ans-table td,
  .devoir-two-col .devoir-problem-table th,
  .devoir-two-col .devoir-problem-table td {
    padding: 1px 3px;
  }

  .devoir-exercise {
    margin-bottom: 10px;
  }
  .devoir-density-compact .devoir-exercise {
    margin-bottom: 5px;
  }
  .devoir-density-tight .devoir-exercise {
    margin-bottom: 4px;
  }

  .devoir-two-col .devoir-exercise {
    break-inside: auto;
    margin-bottom: 8px;
  }

  .devoir-ex-header {
    margin-top: 4px;
    break-after: avoid;
    page-break-after: avoid;
  }

  .devoir-ex-title {
    color: #0000cc;
    font-weight: 700;
    font-size: 11.5pt;
  }

  .devoir-ex-points-row {
    display: flex;
    align-items: baseline;
    gap: 6px;
    margin: 1px 0 6px;
    break-after: avoid;
    page-break-after: avoid;
  }

  .devoir-ex-points {
    font-size: 10pt;
    color: #000000;
    white-space: nowrap;
  }

  .devoir-leader {
    flex: 1;
    min-width: 16px;
    height: 2px;
    background-image: radial-gradient(circle, #334155 0.65px, transparent 0.78px);
    background-size: 3.4px 2px;
    background-repeat: repeat-x;
    background-position: left bottom;
    transform: translateY(-2.5px);
    margin: 0 4px;
    print-color-adjust: exact !important;
    -webkit-print-color-adjust: exact !important;
  }

  .devoir-part-group {
    margin-top: 5px;
  }

  .devoir-part-title {
    font-size: 10pt;
    font-weight: 700;
    color: #000099;
    margin: 4px 0 3px;
    break-after: avoid;
    page-break-after: avoid;
  }

  .devoir-intro-p {
    margin: 2px 0 4px;
    font-size: 10.2pt;
    color: #000000;
    break-after: avoid;
    page-break-after: avoid;
  }

  /* ---- Questions & Badges (cyan 1 / yellow a) ---- */
  .devoir-q-list {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .devoir-q {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .devoir-q-row {
    display: flex;
    align-items: flex-start;
    gap: 6px;
  }

  .devoir-badge-q {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: #80e5ff;
    color: #000000;
    font-weight: 700;
    font-size: 9.2pt;
    min-width: 16px;
    height: 16px;
    padding: 0 3px;
    line-height: 1;
    margin-top: 1px;
    flex-shrink: 0;
  }

  .devoir-badge-sub {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: #ffff33;
    color: #000000;
    font-weight: 700;
    font-size: 8.8pt;
    min-width: 15px;
    height: 15px;
    padding: 0 3px;
    line-height: 1;
    margin-top: 2px;
    flex-shrink: 0;
  }

  .devoir-q-content {
    flex: 1;
    min-width: 0;
  }

  .devoir-q-line {
    display: flex;
    align-items: baseline;
    gap: 2px;
    flex-wrap: nowrap;
    padding-bottom: 2px;
  }

  .devoir-q-text {
    font-size: 10pt;
    line-height: 1.55;
    color: #000000;
    max-width: calc(100% - 58px);
  }
  .devoir-q-text-full {
    max-width: 100%;
    flex: 1;
  }
  .devoir-problem-table {
    border-collapse: collapse;
    font-size: 9pt;
    color: #000000;
    margin: 4px auto;
  }
  .devoir-problem-table th,
  .devoir-problem-table td {
    border: 0.7px solid #334155;
    padding: 2px 6px;
    text-align: center;
  }

  .devoir-pts {
    font-style: italic;
    font-weight: 700;
    font-size: 8.5pt;
    color: #000000;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .devoir-subq-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 4px;
  }

  .devoir-subq {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  /* ---- KaTeX tuning inside devoir ---- */
  .devoir-document-root .katex {
    font-size: 1em;
    color: #000000;
  }

  .devoir-display-math {
    margin: 3px 0 4px;
    text-align: center;
    break-inside: avoid;
  }
  .devoir-display-math .katex-display {
    margin: 2px 0;
    overflow: visible;
  }
  .devoir-document-root .katex-display:has(.hline):has(.vertical-separator) {
    display: block;
    width: fit-content;
    max-width: 100%;
    margin: 6px auto;
    padding: 6px 10px;
    border: 0.9px solid #64748b;
    border-radius: 4px;
    background: #f8fafc;
  }
  .devoir-document-root .nagchi-answer .katex-display:has(.hline):has(.vertical-separator) {
    border-color: #60a5fa;
    background: #eff6ff;
  }
  .devoir-document-root .katex-display:has(.hline):has(.vertical-separator) .arraycolsep {
    width: 0.78em;
  }
  .devoir-document-root .katex-display:has(.hline):has(.vertical-separator) .hline {
    border-bottom-width: 1.1px !important;
  }

  /* ---- Crisp LaTeX \dotfill answer lines (Collège DS / Exam ONLY) ---- */
  .devoir-dotlines {
    margin-top: 3px;
    margin-bottom: 3px;
    padding-left: 1px;
  }

  .devoir-dotline {
    height: 6.2mm;
    width: 100%;
    background-image: radial-gradient(circle, #334155 0.7px, transparent 0.85px);
    background-size: 3.6px 2px;
    background-repeat: repeat-x;
    background-position: left bottom 0.6mm;
    print-color-adjust: exact !important;
    -webkit-print-color-adjust: exact !important;
  }

  /* ---- Inline AI Solver answers replacing dotted writing space (Collège DS/Exam corrigé) ---- */
  .devoir-inline-solution {
    margin: 1.5px 0 3px 0;
    padding: 1px 2px 1px 6px;
    border-left: 1.6px solid #93c5fd;
    background: transparent;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .devoir-inline-solution .nagchi-answer,
  .devoir-inline-solution .devoir-solver-answer {
    margin: 0 !important;
    font-size: 9.2pt;
    line-height: 1.38;
  }
  .devoir-inline-solution-compact .nagchi-answer,
  .devoir-inline-solution-compact .devoir-solver-answer {
    font-size: 8.55pt;
    line-height: 1.28;
  }
  .devoir-inline-solution-tight .nagchi-answer,
  .devoir-inline-solution-tight .devoir-solver-answer {
    font-size: 7.8pt;
    line-height: 1.22;
  }
  .devoir-inline-solution .devoir-ans-p {
    margin: 0 0 1.5px 0 !important;
    line-height: inherit;
  }
  .devoir-inline-solution .devoir-ans-p:last-child {
    margin-bottom: 0 !important;
  }
  .devoir-inline-solution .katex-display {
    margin: 1.5px 0 !important;
    padding: 0 !important;
    text-align: left !important;
  }
  .devoir-inline-solution .devoir-ans-table-wrap,
  .devoir-inline-solution .devoir-figure {
    margin: 2px 0;
  }

  /* Density scaling for strict 1-2 page fit on Collège DS */
  .devoir-density-compact {
    font-size: 9.4pt;
    line-height: 1.28;
  }
  .devoir-density-compact .devoir-q-text,
  .devoir-density-compact .devoir-intro-p {
    font-size: 9.2pt;
    line-height: 1.28;
  }
  .devoir-density-compact .devoir-dotline {
    height: 5mm;
  }
  .devoir-density-compact .devoir-q-list,
  .devoir-density-compact .devoir-subq-list {
    gap: 2.5px;
  }

  .devoir-density-tight {
    font-size: 8.8pt;
    line-height: 1.22;
  }
  .devoir-density-tight .devoir-q-text,
  .devoir-density-tight .devoir-intro-p {
    font-size: 8.7pt;
    line-height: 1.22;
  }
  .devoir-density-tight .devoir-dotline {
    height: 4.3mm;
  }
  .devoir-density-tight .devoir-q-list,
  .devoir-density-tight .devoir-subq-list {
    gap: 2px;
  }

  /* ---- Figures ---- */
  .devoir-figure {
    margin: 6px auto;
    text-align: center;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .devoir-figure-svg svg {
    max-width: 100%;
    max-height: 50mm;
    height: auto;
    margin: 0 auto;
    display: block;
  }
  .devoir-figure-caption {
    font-size: 8.5pt;
    color: #334155;
    font-style: italic;
    margin-top: 2px;
  }

  /* ---- Corrigé styled EXACTLY like AI Solver (.nagchi-answer) ---- */
  .devoir-solution-block {
    margin-top: 10px;
    padding-top: 7px;
    border-top: 0.75px dotted #cbd5e1;
  }

  .devoir-solution-label {
    font-family: var(--font-devoir-script), "Gelasio", Georgia, "Cambria", "Times New Roman", serif;
    font-style: italic;
    font-weight: 700;
    font-size: 9.8pt;
    color: #1546b8;
    text-decoration: underline;
    text-underline-offset: 2px;
    margin-bottom: 3px;
    break-after: avoid;
    page-break-after: avoid;
  }

  .devoir-document-root .nagchi-answer,
  .devoir-document-root .devoir-solver-answer {
    color: #1546b8;
    font-family: var(--font-devoir-script), "Gelasio", Georgia, "Cambria", "Times New Roman", serif;
    font-style: italic;
    font-size: 9.6pt;
    line-height: 1.48;
    margin: 0 0 6px 0;
    padding: 0;
    border: none;
    background: transparent;
    max-width: 100%;
    min-width: 0;
    overflow-wrap: break-word;
    word-break: normal;
  }

  .devoir-document-root .nagchi-answer .devoir-ans-p {
    color: #1546b8;
    margin: 0 0 3px 0;
    text-align: left;
    max-width: 100%;
    overflow-wrap: break-word;
    orphans: 3;
    widows: 3;
  }
  .devoir-document-root .nagchi-answer .devoir-ans-p:has(+ .devoir-ans-ul),
  .devoir-document-root .nagchi-answer .devoir-ans-p:has(+ .devoir-ans-ol) {
    break-after: avoid;
    page-break-after: avoid;
  }
  .devoir-document-root .nagchi-answer .devoir-ans-ul,
  .devoir-document-root .nagchi-answer .devoir-ans-ol {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .devoir-document-root[data-devoir-density="comfortable"] .nagchi-answer,
  .devoir-document-root[data-devoir-density="comfortable"] .devoir-solver-answer {
    font-size: 10.6pt;
    line-height: 1.72;
  }
  .devoir-document-root[data-devoir-density="comfortable"] .devoir-q-text,
  .devoir-document-root[data-devoir-density="comfortable"] .devoir-intro-p {
    font-size: 11pt;
    line-height: 1.48;
  }
  .devoir-document-root[data-devoir-density="compact"] .devoir-solver-answer {
    font-size: 9pt;
    line-height: 1.44;
  }
  .devoir-document-root .nagchi-answer .devoir-ans-ul {
    color: #1546b8;
    list-style-type: disc;
    list-style-position: outside;
    margin: 2px 0 4px 0;
    padding-left: 16px;
  }
  .devoir-document-root .nagchi-answer .devoir-ans-ol {
    color: #1546b8;
    list-style-type: decimal;
    list-style-position: outside;
    margin: 2px 0 4px 0;
    padding-left: 18px;
  }
  .devoir-document-root .nagchi-answer .devoir-ans-li {
    color: #1546b8;
    margin-bottom: 1.5px;
  }
  .devoir-document-root .nagchi-answer strong {
    color: #1546b8;
    font-weight: 700;
  }
  .devoir-document-root .nagchi-answer .katex {
    color: #1546b8 !important;
    font-style: normal !important;
    font-size: 1.02em;
  }
  .devoir-document-root .nagchi-answer .katex * {
    color: #1546b8 !important;
  }
  .devoir-document-root .nagchi-answer .katex-display {
    margin: 2px 0;
    padding: 0.5px 0;
    text-align: left;
    overflow: visible;
    max-width: 100%;
    font-size: 0.93em;
  }
  .devoir-document-root .nagchi-answer .katex-display > .katex {
    text-align: left;
    white-space: normal;
  }
  .devoir-document-root .nagchi-answer .katex {
    overflow-wrap: break-word;
  }
  .devoir-document-root .devoir-q-text,
  .devoir-document-root .devoir-intro-p,
  .devoir-document-root .devoir-q-content,
  .devoir-document-root .devoir-inline-solution,
  .devoir-document-root .devoir-solution-block {
    max-width: 100%;
    min-width: 0;
    overflow-wrap: break-word;
  }
  .devoir-document-root .nagchi-answer .devoir-figure-svg svg,
  .devoir-document-root .nagchi-answer .devoir-figure-caption {
    color: #000000;
    font-style: normal;
  }

  /* Keep modern VariationTable crisp, upright, and semantically colored inside blue italic solutions */
  .devoir-document-root .variation-table-root {
    margin: 4px auto;
    font-style: normal;
    break-inside: avoid;
    page-break-inside: avoid;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  .devoir-document-root .nagchi-answer .variation-table-root .katex,
  .devoir-document-root .nagchi-answer .variation-table-root .katex * {
    color: #0f172a !important;
    font-style: normal !important;
  }

  .devoir-ans-table-wrap {
    margin: 4px 0;
    overflow: visible;
    break-inside: avoid;
  }
  .devoir-ans-table {
    border-collapse: collapse;
    font-size: 9pt;
    color: #1546b8;
  }
  .devoir-ans-table th,
  .devoir-ans-table td {
    border: 0.7px solid #1546b8;
    padding: 2px 6px;
    text-align: center;
  }

  .devoir-document-root[data-devoir-density="tight"] .devoir-closing {
    margin-top: 4px;
    padding-top: 2px;
    font-size: 9pt;
  }
  .devoir-document-root[data-devoir-columns="2"] .devoir-exercises {
    column-fill: auto;
  }
  .devoir-document-root[data-devoir-columns="2"] .devoir-closing {
    position: relative;
  }
  .devoir-closing {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 12px;
    padding-top: 4px;
    font-family: var(--font-devoir-script), "Gelasio", Georgia, "Times New Roman", serif;
    font-style: italic;
    font-size: 10pt;
    color: #000000;
    break-inside: avoid;
  }
  .devoir-smiley {
    display: inline-block;
    vertical-align: middle;
  }
`;
