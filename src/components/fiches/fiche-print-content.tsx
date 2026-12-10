"use client";

import { useEffect, useState, useRef } from "react";
import { FicheContentRenderer } from "./fiche-content-renderer";
import { latexPreprocessor } from "@/lib/latex-preprocessor";
import { formatFicheHtmlText } from "@/lib/latex-repair";
import "katex/dist/katex.min.css";

interface FichePrintContentProps {
  fiche: any;
  isPrintView?: boolean;
}

// Component to render text with LaTeX math support
function LatexText({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const clean = formatFicheHtmlText(content || "");
  const normalized = clean ? latexPreprocessor.normalizeLatex(clean) : "";

  useEffect(() => {
    if (typeof window !== "undefined" && containerRef.current && normalized) {
      const renderMath = async () => {
        try {
          const renderMathInElement = (
            await import("katex/dist/contrib/auto-render.min.js")
          ).default;
          if (containerRef.current) {
            renderMathInElement(containerRef.current, {
              delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "$", right: "$", display: false },
                { left: "\\[", right: "\\]", display: true },
                { left: "\\(", right: "\\)", display: false },
              ],
              throwOnError: false,
              strict: false,
            });
          }
        } catch (error) {
          console.error("Error rendering LaTeX math:", error);
        }
      };

      setTimeout(renderMath, 30);
    }
  }, [normalized]);

  if (!content) return null;

  return (
    <div
      ref={containerRef}
      className={className}
      dangerouslySetInnerHTML={{ __html: normalized }}
    />
  );
}

function BulletList({ text }: { text: string }) {
  if (!text)
    return (
      <span className="italic" style={{ color: "#666666" }}>
        Non spécifié
      </span>
    );
  const items = text
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <ul
      className="list-disc list-inside space-y-1 text-xs"
      style={{ color: "#111111" }}
    >
      {items.map((item, idx) => (
        <li key={idx}>
          <LatexText
            content={item.replace(/^[•\-\*]\s*/, "")}
            className="inline"
          />
        </li>
      ))}
    </ul>
  );
}

export function FichePrintContent({ fiche }: FichePrintContentProps) {
  const [sessions, setSessions] = useState<any[]>([]);
  const [sessionChunks, setSessionChunks] = useState<any[][]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      let parsed: any[] = [];
      if (typeof fiche.content === "string") {
        parsed = JSON.parse(fiche.content);
      } else if (Array.isArray(fiche.content)) {
        parsed = fiche.content;
      }

      // Normalize all items to 4-column structured sessions
      const normalized = parsed.map((item: any, idx: number) => {
        return {
          id: item.id || `session-${idx + 1}`,
          title: item.title || item.type || `Séance ${idx + 1}`,
          duration: item.duration || "",
          demarche: item.demarche || item.content || "",
          traceEcrite: item.traceEcrite || item.content || "",
          evaluation: item.evaluation || item.observations || "",
        };
      });

      setSessions(normalized);
    } catch (e) {
      console.error("Error parsing fiche content", e);
    }
  }, [fiche.content]);

  if (!mounted) return null;

  const teacherNameClean = fiche.teacherName || "";

  useEffect(() => {
    if (sessions.length === 0) {
      setSessionChunks([[]]);
      return;
    }

    const timer = window.setTimeout(() => {
      const measureRows = Array.from(
        document.querySelectorAll<HTMLElement>(
          "[data-fiche-session-measure] tr",
        ),
      );

      if (measureRows.length !== sessions.length) {
        setSessionChunks([sessions]);
        return;
      }

      const rowHeights = measureRows.map(
        (row) => row.getBoundingClientRect().height,
      );
      const regularPageHeight = 620;
      const finalPageHeight = 500;
      const chunks: any[][] = [];
      let chunk: any[] = [];
      let height = 0;

      sessions.forEach((session, index) => {
        const rowHeight = rowHeights[index] || 90;
        const isPotentialFinal = index === sessions.length - 1;
        const availableHeight = isPotentialFinal
          ? finalPageHeight
          : regularPageHeight;

        if (chunk.length > 0 && height + rowHeight > availableHeight) {
          chunks.push(chunk);
          chunk = [];
          height = 0;
        }

        chunk.push(session);
        height += rowHeight;
      });

      if (chunk.length > 0) chunks.push(chunk);
      setSessionChunks(chunks);
    }, 180);

    return () => window.clearTimeout(timer);
  }, [mounted, sessions]);

  // Total pages = Page 1 (Admin/Pedagogical) + Session Pages
  // If the last session page already has 2 sessions, we could have Bilan with it or on its own page
  const totalPages = 1 + sessionChunks.length;

  const renderHeader = (pageNumber: number) => (
    <div className="flex justify-between items-center text-[10px] font-sans text-[#1B3A5C] pb-1.5 mb-3 border-b-2 border-[#1B3A5C]">
      <div className="font-bold">
        {fiche.subject || "Mathématiques"} ---{" "}
        {fiche.stream || fiche.gradeLevel || "TCSF"}
      </div>
      <div>
        Fiche pédagogique ---{" "}
        <LatexText
          content={fiche.lessonTitle || "Arithmétique dans ℕ"}
          className="inline"
        />
      </div>
      <div className="font-semibold">{teacherNameClean}</div>
    </div>
  );

  const renderFooter = (pageNumber: number) => (
    <div className="mt-auto pt-2 border-t border-[#C9D2DC] flex justify-between items-center text-[10px] font-sans text-[#1B3A5C]">
      <span className="font-normal" style={{ color: "#111111" }} />
      <span className="font-bold bg-white px-2 py-0.5 rounded border border-slate-300">
        Page {pageNumber} / {totalPages}
      </span>
      <span className="font-normal" style={{ color: "#111111" }}>
        {teacherNameClean}
      </span>
    </div>
  );

  return (
    <div
      className="fiche-document-root font-serif text-xs leading-relaxed"
      style={{ color: "#111111", backgroundColor: "#ffffff" }}
    >
      <style>{`
        #pdf-border-red, #pdf-border-black { display: none !important; }

        .fiche-document-root,
        .fiche-document-root * {
          color: #111111;
        }

        .fiche-document-root {
          width: 100%;
          background: #ffffff;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 11px;
          line-height: 1.42;
        }

        .fiche-document-root .katex,
        .fiche-document-root .katex * {
          color: #111111 !important;
        }

        .a4-page-sheet {
          width: 210mm;
          height: 297mm;
          min-height: 297mm;
          max-height: 297mm;
          background: #ffffff;
          margin: 18px auto;
          padding: 12mm 12mm 10mm 12mm;
          box-shadow: 0 4px 14px rgba(17, 17, 17, 0.12);
          border: 1px solid #d6dde5;
          border-radius: 3px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .a4-page-sheet.page-landscape {
          width: 297mm;
          height: 210mm;
          min-height: 210mm;
          max-height: 210mm;
          padding: 8mm 9mm 7mm 9mm;
        }

        .a4-page-sheet.page-landscape .pedabox-container {
          margin: 7px 0 8px 0;
          padding: 10px 8px 6px 8px;
        }

        .a4-page-sheet.page-landscape th {
          font-size: 9px;
          line-height: 1.18;
          padding: 5px 4px;
        }

        .a4-page-sheet.page-landscape td {
          font-size: 9.5px;
          line-height: 1.28;
          padding: 5px 6px;
        }

        .a4-page-sheet.page-landscape table td,
        .a4-page-sheet.page-landscape table th {
          overflow-wrap: anywhere;
        }

        .a4-page-sheet figure,
        .a4-page-sheet img,
        .a4-page-sheet .katex-display,
        .a4-page-sheet .fiche-content table,
        .a4-page-sheet .pedabox-container {
          break-inside: avoid !important;
          page-break-inside: avoid !important;
        }

        .fiche-document-root table,
        .fiche-document-root th,
        .fiche-document-root td {
          border-color: #b8c2ce;
        }

        .fiche-document-root table {
          border-collapse: collapse;
          table-layout: fixed;
          width: 100%;
        }

        .fiche-document-root th {
          background: #1b3a5c;
          color: #ffffff !important;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 10px;
          line-height: 1.25;
          font-weight: 700;
          padding: 7px 6px;
          border: 1px solid #ffffff;
        }

        .fiche-document-root td {
          font-size: 10.5px;
          line-height: 1.38;
          padding: 7px 8px;
          vertical-align: top;
        }

        .fiche-document-root .pedabox-container {
          background: #ffffff;
          border: 1px solid #b8c2ce;
          border-radius: 4px;
          position: relative;
          padding: 13px 10px 8px 10px;
          margin: 8px 0 14px 0;
        }

        .fiche-document-root .pedabox-title {
          position: absolute;
          top: -11px;
          left: 10px;
          background: #1b3a5c;
          color: #ffffff !important;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 10px;
          line-height: 1;
          font-weight: 700;
          text-transform: uppercase;
          padding: 5px 10px;
          border-radius: 3px;
        }

        .fiche-document-root .pedabox-title * {
          color: #ffffff !important;
        }

        .fiche-document-root th,
        .fiche-document-root th *,
        .fiche-document-root th .katex,
        .fiche-document-root th .katex *,
        .fiche-document-root .text-white,
        .fiche-document-root .text-white *,
        .fiche-document-root .text-white .katex,
        .fiche-document-root .text-white .katex * {
          color: #ffffff !important;
        }

        .fiche-document-root .bg-\[\#1B3A5C\],
        .fiche-document-root .bg-\[\#1B3A5C\] *,
        .fiche-document-root .bg-\[\#1B3A5C\] .katex,
        .fiche-document-root .bg-\[\#1B3A5C\] .katex * {
          background-color: #1b3a5c !important;
          color: #ffffff !important;
        }

        @media print {
          @page portrait-page { size: A4 portrait; margin: 0 !important; }
          @page landscape-page { size: A4 landscape; margin: 0 !important; }

          html, body {
            width: auto !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #111111 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .a4-page-sheet {
            width: 210mm !important;
            height: 297mm !important;
            min-height: 297mm !important;
            max-height: 297mm !important;
            margin: 0 !important;
            padding: 12mm 12mm 10mm 12mm !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            overflow: hidden !important;
          }

          .a4-page-sheet.page-portrait {
            page: portrait-page;
          }

          .a4-page-sheet.page-landscape {
            page: landscape-page;
            width: 297mm !important;
            height: 210mm !important;
            min-height: 210mm !important;
            max-height: 210mm !important;
            padding: 8mm 9mm 7mm 9mm !important;
          }

          .a4-page-sheet:last-child {
            page-break-after: auto !important;
            break-after: auto !important;
          }
        }
      `}</style>

      {sessions.length > 0 && (
        <div
          data-fiche-session-measure
          style={{
            position: "fixed",
            left: "-10000px",
            top: 0,
            width: "277mm",
            visibility: "hidden",
          }}
        >
          <table style={{ width: "100%", tableLayout: "fixed" }}>
            <tbody>
              {sessions.map((session) => (
                <tr key={`measure-${session.id}`}>
                  <td style={{ width: "12%" }}>{session.title}</td>
                  <td style={{ width: "28%" }}>
                    <FicheContentRenderer content={session.demarche} />
                  </td>
                  <td style={{ width: "38%" }}>
                    <FicheContentRenderer content={session.traceEcrite} />
                  </td>
                  <td style={{ width: "22%" }}>
                    <FicheContentRenderer content={session.evaluation} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* =========================================================================
          PAGE 1 : CADRE ADMINISTRATIF & PÉDAGOGIQUE
      ========================================================================= */}
      <div className="a4-page-sheet page-portrait">
        <div>
          {renderHeader(1)}

          {/* 1. BANNIÈRE DE TITRE */}
          <div
            className="bg-[#1B3A5C] text-white rounded-lg p-3 text-center mb-4 shadow-sm"
            style={{ backgroundColor: "#1b3a5c", color: "#ffffff" }}
          >
            <h1
              className="text-base font-bold tracking-wide uppercase font-sans mb-0.5"
              style={{ color: "#ffffff" }}
            >
              FICHE PÉDAGOGIQUE
            </h1>
            <div
              className="text-sm font-semibold font-serif mb-0.5"
              style={{ color: "#ffffff" }}
            >
              <LatexText content={fiche.lessonTitle || "Titre du chapitre"} />
            </div>
            <div className="text-[11px] font-sans" style={{ color: "#ffffff" }}>
              {fiche.stream ||
                fiche.gradeLevel ||
                "Tronc Commun Scientifique et Technique (TCSF)"}{" "}
              &nbsp;•&nbsp; Durée globale : {fiche.duration || "7 heures"}
            </div>
          </div>

          {/* 2. FICHE TECHNIQUE */}
          <div className="pedabox-container">
            <div
              className="pedabox-title"
              style={{ color: "#ffffff", backgroundColor: "#1b3a5c" }}
            >
              Fiche technique
            </div>
            <table className="w-full text-xs font-sans border-collapse">
              <tbody>
                <tr className="border-b border-[#C9D2DC]">
                  <td className="py-1.5 font-bold text-[#1B3A5C] w-1/4">
                    Professeur
                  </td>
                  <td className="py-1.5 w-1/4 font-medium">
                    {teacherNameClean.replace(/^Prof\s*:?\s*/i, "")}
                  </td>
                  <td className="py-1.5 font-bold text-[#1B3A5C] w-1/4">
                    Établissement
                  </td>
                  <td className="py-1.5 w-1/4">{fiche.schoolName || ""}</td>
                </tr>
                <tr className="border-b border-[#C9D2DC]">
                  <td className="py-1.5 font-bold text-[#1B3A5C]">Niveau</td>
                  <td className="py-1.5">
                    {fiche.stream || fiche.gradeLevel || "Tronc Commun"}
                  </td>
                  <td className="py-1.5 font-bold text-[#1B3A5C]">
                    Durée globale
                  </td>
                  <td className="py-1.5">{fiche.duration || "7 heures"}</td>
                </tr>
                <tr className="border-b border-[#C9D2DC]">
                  <td className="py-1.5 font-bold text-[#1B3A5C]">Matière</td>
                  <td className="py-1.5">{fiche.subject || "Mathématiques"}</td>
                  <td className="py-1.5 font-bold text-[#1B3A5C]">
                    Année scolaire
                  </td>
                  <td className="py-1.5">{fiche.schoolYear || ""}</td>
                </tr>
                <tr>
                  <td className="py-1.5 font-bold text-[#1B3A5C]">Chapitre</td>
                  <td className="py-1.5 font-medium">
                    <LatexText content={fiche.lessonTitle || ""} />
                  </td>
                  <td className="py-1.5 font-bold text-[#1B3A5C]">Manuel</td>
                  <td className="py-1.5">{fiche.textbook || ""}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3. CADRE PÉDAGOGIQUE */}
          <div className="pedabox-container">
            <div
              className="pedabox-title"
              style={{ color: "#ffffff", backgroundColor: "#1b3a5c" }}
            >
              Cadre pédagogique
            </div>
            <table className="w-full text-xs font-sans border-collapse">
              <tbody>
                <tr className="border-b border-[#C9D2DC]">
                  <td className="py-1.5 font-bold text-[#1B3A5C] w-1/4 align-top">
                    Capacités attendues
                  </td>
                  <td className="py-1.5">
                    <BulletList text={fiche.capacities} />
                  </td>
                </tr>
                <tr className="border-b border-[#C9D2DC]">
                  <td className="py-1.5 font-bold text-[#1B3A5C] align-top">
                    Contenus du programme
                  </td>
                  <td className="py-1.5">
                    <BulletList text={fiche.programContents} />
                  </td>
                </tr>
                <tr className="border-b border-[#C9D2DC]">
                  <td className="py-1.5 font-bold text-[#1B3A5C] align-top">
                    Recommandations
                  </td>
                  <td className="py-1.5">
                    <LatexText
                      content={
                        fiche.pedagogicalGuidelines ||
                        "Introduire progressivement les symboles mathématiques."
                      }
                    />
                  </td>
                </tr>
                <tr className="border-b border-[#C9D2DC]">
                  <td className="py-1.5 font-bold text-[#1B3A5C] align-top">
                    Prérequis
                  </td>
                  <td className="py-1.5">
                    <LatexText
                      content={
                        fiche.prerequisites ||
                        "Opérations dans ℕ ; notion élémentaire de divisibilité."
                      }
                    />
                  </td>
                </tr>
                <tr>
                  <td className="py-1.5 font-bold text-[#1B3A5C] align-top">
                    Outils didactiques
                  </td>
                  <td className="py-1.5">
                    <LatexText
                      content={
                        fiche.didacticTools ||
                        "Tableau, craie, manuel scolaire, fiches d'activités."
                      }
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {renderFooter(1)}
      </div>

      {/* =========================================================================
          PAGES 2 À N : SCÉNARIO PÉDAGOGIQUE (4 COLONNES) & BILAN
      ========================================================================= */}
      {sessionChunks.map((chunk, chunkIdx) => {
        const pageNumber = 2 + chunkIdx;
        const isLastPage = pageNumber === totalPages;

        return (
          <div
            key={`page-${pageNumber}`}
            className="a4-page-sheet page-landscape"
          >
            <div>
              {renderHeader(pageNumber)}

              {/* 4. DÉROULEMENT DU PLAN DE SÉQUENCE */}
              {chunk.length > 0 && (
                <div className="mb-4">
                  <div
                    className="bg-[#1B3A5C] text-white px-3 py-1.5 rounded-t-md font-sans font-bold text-xs flex justify-between items-center"
                    style={{ backgroundColor: "#1b3a5c", color: "#ffffff" }}
                  >
                    <span>
                      DÉROULEMENT DU PLAN DE SÉQUENCE (SCÉNARIO PÉDAGOGIQUE)
                    </span>
                    <span className="text-[10px] text-white font-normal">
                      Partie {chunkIdx + 1} / {sessionChunks.length}
                    </span>
                  </div>
                  <table className="w-full text-xs border-collapse border border-[#C9D2DC]">
                    <thead>
                      <tr
                        className="bg-[#1B3A5C] text-white font-sans text-xs"
                        style={{ backgroundColor: "#1b3a5c", color: "#ffffff" }}
                      >
                        <th className="border border-white/20 p-2 text-center w-[12%]">
                          Séance
                        </th>
                        <th className="border border-white/20 p-2 text-left w-[28%]">
                          Démarche & Activités
                        </th>
                        <th className="border border-white/20 p-2 text-left w-[38%]">
                          Trace écrite (Contenu du cours)
                        </th>
                        <th className="border border-white/20 p-2 text-left w-[22%]">
                          Évaluation & Applications
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {chunk.map((session, sIdx) => {
                        const isEven = sIdx % 2 === 1;
                        return (
                          <tr
                            key={session.id || sIdx}
                            className={isEven ? "bg-[#F8FAFC]" : "bg-white"}
                          >
                            <td className="border border-[#C9D2DC] p-2.5 align-top text-center font-sans">
                              <div className="font-bold text-[#1B3A5C] text-xs leading-tight mb-1">
                                {session.title || `Séance ${sIdx + 1}`}
                              </div>
                              {session.duration && (
                                <div
                                  className="text-[10px] italic bg-white px-1.5 py-0.5 rounded border border-slate-300 inline-block"
                                  style={{ color: "#111111" }}
                                >
                                  {session.duration}
                                </div>
                              )}
                            </td>
                            <td className="border border-[#C9D2DC] p-2.5 align-top leading-relaxed font-serif text-[11px]">
                              <FicheContentRenderer
                                content={session.demarche}
                              />
                            </td>
                            <td className="border border-[#C9D2DC] p-2.5 align-top leading-relaxed font-serif text-[11px]">
                              <FicheContentRenderer
                                content={session.traceEcrite}
                              />
                            </td>
                            <td className="border border-[#C9D2DC] p-2.5 align-top leading-relaxed font-serif text-[11px]">
                              <FicheContentRenderer
                                content={session.evaluation}
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* 5. BILAN DE LA SÉQUENCE (SUR LA DERNIÈRE PAGE) */}
              {isLastPage && (
                <div className="pedabox-container mt-3">
                  <div
                    className="pedabox-title"
                    style={{ color: "#ffffff", backgroundColor: "#1b3a5c" }}
                  >
                    Bilan de la séquence
                  </div>
                  <table className="w-full text-xs font-sans border-collapse">
                    <tbody>
                      <tr className="border-b border-[#C9D2DC]">
                        <td className="w-[12%] py-1.5 font-bold text-[#1B3A5C] align-top">
                          Bilan
                        </td>
                        <td className="w-[38%] py-1.5 min-h-5 align-top">
                          <LatexText
                            content={
                              fiche.bilanSequence ||
                              "Séquence réalisée conformément aux objectifs pédagogiques prévus."
                            }
                          />
                        </td>
                        <td className="w-[12%] py-1.5 font-bold text-[#1B3A5C] align-top border-l border-[#C9D2DC]">
                          Difficultés
                        </td>
                        <td className="w-[38%] py-1.5 min-h-5 align-top">
                          <LatexText
                            content={
                              fiche.difficultiesObserved ||
                              "Difficultés d'assimilation sur certaines démonstrations formelles."
                            }
                          />
                        </td>
                      </tr>
                      <tr>
                        <td className="w-[12%] py-1.5 font-bold text-[#1B3A5C] align-top">
                          Remédiation
                        </td>
                        <td className="w-[38%] py-1.5 min-h-5 align-top">
                          <LatexText
                            content={
                              fiche.remediationProposed ||
                              "Exercices d'application guidés et fiches de soutien ciblées."
                            }
                          />
                        </td>
                        <td className="w-[12%] py-1.5 font-bold text-[#1B3A5C] align-top border-l border-[#C9D2DC]">
                          Observations
                        </td>
                        <td className="w-[38%] py-1.5 min-h-5 align-top">
                          <LatexText
                            content={
                              fiche.observations ||
                              "Participation active et bon engagement des élèves."
                            }
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {renderFooter(pageNumber)}
          </div>
        );
      })}
    </div>
  );
}
