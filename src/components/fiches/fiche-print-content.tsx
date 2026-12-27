"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FicheContentRenderer,
  renderMathInFicheHtml,
} from "./fiche-content-renderer";
import { latexPreprocessor } from "@/lib/latex-preprocessor";
import { formatFicheHtmlText } from "@/lib/latex-repair";
import {
  FicheAtom,
  splitFicheColumnIntoAtoms,
} from "@/lib/fiche-pagination";
import "katex/dist/katex.min.css";

interface FichePrintContentProps {
  fiche: any;
  isPrintView?: boolean;
}

function LatexText({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  const renderedHtml = useMemo(() => {
    if (!content) return "";
    const clean = formatFicheHtmlText(content);
    const normalized = clean ? latexPreprocessor.normalizeLatex(clean) : "";
    return renderMathInFicheHtml(normalized);
  }, [content]);

  if (!content) return null;

  return (
    <div
      data-katex-done="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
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

type PlanificationRow = {
  etape: string;
  apprenant: string;
  methodologie: string;
  enseignant: string;
};

type NormalizedSession = {
  id: string;
  mode: "modern" | "legacy";
  kind: "seance" | "exercices";
  title: string;
  duration: string;
  planification: PlanificationRow[];
  tissageEvaluation: string;
  cours: string;
  notes: string;
  continuation?: FicheSessionContinuation;
  continuations?: FicheSessionContinuation[];
  exercicesRows: PlanificationRow[];
  // Legacy fields
  demarche: string;
  traceEcrite: string;
  evaluation: string;
};

type FicheSessionContinuation = {
  tissageEvaluation?: string;
  cours?: string;
  notes?: string;
};

type LandscapePageItem =
  | {
      type: "seance";
      session: NormalizedSession;
      isContinuation: boolean;
      continuationData?: FicheSessionContinuation;
      /** Populated after atomic pagination splitting */
      isSplitSlice?: boolean;
      showHeader?: boolean;
      planRows?: PlanificationRow[];
      tissageAtoms?: FicheAtom[];
      coursAtoms?: FicheAtom[];
      notesAtoms?: FicheAtom[];
    }
  | {
      type: "exercices";
      session: NormalizedSession;
      isSplitSlice?: boolean;
      isContinuation?: boolean;
      showHeader?: boolean;
      exRows?: PlanificationRow[];
    }
  | {
      type: "legacy";
      sessions: NormalizedSession[];
      chunkIdx: number;
      totalLegacyChunks: number;
      isLastLegacy: boolean;
    };

function getDefaultSeanceRows(session: NormalizedSession): PlanificationRow[] {
  return session.planification && session.planification.length > 0
    ? session.planification
    : [
        {
          etape: "Tissage",
          apprenant:
            "- Répondre aux questions\n- Présenter les difficultés\n- Présenter la production de chaque groupe\n- Élaborer la propriété (règle) obtenue",
          methodologie: "Collectif",
          enseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
        },
        {
          etape: "Traces écrites",
          apprenant:
            "- Relecture de la règle ou propriété (les propriétés)\n- Participation oralement ou par écrit à l'élaboration d'exemples",
          methodologie: "Individuelle",
          enseignant: "- Présenter la partie concernée du cours",
        },
        {
          etape: "évaluation",
          apprenant:
            "- Répondre aux questions de l'exercice\n- Présenter les difficultés\n- Présenter la production de chaque groupe\n- Corriger sur tableau l'exercice",
          methodologie: "Collectif",
          enseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        },
      ];
}

function getDefaultExercicesRows(session: NormalizedSession): PlanificationRow[] {
  return session.exercicesRows && session.exercicesRows.length > 0
    ? session.exercicesRows
    : [
        {
          etape: "évaluation",
          apprenant:
            "- Échange et comparaison des réponses avec les apprenants\n- Présenter les difficultés\n- Corriger sur tableau les exercices",
          methodologie: "Collectif",
          enseignant:
            session.tissageEvaluation ||
            session.evaluation ||
            "- Proposer une série d'exercices ou des exercices du manuel scolaire",
        },
      ];
}

function renderAtomList(atoms: FicheAtom[], keyPrefix: string) {
  if (!atoms || atoms.length === 0) return null;
  return (
    <div className="fiche-atom-stack">
      {atoms.map((atom, idx) => (
        <div
          key={`${keyPrefix}-a-${idx}`}
          className="fiche-atom-block"
          style={idx === 0 ? undefined : { marginTop: `${atom.gapBefore}px` }}
        >
          <FicheContentRenderer content={atom.content} />
        </div>
      ))}
    </div>
  );
}

/**
 * Greedily consumes atomic blocks from a column without exceeding `budget` px.
 * Stops before any figure, table, equation, or short heading+following block that would overflow.
 */
function takeAtomsForBudget(
  atoms: FicheAtom[],
  heights: number[],
  startIdx: number,
  budget: number,
  allowForceOne: boolean
): number {
  let idx = startIdx;
  let used = 0;

  while (idx < atoms.length) {
    const gap = idx === startIdx ? 0 : Math.max(1.5, atoms[idx].gapBefore);
    const h = heights[idx] || 0;

    if (used + gap + h > budget) {
      if (idx === startIdx && allowForceOne) {
        idx++;
      }
      break;
    }

    // Keep short headings glued to the immediately following block (e.g. "Exemple :" + figure/table)
    if (atoms[idx].isHeading && idx + 1 < atoms.length) {
      const nextGap = Math.max(1.5, atoms[idx + 1].gapBefore);
      const nextH = heights[idx + 1] || 0;
      if (used + gap + h + nextGap + nextH > budget) {
        if (idx === startIdx && allowForceOne) {
          // On a fresh empty page, still place heading (or heading+next) so we always advance
          idx++;
          if (h + nextGap + nextH <= budget * 1.15) {
            idx++;
          }
        }
        break;
      }
    }

    used += gap + h;
    idx++;
  }

  return idx;
}

function takeRowsForBudget(
  heights: number[],
  startIdx: number,
  budget: number,
  allowForceOne: boolean
): number {
  let idx = startIdx;
  let used = 0;

  while (idx < heights.length) {
    const h = heights[idx] || 0;
    if (used + h > budget) {
      if (idx === startIdx && allowForceOne) {
        idx++;
      }
      break;
    }
    used += h;
    idx++;
  }

  return idx;
}

function fitOverflowingFicheContent(root: ParentNode) {
  const candidates = root.querySelectorAll<HTMLElement>(
    ".katex-display > .katex, .fiche-inline-table-wrap > table"
  );
  candidates.forEach((el) => {
    const parent = el.parentElement;
    if (!parent) return;
    el.style.removeProperty("font-size");
    const cell = parent.closest<HTMLElement>("td, th");
    const cellStyle = cell ? getComputedStyle(cell) : null;
    const padL = cellStyle ? parseFloat(cellStyle.paddingLeft || "0") || 0 : 0;
    const padR = cellStyle ? parseFloat(cellStyle.paddingRight || "0") || 0 : 0;
    const availW = cell
      ? Math.max(40, cell.clientWidth - padL - padR - 4)
      : Math.max(40, parent.clientWidth - 4);
    const contentW = el.scrollWidth;
    if (contentW > availW + 1) {
      const currentPx = parseFloat(getComputedStyle(el).fontSize || "10") || 10;
      const ratio = Math.max(0.58, Math.min(1, (availW / contentW) * 0.96));
      el.style.fontSize = `${(currentPx * ratio).toFixed(2)}px`;
    }
  });
}

function isModernSession(item: any): boolean {
  return Boolean(
    item &&
      (item.kind === "exercices" ||
        item.kind === "seance" ||
        Array.isArray(item.planification) ||
        Array.isArray(item.exercicesRows) ||
        item.tissageEvaluation !== undefined ||
        item.cours !== undefined)
  );
}

export function FichePrintContent({ fiche }: FichePrintContentProps) {
  const [sessions, setSessions] = useState<NormalizedSession[]>([]);
  const [packedLandscapePages, setPackedLandscapePages] = useState<
    LandscapePageItem[][]
  >([]);
  const [legacyChunks, setLegacyChunks] = useState<NormalizedSession[][]>([]);
  const [mounted, setMounted] = useState(false);
  const [paginationReady, setPaginationReady] = useState(false);

  useEffect(() => {
    setMounted(true);
    setPaginationReady(false);
    try {
      let parsed: any[] = [];
      if (typeof fiche.content === "string") {
        parsed = JSON.parse(fiche.content);
      } else if (Array.isArray(fiche.content)) {
        parsed = fiche.content;
      }

      const normalized: NormalizedSession[] = parsed.map((item: any, idx: number) => {
        const modern = isModernSession(item);
        return {
          id: item.id || `session-${idx + 1}`,
          mode: modern ? "modern" : "legacy",
          kind: item.kind === "exercices" ? "exercices" : "seance",
          title: item.title || item.type || `la séance ${idx + 1}`,
          duration: item.duration || "",
          planification: Array.isArray(item.planification) ? item.planification : [],
          tissageEvaluation: item.tissageEvaluation || "",
          cours: item.cours || "",
          notes: item.notes || "",
          continuation: item.continuation,
          continuations: Array.isArray(item.continuations)
            ? item.continuations
            : undefined,
          exercicesRows: Array.isArray(item.exercicesRows) ? item.exercicesRows : [],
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

  const legacySessions = useMemo(
    () => sessions.filter((s) => s.mode === "legacy"),
    [sessions]
  );
  const hasModernSessions = useMemo(
    () => sessions.some((s) => s.mode === "modern"),
    [sessions]
  );

  // Build ordered modern landscape blocks (each block will be packed continuously
  // onto landscape pages, starting a new page only when the current page fills up).
  const modernBlocks = useMemo<LandscapePageItem[]>(() => {
    const blocks: LandscapePageItem[] = [];
    if (!hasModernSessions) return blocks;
    sessions.forEach((session) => {
      if (session.mode !== "modern") return;
      if (session.kind === "exercices") {
        blocks.push({ type: "exercices", session });
        return;
      }
      blocks.push({
        type: "seance",
        session,
        isContinuation: false,
      });
      if (
        session.continuation &&
        (session.continuation.tissageEvaluation ||
          session.continuation.cours ||
          session.continuation.notes)
      ) {
        blocks.push({
          type: "seance",
          session,
          isContinuation: true,
          continuationData: session.continuation,
        });
      }
      if (Array.isArray(session.continuations)) {
        session.continuations.forEach((cont) => {
          if (cont && (cont.tissageEvaluation || cont.cours || cont.notes)) {
            blocks.push({
              type: "seance",
              session,
              isContinuation: true,
              continuationData: cont,
            });
          }
        });
      }
    });
    return blocks;
  }, [sessions, hasModernSessions]);

  // Pre-compute atomic content blocks for each modern block so oversized sessions,
  // figures, and tables split cleanly across A4 pages without ever getting clipped.
  const modernBlockAtoms = useMemo(() => {
    return modernBlocks.map((block) => {
      if (block.type === "seance") {
        const activeCont = block.continuationData || block.session.continuation;
        const tissageRaw = block.isContinuation
          ? activeCont?.tissageEvaluation || ""
          : block.session.tissageEvaluation || "";
        const coursRaw = block.isContinuation
          ? activeCont?.cours || ""
          : block.session.cours || "";
        const notesRaw = block.isContinuation
          ? activeCont?.notes || ""
          : block.session.notes || "";

        return {
          planRows: block.isContinuation ? [] : getDefaultSeanceRows(block.session),
          tissageAtoms: splitFicheColumnIntoAtoms(tissageRaw),
          coursAtoms: splitFicheColumnIntoAtoms(coursRaw),
          notesAtoms: splitFicheColumnIntoAtoms(notesRaw),
          exRows: [] as PlanificationRow[],
        };
      }
      if (block.type === "exercices") {
        return {
          planRows: [] as PlanificationRow[],
          tissageAtoms: [] as FicheAtom[],
          coursAtoms: [] as FicheAtom[],
          notesAtoms: [] as FicheAtom[],
          exRows: getDefaultExercicesRows(block.session),
        };
      }
      return {
        planRows: [] as PlanificationRow[],
        tissageAtoms: [] as FicheAtom[],
        coursAtoms: [] as FicheAtom[],
        notesAtoms: [] as FicheAtom[],
        exRows: [] as PlanificationRow[],
      };
    });
  }, [modernBlocks]);

  // Measure actual rendered heights and pack consecutive blocks/atoms onto A4 landscape pages.
  // Never clips or splits figures, tables, LaTeX arrays, display equations, or planification rows.
  useEffect(() => {
    if (!mounted) return;
    if (modernBlocks.length === 0 && legacySessions.length === 0) {
      setPackedLandscapePages([]);
      setLegacyChunks([]);
      setPaginationReady(true);
      return;
    }

    let cancelled = false;

    const measureAndPack = () => {
      if (cancelled) return;

      // Ensure long formulas or wide embedded tables inside the measurement layer wrap or
      // shrink proportionally to fit their column width before we measure row/page heights.
      const measureLayerEl = document.querySelector<HTMLElement>(".fiche-measure-layer");
      if (measureLayerEl) {
        fitOverflowingFicheContent(measureLayerEl);
      }

      // Measure usable height inside a landscape A4 sheet (exact height minus padding, header, footer).
      const probeSheet = document.querySelector<HTMLElement>(
        "[data-fiche-landscape-probe]"
      );
      const probeHeader = document.querySelector<HTMLElement>(
        "[data-fiche-probe-header]"
      );
      const probeFooter = document.querySelector<HTMLElement>(
        "[data-fiche-probe-footer]"
      );
      const probeFullThead = document.querySelector<HTMLElement>(
        "[data-fiche-probe-full-thead]"
      );
      const probeContThead = document.querySelector<HTMLElement>(
        "[data-fiche-probe-cont-thead]"
      );
      const probeExThead = document.querySelector<HTMLElement>(
        "[data-fiche-probe-ex-thead]"
      );

      let availableHeight = 660;
      if (probeSheet) {
        const sheetStyle = getComputedStyle(probeSheet);
        const padTop = parseFloat(sheetStyle.paddingTop) || 0;
        const padBottom = parseFloat(sheetStyle.paddingBottom) || 0;
        const innerHeight =
          probeSheet.getBoundingClientRect().height - padTop - padBottom;
        const headerH = probeHeader?.getBoundingClientRect().height || 30;
        const footerH = probeFooter?.getBoundingClientRect().height || 26;
        // 16px safety buffer so content NEVER clips behind footer or print's 209mm page box
        const computed = innerHeight - headerH - footerH - 16;
        if (computed > 200) {
          availableHeight = computed;
        }
      }

      const fullTheadH = Math.max(
        56,
        probeFullThead?.getBoundingClientRect().height || 66
      );
      const contTheadH = Math.max(
        38,
        probeContThead?.getBoundingClientRect().height || 46
      );
      const exTheadH = Math.max(
        56,
        probeExThead?.getBoundingClientRect().height || 66
      );
      // Cell vertical padding (top 4 + bottom 4) + border slack
      const CELL_PAD_V = 12;
      const MIN_USEFUL_REMAINING = 135;

      // Pack modern blocks continuously, splitting oversized blocks strictly at atomic boundaries
      if (modernBlocks.length > 0) {
        const pages: LandscapePageItem[][] = [];
        let currentPage: LandscapePageItem[] = [];
        let currentHeight = 0;

        const flushPage = () => {
          if (currentPage.length > 0) {
            pages.push(currentPage);
            currentPage = [];
            currentHeight = 0;
          }
        };

        modernBlocks.forEach((block, bIdx) => {
          const atomsInfo = modernBlockAtoms[bIdx];
          const fullNode = document.querySelector<HTMLElement>(
            `[data-fiche-modern-measure="${bIdx}"]`
          );
          const fullH = fullNode?.getBoundingClientRect().height || 0;

          const prev =
            currentPage.length > 0 ? currentPage[currentPage.length - 1] : null;
          const isSameSessionCont =
            prev !== null &&
            block.type === "seance" &&
            block.isContinuation &&
            prev.type === "seance" &&
            prev.session.id === block.session.id;
          const gap = currentPage.length === 0 ? 0 : isSameSessionCont ? 0 : 10;

          // Fast path: whole block fits intact on the current page (1:1 DOM match with measured fullNode)
          if (fullH > 0 && currentHeight + gap + fullH <= availableHeight) {
            currentPage.push(block);
            currentHeight += gap + fullH;
            return;
          }

          // Split seance block atomically across remaining space + subsequent pages
          if (block.type === "seance") {
            const planRowHs = atomsInfo.planRows.map(
              (_r, rIdx) =>
                document
                  .querySelector<HTMLElement>(
                    `[data-fiche-plan-row="${bIdx}-${rIdx}"]`
                  )
                  ?.getBoundingClientRect().height || 36
            );
            const tissageHs = atomsInfo.tissageAtoms.map(
              (_a, aIdx) =>
                document
                  .querySelector<HTMLElement>(
                    `[data-fiche-atom="${bIdx}-tissage-${aIdx}"]`
                  )
                  ?.getBoundingClientRect().height || 18
            );
            const coursHs = atomsInfo.coursAtoms.map(
              (_a, aIdx) =>
                document
                  .querySelector<HTMLElement>(
                    `[data-fiche-atom="${bIdx}-cours-${aIdx}"]`
                  )
                  ?.getBoundingClientRect().height || 18
            );
            const notesHs = atomsInfo.notesAtoms.map(
              (_a, aIdx) =>
                document
                  .querySelector<HTMLElement>(
                    `[data-fiche-atom="${bIdx}-notes-${aIdx}"]`
                  )
                  ?.getBoundingClientRect().height || 18
            );

            let pIdx = 0;
            let tIdx = 0;
            let cIdx = 0;
            let nIdx = 0;
            let sliceIdx = 0;

            while (
              pIdx < atomsInfo.planRows.length ||
              tIdx < atomsInfo.tissageAtoms.length ||
              cIdx < atomsInfo.coursAtoms.length ||
              nIdx < atomsInfo.notesAtoms.length
            ) {
              const prevOnPage =
                currentPage.length > 0
                  ? currentPage[currentPage.length - 1]
                  : null;
              const mergeSeamless =
                prevOnPage !== null &&
                prevOnPage.type === "seance" &&
                prevOnPage.session.id === block.session.id &&
                (sliceIdx > 0 || block.isContinuation);
              const sliceGap =
                currentPage.length === 0 ? 0 : mergeSeamless ? 0 : 10;
              const isContSlice = sliceIdx > 0 || block.isContinuation;
              const showHeader = !mergeSeamless;
              const headerH = showHeader
                ? isContSlice
                  ? contTheadH
                  : fullTheadH
                : 0;
              const remaining = availableHeight - currentHeight - sliceGap;

              // If current page lacks meaningful room for this slice, flush to a fresh page
              if (currentPage.length > 0 && remaining < headerH + MIN_USEFUL_REMAINING) {
                flushPage();
                continue;
              }

              const budget = Math.max(80, remaining - headerH - CELL_PAD_V);
              const isFreshPage = currentPage.length === 0;

              let nextP = takeRowsForBudget(planRowHs, pIdx, budget, false);
              let nextT = takeAtomsForBudget(
                atomsInfo.tissageAtoms,
                tissageHs,
                tIdx,
                budget,
                false
              );
              let nextC = takeAtomsForBudget(
                atomsInfo.coursAtoms,
                coursHs,
                cIdx,
                budget,
                false
              );
              let nextN = takeAtomsForBudget(
                atomsInfo.notesAtoms,
                notesHs,
                nIdx,
                budget,
                false
              );

              const tookAnything =
                nextP > pIdx || nextT > tIdx || nextC > cIdx || nextN > nIdx;

              if (!tookAnything) {
                if (!isFreshPage) {
                  // Next figure/table/row won't fit here -> move cleanly to the next page!
                  flushPage();
                  continue;
                }
                // Fresh empty page, single oversized item: force one forward step per blocked column
                if (pIdx < atomsInfo.planRows.length) {
                  nextP = takeRowsForBudget(planRowHs, pIdx, budget, true);
                }
                if (tIdx < atomsInfo.tissageAtoms.length) {
                  nextT = takeAtomsForBudget(
                    atomsInfo.tissageAtoms,
                    tissageHs,
                    tIdx,
                    budget,
                    true
                  );
                }
                if (cIdx < atomsInfo.coursAtoms.length) {
                  nextC = takeAtomsForBudget(
                    atomsInfo.coursAtoms,
                    coursHs,
                    cIdx,
                    budget,
                    true
                  );
                }
                if (nIdx < atomsInfo.notesAtoms.length) {
                  nextN = takeAtomsForBudget(
                    atomsInfo.notesAtoms,
                    notesHs,
                    nIdx,
                    budget,
                    true
                  );
                }
              }

              const slicePlanRows = atomsInfo.planRows.slice(pIdx, nextP);
              const sliceTissage = atomsInfo.tissageAtoms.slice(tIdx, nextT);
              const sliceCours = atomsInfo.coursAtoms.slice(cIdx, nextC);
              const sliceNotes = atomsInfo.notesAtoms.slice(nIdx, nextN);

              // Exact rendered height of this slice
              const sumSliceAtoms = (hs: number[], from: number, to: number, arr: FicheAtom[]) => {
                let total = 0;
                for (let i = from; i < to; i++) {
                  total += (i === from ? 0 : Math.max(1.5, arr[i].gapBefore)) + (hs[i] || 0);
                }
                return total;
              };
              const pH = planRowHs.slice(pIdx, nextP).reduce((a, b) => a + b, 0);
              const tH = sumSliceAtoms(tissageHs, tIdx, nextT, atomsInfo.tissageAtoms);
              const cH = sumSliceAtoms(coursHs, cIdx, nextC, atomsInfo.coursAtoms);
              const nH = sumSliceAtoms(notesHs, nIdx, nextN, atomsInfo.notesAtoms);
              const bodyH = Math.max(pH, tH, cH, nH, 24) + CELL_PAD_V;
              const sliceH = headerH + bodyH;

              currentPage.push({
                type: "seance",
                session: block.session,
                isContinuation: isContSlice,
                isSplitSlice: true,
                showHeader,
                planRows: slicePlanRows,
                tissageAtoms: sliceTissage,
                coursAtoms: sliceCours,
                notesAtoms: sliceNotes,
              });
              currentHeight += sliceGap + sliceH;

              pIdx = nextP;
              tIdx = nextT;
              cIdx = nextC;
              nIdx = nextN;
              sliceIdx++;

              // If more content remains for this session, start the next page immediately
              if (
                pIdx < atomsInfo.planRows.length ||
                tIdx < atomsInfo.tissageAtoms.length ||
                cIdx < atomsInfo.coursAtoms.length ||
                nIdx < atomsInfo.notesAtoms.length
              ) {
                flushPage();
              }
            }
            return;
          }

          // Split exercices block cleanly between whole rows
          if (block.type === "exercices") {
            const exRowHs = atomsInfo.exRows.map(
              (_r, rIdx) =>
                document
                  .querySelector<HTMLElement>(
                    `[data-fiche-ex-row="${bIdx}-${rIdx}"]`
                  )
                  ?.getBoundingClientRect().height || 60
            );
            let rIdx = 0;
            let sliceIdx = 0;
            while (rIdx < atomsInfo.exRows.length) {
              const sliceGap = currentPage.length === 0 ? 0 : 10;
              const isContSlice = sliceIdx > 0;
              const headerH = isContSlice ? contTheadH : exTheadH;
              const remaining = availableHeight - currentHeight - sliceGap;

              if (currentPage.length > 0 && remaining < headerH + 90) {
                flushPage();
                continue;
              }
              const budget = Math.max(80, remaining - headerH - 4);
              const nextR = takeRowsForBudget(
                exRowHs,
                rIdx,
                budget,
                currentPage.length === 0
              );
              if (nextR === rIdx) {
                flushPage();
                continue;
              }
              const sliceRows = atomsInfo.exRows.slice(rIdx, nextR);
              const bodyH = exRowHs.slice(rIdx, nextR).reduce((a, b) => a + b, 0);
              currentPage.push({
                type: "exercices",
                session: block.session,
                isSplitSlice: true,
                isContinuation: isContSlice,
                showHeader: true,
                exRows: sliceRows,
              });
              currentHeight += sliceGap + headerH + bodyH;
              rIdx = nextR;
              sliceIdx++;
              if (rIdx < atomsInfo.exRows.length) {
                flushPage();
              }
            }
            return;
          }
        });

        flushPage();
        setPackedLandscapePages(pages);
      } else {
        setPackedLandscapePages([]);
      }

      // Pack legacy sessions continuously
      if (legacySessions.length > 0) {
        const measureRows = Array.from(
          document.querySelectorAll<HTMLElement>(
            "[data-fiche-session-measure] tr"
          )
        );
        if (measureRows.length !== legacySessions.length) {
          setLegacyChunks([legacySessions]);
        } else {
          const rowHeights = measureRows.map(
            (row) => row.getBoundingClientRect().height || 90
          );
          // Account for legacy table banner + thead (~62px)
          const legacyAvail = Math.max(250, availableHeight - 62);
          const chunks: NormalizedSession[][] = [];
          let chunk: NormalizedSession[] = [];
          let height = 0;

          legacySessions.forEach((session, index) => {
            const rowHeight = rowHeights[index] || 90;
            if (chunk.length > 0 && height + rowHeight > legacyAvail) {
              chunks.push(chunk);
              chunk = [];
              height = 0;
            }
            chunk.push(session);
            height += rowHeight;
          });

          if (chunk.length > 0) chunks.push(chunk);
          setLegacyChunks(chunks);
        }
      } else {
        setLegacyChunks([]);
      }

      setPaginationReady(true);
    };

    const schedule = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          measureAndPack();
        });
      });
    };

    let timer: number | undefined;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          timer = window.setTimeout(schedule, 80);
        }
      });
    } else {
      timer = window.setTimeout(schedule, 180);
    }

    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [mounted, modernBlocks, modernBlockAtoms, legacySessions]);

  // After packed pages render, guarantee every display equation and embedded table fits
  // cleanly inside its column (zero horizontal scrollbars, zero print cutoff, zero overlap).
  useEffect(() => {
    if (!mounted || !paginationReady) return;
    const root = document.querySelector<HTMLElement>(".fiche-document-root");
    if (!root) return;
    const apply = () => fitOverflowingFicheContent(root);
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(apply);
    });
    window.addEventListener("beforeprint", apply);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("beforeprint", apply);
    };
  }, [mounted, paginationReady, packedLandscapePages, legacyChunks]);

  if (!mounted) return null;

  const teacherNameClean = fiche.teacherName || "";

  // Build ordered landscape pages: each entry is either an array of packed modern blocks
  // or a legacy chunk. Before measurement completes, render 1 modern block per page.
  const effectiveModernPages: LandscapePageItem[][] =
    packedLandscapePages.length > 0
      ? packedLandscapePages
      : modernBlocks.map((b) => [b]);

  const totalPages = 1 + effectiveModernPages.length + legacyChunks.length;

  const renderHeader = () => (
    <div className="flex justify-between items-center text-[10px] font-sans text-[#1B3A5C] pb-1.5 mb-3 border-b-2 border-[#1B3A5C]">
      <div className="font-bold">
        {fiche.subject || "Mathématiques"} ---{" "}
        {fiche.stream || fiche.gradeLevel || "TCSF"}
      </div>
      <div>
        Fiche pédagogique ---{" "}
        <LatexText
          content={fiche.lessonTitle || "Chapitre"}
          className="inline"
        />
      </div>
      <div className="font-semibold">{teacherNameClean}</div>
    </div>
  );

  const renderFooter = (pageNumber: number) => (
    <div className="mt-auto pt-1.5 border-t border-[#C9D2DC] flex justify-between items-center text-[10px] font-sans text-[#1B3A5C]">
      <span className="font-normal" style={{ color: "#111111" }} />
      <span className="font-bold bg-white px-2 py-0.5 rounded border border-slate-300">
        Page {pageNumber} / {totalPages}
      </span>
      <span className="font-normal" style={{ color: "#111111" }}>
        {teacherNameClean}
      </span>
    </div>
  );

  const renderModernBlock = (
    item: LandscapePageItem,
    keyPrefix: string,
    mergeWithPrev = false
  ) => {
    if (item.type === "seance") {
      const { session, isContinuation, continuationData } = item;
      const activeCont = continuationData || session.continuation;
      const isSplit = Boolean(item.isSplitSlice);
      const rows: PlanificationRow[] = isSplit
        ? item.planRows || []
        : isContinuation
          ? []
          : getDefaultSeanceRows(session);

      const showHeader = isSplit
        ? item.showHeader !== false
        : !isContinuation && !mergeWithPrev;

      const tissageContent = isContinuation
        ? activeCont?.tissageEvaluation || ""
        : session.tissageEvaluation || "";
      const coursContent = isContinuation
        ? activeCont?.cours || ""
        : session.cours || "";
      const notesContent = isContinuation
        ? activeCont?.notes || ""
        : session.notes || "";

      const renderTissage = () =>
        isSplit
          ? renderAtomList(item.tissageAtoms || [], `${keyPrefix}-t`)
          : <FicheContentRenderer content={tissageContent} />;
      const renderCours = () =>
        isSplit
          ? renderAtomList(item.coursAtoms || [], `${keyPrefix}-c`)
          : <FicheContentRenderer content={coursContent} />;
      const renderNotes = () =>
        isSplit
          ? renderAtomList(item.notesAtoms || [], `${keyPrefix}-n`)
          : <FicheContentRenderer content={notesContent} />;

      return (
        <table
          key={keyPrefix}
          className="moroccan-fiche-table"
          style={mergeWithPrev ? { marginTop: "-1px" } : undefined}
        >
          <colgroup>
            <col style={{ width: "3.0%" }} />
            <col style={{ width: "13.5%" }} />
            <col style={{ width: "3.0%" }} />
            <col style={{ width: "16.0%" }} />
            <col style={{ width: "27.5%" }} />
            <col style={{ width: "29.0%" }} />
            <col style={{ width: "8.0%" }} />
          </colgroup>

          {showHeader && (
            <thead>
              <tr>
                <th colSpan={7} className="moroccan-fiche-banner">
                  <span>
                    {session.title}
                    {isContinuation ? " (suite)" : ""}
                  </span>
                  {session.duration && !isContinuation ? (
                    <span className="ml-2 font-normal opacity-90">
                      ({session.duration})
                    </span>
                  ) : null}
                </th>
              </tr>
              {!isContinuation && (
                <tr>
                  <th colSpan={4} className="moroccan-fiche-superhead">
                    Fiche de planification
                  </th>
                  <th colSpan={3} className="moroccan-fiche-superhead">
                    Fiche de gestion
                  </th>
                </tr>
              )}
              <tr>
                <th className="moroccan-fiche-colhead">
                  <span className="fiche-vertical-text">étapes</span>
                </th>
                <th className="moroccan-fiche-colhead">
                  Ce que fait l&apos;apprenant
                </th>
                <th className="moroccan-fiche-colhead">
                  <span className="fiche-vertical-text">Méthodologie</span>
                </th>
                <th className="moroccan-fiche-colhead">
                  Ce que fait l&apos;enseignant
                </th>
                <th className="moroccan-fiche-colhead">
                  Tissage et évaluation
                </th>
                <th className="moroccan-fiche-colhead">Cours</th>
                <th className="moroccan-fiche-colhead">Notes</th>
              </tr>
            </thead>
          )}

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="moroccan-fiche-body-cell" />
                <td className="moroccan-fiche-body-cell" />
                <td className="moroccan-fiche-body-cell" />
                <td className="moroccan-fiche-body-cell" />
                <td className="moroccan-fiche-body-cell">{renderTissage()}</td>
                <td className="moroccan-fiche-body-cell">{renderCours()}</td>
                <td className="moroccan-fiche-body-cell">{renderNotes()}</td>
              </tr>
            ) : (
              rows.map((row, rIdx) => (
                <tr key={`${keyPrefix}-row-${rIdx}`}>
                  <td className="moroccan-fiche-body-cell fiche-vertical-cell">
                    <span className="fiche-vertical-text">{row.etape}</span>
                  </td>
                  <td className="moroccan-fiche-body-cell">
                    <FicheContentRenderer content={row.apprenant} />
                  </td>
                  <td className="moroccan-fiche-body-cell fiche-vertical-cell">
                    <span className="fiche-vertical-text">
                      {row.methodologie}
                    </span>
                  </td>
                  <td className="moroccan-fiche-body-cell">
                    <FicheContentRenderer content={row.enseignant} />
                  </td>
                  {rIdx === 0 && (
                    <>
                      <td
                        rowSpan={rows.length}
                        className="moroccan-fiche-body-cell"
                      >
                        {renderTissage()}
                      </td>
                      <td
                        rowSpan={rows.length}
                        className="moroccan-fiche-body-cell"
                      >
                        {renderCours()}
                      </td>
                      <td
                        rowSpan={rows.length}
                        className="moroccan-fiche-body-cell"
                      >
                        {renderNotes()}
                      </td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      );
    }

    if (item.type === "exercices") {
      const { session } = item;
      const rows: PlanificationRow[] =
        item.isSplitSlice && item.exRows
          ? item.exRows
          : getDefaultExercicesRows(session);
      const isCont = Boolean(item.isContinuation);

      return (
        <table key={keyPrefix} className="moroccan-fiche-table">
          <colgroup>
            <col style={{ width: "11%" }} />
            <col style={{ width: "24%" }} />
            <col style={{ width: "11%" }} />
            <col style={{ width: "54%" }} />
          </colgroup>
          <thead>
            <tr>
              <th colSpan={4} className="moroccan-fiche-banner">
                <span>
                  {session.title || "Séance d'exercices"}
                  {isCont ? " (suite)" : ""}
                </span>
                {session.duration && !isCont ? (
                  <span className="ml-2 font-normal opacity-90">
                    ({session.duration})
                  </span>
                ) : null}
              </th>
            </tr>
            {!isCont && (
              <tr>
                <th colSpan={4} className="moroccan-fiche-superhead">
                  Fiche de gestion des séances d&apos;exercices
                </th>
              </tr>
            )}
            <tr>
              <th className="moroccan-fiche-colhead">Les étapes</th>
              <th className="moroccan-fiche-colhead">
                Ce que fait l&apos;apprenant
              </th>
              <th className="moroccan-fiche-colhead">Méthodologie</th>
              <th className="moroccan-fiche-colhead">
                Ce que fait l&apos;enseignant
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIdx) => (
              <tr key={`${keyPrefix}-ex-${rIdx}`}>
                <td className="moroccan-fiche-body-cell text-center align-middle font-sans font-semibold">
                  {row.etape}
                </td>
                <td className="moroccan-fiche-body-cell">
                  <FicheContentRenderer content={row.apprenant} />
                </td>
                <td className="moroccan-fiche-body-cell text-center align-middle font-sans font-semibold">
                  {row.methodologie}
                </td>
                <td className="moroccan-fiche-body-cell">
                  <FicheContentRenderer content={row.enseignant} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }

    return null;
  };

  return (
    <div
      data-pagination-done={paginationReady ? "true" : "false"}
      className="fiche-document-root font-serif text-xs leading-relaxed"
      style={{ color: "#111111", backgroundColor: "#ffffff" }}
    >
      <style>{`
        #pdf-border-red, #pdf-border-black { display: none !important; }

        .fiche-document-root {
          width: 100%;
          background: #ffffff;
          color: #111111;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 11px;
          line-height: 1.42;
        }

        .fiche-document-root .a4-page-sheet,
        .fiche-document-root .a4-page-sheet .fiche-content,
        .fiche-document-root .a4-page-sheet .fiche-content p,
        .fiche-document-root .a4-page-sheet .fiche-content li,
        .fiche-document-root .a4-page-sheet .fiche-content td,
        .fiche-document-root .a4-page-sheet .fiche-content th,
        .fiche-document-root .a4-page-sheet .fiche-content strong,
        .fiche-document-root .a4-page-sheet .fiche-content em {
          color: #111827 !important;
        }

        .fiche-document-root .katex,
        .fiche-document-root .katex * {
          color: inherit !important;
        }

        /* Never show horizontal scrollbars or clip display math in narrow fiche columns!
           Allow KaTeX display formulas to wrap cleanly between .base spans (at =, +, -, etc.),
           and preserve zero overflow into neighboring columns on both screen and print. */
        .fiche-document-root .katex-display {
          overflow: visible !important;
          overflow-x: visible !important;
          overflow-y: visible !important;
          max-width: 100% !important;
          margin: 3px 0 !important;
          padding: 1px 0 !important;
          text-align: center !important;
        }

        .fiche-document-root .katex-display > .katex {
          white-space: normal !important;
          max-width: 100% !important;
          font-size: 0.94em;
          line-height: 1.35;
          text-align: center !important;
        }

        .fiche-document-root .katex-display > .katex > .katex-html {
          white-space: normal !important;
        }

        .fiche-document-root .katex-display > .katex > .katex-html > .base {
          margin-top: 2px;
          margin-bottom: 2px;
        }

        .fiche-document-root .katex-display:has(.hline):has(.vertical-separator),
        .fiche-document-root .katex:has(.hline):has(.vertical-separator) {
          overflow: visible !important;
          overflow-x: visible !important;
          overflow-y: visible !important;
          max-width: 100% !important;
          padding: 4px 6px !important;
          margin: 4px auto !important;
          box-shadow: none !important;
        }

        .fiche-document-root .katex-display:has(.hline):has(.vertical-separator) > .katex {
          white-space: nowrap !important;
          font-size: 0.88em;
        }

        .fiche-document-root .katex-display:has(.hline):has(.vertical-separator) .arraycolsep {
          width: 0.45em !important;
        }

        .fiche-document-root .fiche-inline-table-wrap {
          overflow: visible !important;
          max-width: 100% !important;
        }

        .fiche-document-root .moroccan-fiche-body-cell {
          min-width: 0;
          overflow-wrap: break-word;
          word-break: normal;
        }

        /* Semantic pedagogical highlights matching Moroccan fiches */
        .fiche-document-root .a4-page-sheet .fiche-red,
        .fiche-document-root .a4-page-sheet .fiche-content .fiche-red,
        .fiche-document-root .a4-page-sheet .fiche-h-red {
          color: #c53030 !important;
          font-weight: 700;
        }
        .fiche-document-root .a4-page-sheet .fiche-green,
        .fiche-document-root .a4-page-sheet .fiche-content .fiche-green,
        .fiche-document-root .a4-page-sheet .fiche-h-green {
          color: #15803d !important;
          font-weight: 700;
        }
        .fiche-document-root .a4-page-sheet .fiche-blue,
        .fiche-document-root .a4-page-sheet .fiche-content .fiche-blue,
        .fiche-document-root .a4-page-sheet .fiche-h-blue {
          color: #1d4ed8 !important;
          font-weight: 700;
        }
        .fiche-document-root .a4-page-sheet .fiche-teal,
        .fiche-document-root .a4-page-sheet .fiche-content .fiche-teal {
          color: #0e7490 !important;
          font-weight: 700;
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
          padding: 7mm 8mm 6mm 8mm;
        }

        @media screen and (max-width: 768px) {
          .fiche-document-root {
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            padding: 8px;
          }

          .a4-page-sheet {
            margin: 10px 0;
          }
        }

        .a4-page-sheet.page-landscape .pedabox-container {
          margin: 7px 0 8px 0;
          padding: 10px 8px 6px 8px;
        }

        .a4-page-sheet.page-landscape th {
          font-size: 9px;
          line-height: 1.18;
          padding: 4px 4px;
        }

        .a4-page-sheet.page-landscape td {
          font-size: 9.2px;
          line-height: 1.26;
          padding: 4px 5px;
        }

        .a4-page-sheet.page-landscape table td,
        .a4-page-sheet.page-landscape table th {
          overflow-wrap: anywhere;
        }

        .a4-page-sheet.page-landscape td figure {
          margin: 2px auto !important;
          max-width: 100% !important;
        }

        .a4-page-sheet.page-landscape td figure svg {
          max-width: 100% !important;
          max-height: 128px !important;
          width: auto !important;
          height: auto !important;
        }

        .a4-page-sheet.page-landscape td .fiche-content table {
          max-width: 100% !important;
          font-size: 8.6px !important;
        }

        .fiche-atom-stack {
          display: block;
        }

        .fiche-atom-block {
          break-inside: avoid !important;
          page-break-inside: avoid !important;
        }

        .a4-page-sheet.page-landscape td figure figcaption,
        .a4-page-sheet td figure figcaption,
        .a4-page-sheet figure figcaption {
          font-size: 8px !important;
          margin-top: 2px !important;
          color: #475569 !important;
          overflow-wrap: break-word !important;
          word-break: normal !important;
          max-width: 100% !important;
          line-height: 1.25 !important;
        }

        .a4-page-sheet figure svg {
          border-color: #cbd5e1 !important;
          background: #ffffff !important;
        }

        .a4-page-sheet .math-figure-anim-badge {
          display: block !important;
          width: fit-content !important;
          max-width: 100% !important;
          margin: 3px auto 0 !important;
          padding: 2px 6px !important;
          border-radius: 5px !important;
          background-color: #eff6ff !important;
          border: 1px solid #bfdbfe !important;
          color: #1d4ed8 !important;
          font-size: 7.5px !important;
          line-height: 1.25 !important;
          text-align: center !important;
          overflow-wrap: break-word !important;
          word-break: normal !important;
          white-space: normal !important;
        }

        .a4-page-sheet .math-figure-anim-badge code {
          display: inline !important;
          background-color: #dbeafe !important;
          color: #1e40af !important;
          border-radius: 3px !important;
          padding: 0 3px !important;
          font-size: 7.5px !important;
          white-space: nowrap !important;
        }

        .a4-page-sheet .fiche-content strong[class*="dark:text-blue-400"] {
          color: #1e3a8a !important;
        }

        .a4-page-sheet .fiche-content strong[class*="dark:text-emerald-400"] {
          color: #047857 !important;
        }

        @media print {
          .a4-page-sheet .math-figure-anim-badge {
            display: none !important;
          }
        }

        .fiche-fig-row {
          display: flex;
          flex-wrap: nowrap;
          gap: 4px;
          align-items: flex-start;
          justify-content: center;
          margin: 4px 0;
        }

        .fiche-fig-row figure {
          flex: 1 1 0;
          min-width: 0;
          margin: 0 !important;
        }

        .fiche-fig-row figure svg {
          max-height: 112px !important;
        }

        .fiche-fig-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 4px;
          margin: 4px 0;
        }

        .fiche-fig-grid-2 figure {
          margin: 0 !important;
        }

        .fiche-fig-grid-2 figure svg {
          max-height: 105px !important;
        }

        /* Vertical rotated labels for Étapes & Méthodologie columns */
        .fiche-vertical-cell {
          text-align: center;
          vertical-align: middle !important;
          padding: 3px 2px !important;
        }

        .fiche-vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          display: inline-block;
          font-family: Arial, Helvetica, sans-serif;
          font-weight: 700;
          font-size: 8.5px;
          line-height: 1.1;
          white-space: nowrap;
          color: #111111;
        }

        /* PDF-inspired 7-column Moroccan Fiche Table */
        .moroccan-fiche-table {
          border-collapse: collapse;
          table-layout: fixed;
          width: 100%;
          border: 1px solid #8fa8c8;
        }

        .moroccan-fiche-table th,
        .moroccan-fiche-table td {
          border: 1px solid #9ab0cc !important;
        }

        .moroccan-fiche-banner {
          background: #4d8ac4 !important;
          color: #ffffff !important;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
          font-weight: 700;
          text-align: center;
          padding: 4px 8px;
          border: 1px solid #4d8ac4;
        }

        .moroccan-fiche-superhead {
          background: #d7e5f3 !important;
          color: #111111 !important;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12.5px !important;
          font-weight: 600 !important;
          text-align: center;
          padding: 4px 6px !important;
        }

        .moroccan-fiche-colhead {
          background: #ffffff !important;
          color: #111111 !important;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 10px !important;
          font-weight: 700 !important;
          text-align: center;
          vertical-align: middle !important;
          padding: 4px 3px !important;
        }

        .moroccan-fiche-body-cell {
          background: #eef4fa;
          color: #111111;
          vertical-align: top;
          font-family: Georgia, 'Times New Roman', serif;
        }

        .moroccan-fiche-body-cell .fiche-content p {
          margin-bottom: 3px;
        }

        .a4-page-sheet figure,
        .a4-page-sheet svg,
        .a4-page-sheet img,
        .a4-page-sheet .fiche-fig-row,
        .a4-page-sheet .fiche-fig-grid-2,
        .a4-page-sheet .fiche-atom-block,
        .a4-page-sheet .katex-display,
        .a4-page-sheet .fiche-content table,
        .a4-page-sheet .moroccan-fiche-table tr,
        .a4-page-sheet .pedabox-container {
          break-inside: avoid !important;
          page-break-inside: avoid !important;
        }

        .fiche-document-root table,
        .fiche-document-root th,
        .fiche-document-root td {
          border-color: #b8c2ce;
        }

        .fiche-document-root .fiche-content table {
          border-collapse: collapse;
          table-layout: auto;
          width: 100%;
          max-width: 100%;
        }

        .fiche-document-root table:not(.fiche-content table) {
          border-collapse: collapse;
          table-layout: fixed;
          width: 100%;
        }

        .fiche-document-root .legacy-table th {
          background: #1b3a5c;
          color: #ffffff !important;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 10px;
          line-height: 1.25;
          font-weight: 700;
          padding: 7px 6px;
          border: 1px solid #ffffff;
        }

        .fiche-document-root .pedabox-container {
          background: #ffffff;
          border: 1px solid #b8c2ce;
          border-radius: 4px;
          position: relative;
          padding: 13px 10px 8px 10px;
          margin: 8px 0 12px 0;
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

          body:has(.fiche-document-root) > *:not(:has(.fiche-document-root)):not(.fiche-document-root) {
            display: none !important;
          }

          html:has(.fiche-document-root),
          body:has(.fiche-document-root) {
            display: block !important;
          }

          html, html body, body > div, div:has(> .fiche-document-root) {
            width: auto !important;
            max-width: none !important;
            min-height: 0 !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            overflow-x: visible !important;
            overflow-y: visible !important;
            background: #ffffff !important;
            color: #111111 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .fiche-document-root {
            margin: 0 !important;
            padding: 0 !important;
            width: auto !important;
            max-width: none !important;
            overflow: visible !important;
            overflow-x: visible !important;
            overflow-y: visible !important;
          }

          .a4-page-sheet {
            width: 210mm !important;
            height: 296mm !important;
            min-height: 296mm !important;
            max-height: 296mm !important;
            margin: 0 !important;
            padding: 12mm 12mm 10mm 12mm !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            overflow: hidden !important;
          }

          .a4-page-sheet + .a4-page-sheet {
            page-break-before: always !important;
            break-before: page !important;
          }

          .a4-page-sheet.page-portrait {
            page: portrait-page;
          }

          .a4-page-sheet.page-landscape {
            page: landscape-page;
            width: 297mm !important;
            height: 209mm !important;
            min-height: 209mm !important;
            max-height: 209mm !important;
            padding: 7mm 8mm 6mm 8mm !important;
          }

          .fiche-document-root[data-pagination-done="true"] .fiche-measure-layer {
            display: none !important;
          }
        }
      `}</style>

      {/* Offscreen measurement layer (only mounted while measuring; removed before print) */}
      {!paginationReady && (
      <div
        className="fiche-measure-layer"
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "-12000px",
          top: 0,
          visibility: "hidden",
          pointerEvents: "none",
          zIndex: -1,
        }}
      >
        <div
          data-fiche-landscape-probe
          className="a4-page-sheet page-landscape"
          style={{
            margin: 0,
            boxShadow: "none",
            border: "none",
            overflow: "visible",
          }}
        >
          <div>
            <div data-fiche-probe-header>{renderHeader()}</div>
            <table className="moroccan-fiche-table">
              <colgroup>
                <col style={{ width: "3.0%" }} />
                <col style={{ width: "13.5%" }} />
                <col style={{ width: "3.0%" }} />
                <col style={{ width: "16.0%" }} />
                <col style={{ width: "27.5%" }} />
                <col style={{ width: "29.0%" }} />
                <col style={{ width: "8.0%" }} />
              </colgroup>
              <thead data-fiche-probe-full-thead>
                <tr>
                  <th colSpan={7} className="moroccan-fiche-banner">Séance</th>
                </tr>
                <tr>
                  <th colSpan={4} className="moroccan-fiche-superhead">Fiche de planification</th>
                  <th colSpan={3} className="moroccan-fiche-superhead">Fiche de gestion</th>
                </tr>
                <tr>
                  <th className="moroccan-fiche-colhead"><span className="fiche-vertical-text">étapes</span></th>
                  <th className="moroccan-fiche-colhead">Ce que fait l&apos;apprenant</th>
                  <th className="moroccan-fiche-colhead"><span className="fiche-vertical-text">Méthodologie</span></th>
                  <th className="moroccan-fiche-colhead">Ce que fait l&apos;enseignant</th>
                  <th className="moroccan-fiche-colhead">Tissage et évaluation</th>
                  <th className="moroccan-fiche-colhead">Cours</th>
                  <th className="moroccan-fiche-colhead">Notes</th>
                </tr>
              </thead>
            </table>
            <table className="moroccan-fiche-table" style={{ marginTop: "4px" }}>
              <colgroup>
                <col style={{ width: "3.0%" }} />
                <col style={{ width: "13.5%" }} />
                <col style={{ width: "3.0%" }} />
                <col style={{ width: "16.0%" }} />
                <col style={{ width: "27.5%" }} />
                <col style={{ width: "29.0%" }} />
                <col style={{ width: "8.0%" }} />
              </colgroup>
              <thead data-fiche-probe-cont-thead>
                <tr>
                  <th colSpan={7} className="moroccan-fiche-banner">Séance (suite)</th>
                </tr>
                <tr>
                  <th className="moroccan-fiche-colhead"><span className="fiche-vertical-text">étapes</span></th>
                  <th className="moroccan-fiche-colhead">Ce que fait l&apos;apprenant</th>
                  <th className="moroccan-fiche-colhead"><span className="fiche-vertical-text">Méthodologie</span></th>
                  <th className="moroccan-fiche-colhead">Ce que fait l&apos;enseignant</th>
                  <th className="moroccan-fiche-colhead">Tissage et évaluation</th>
                  <th className="moroccan-fiche-colhead">Cours</th>
                  <th className="moroccan-fiche-colhead">Notes</th>
                </tr>
              </thead>
            </table>
            <table className="moroccan-fiche-table" style={{ marginTop: "4px" }}>
              <colgroup>
                <col style={{ width: "11%" }} />
                <col style={{ width: "24%" }} />
                <col style={{ width: "11%" }} />
                <col style={{ width: "54%" }} />
              </colgroup>
              <thead data-fiche-probe-ex-thead>
                <tr>
                  <th colSpan={4} className="moroccan-fiche-banner">Séance d&apos;exercices</th>
                </tr>
                <tr>
                  <th colSpan={4} className="moroccan-fiche-superhead">Fiche de gestion des séances d&apos;exercices</th>
                </tr>
                <tr>
                  <th className="moroccan-fiche-colhead">Les étapes</th>
                  <th className="moroccan-fiche-colhead">Ce que fait l&apos;apprenant</th>
                  <th className="moroccan-fiche-colhead">Méthodologie</th>
                  <th className="moroccan-fiche-colhead">Ce que fait l&apos;enseignant</th>
                </tr>
              </thead>
            </table>
          </div>
          <div data-fiche-probe-footer>{renderFooter(2)}</div>
        </div>

        {modernBlocks.length > 0 && (
          <div
            className="a4-page-sheet page-landscape"
            style={{
              margin: 0,
              height: "auto",
              minHeight: 0,
              maxHeight: "none",
              boxShadow: "none",
              border: "none",
              overflow: "visible",
            }}
          >
            {modernBlocks.map((block, bIdx) => {
              const info = modernBlockAtoms[bIdx];
              return (
                <div key={`measure-modern-${bIdx}`}>
                  {/* Full block height check for fast-path intact packing */}
                  <div data-fiche-modern-measure={bIdx}>
                    {renderModernBlock(block, `measure-block-${bIdx}`, false)}
                  </div>

                  {/* Per-row & per-atom measurement inside exact column widths */}
                  {block.type === "seance" && (
                    <table className="moroccan-fiche-table">
                      <colgroup>
                        <col style={{ width: "3.0%" }} />
                        <col style={{ width: "13.5%" }} />
                        <col style={{ width: "3.0%" }} />
                        <col style={{ width: "16.0%" }} />
                        <col style={{ width: "27.5%" }} />
                        <col style={{ width: "29.0%" }} />
                        <col style={{ width: "8.0%" }} />
                      </colgroup>
                      <tbody>
                        {info.planRows.map((row, rIdx) => (
                          <tr
                            key={`mp-${bIdx}-${rIdx}`}
                            data-fiche-plan-row={`${bIdx}-${rIdx}`}
                          >
                            <td className="moroccan-fiche-body-cell fiche-vertical-cell">
                              <span className="fiche-vertical-text">{row.etape}</span>
                            </td>
                            <td className="moroccan-fiche-body-cell">
                              <FicheContentRenderer content={row.apprenant} />
                            </td>
                            <td className="moroccan-fiche-body-cell fiche-vertical-cell">
                              <span className="fiche-vertical-text">{row.methodologie}</span>
                            </td>
                            <td className="moroccan-fiche-body-cell">
                              <FicheContentRenderer content={row.enseignant} />
                            </td>
                            <td className="moroccan-fiche-body-cell" />
                            <td className="moroccan-fiche-body-cell" />
                            <td className="moroccan-fiche-body-cell" />
                          </tr>
                        ))}
                        <tr>
                          <td className="moroccan-fiche-body-cell" />
                          <td className="moroccan-fiche-body-cell" />
                          <td className="moroccan-fiche-body-cell" />
                          <td className="moroccan-fiche-body-cell" />
                          <td className="moroccan-fiche-body-cell">
                            {info.tissageAtoms.map((atom, aIdx) => (
                              <div
                                key={`mt-${bIdx}-${aIdx}`}
                                data-fiche-atom={`${bIdx}-tissage-${aIdx}`}
                                className="fiche-atom-block"
                              >
                                <FicheContentRenderer content={atom.content} />
                              </div>
                            ))}
                          </td>
                          <td className="moroccan-fiche-body-cell">
                            {info.coursAtoms.map((atom, aIdx) => (
                              <div
                                key={`mc-${bIdx}-${aIdx}`}
                                data-fiche-atom={`${bIdx}-cours-${aIdx}`}
                                className="fiche-atom-block"
                              >
                                <FicheContentRenderer content={atom.content} />
                              </div>
                            ))}
                          </td>
                          <td className="moroccan-fiche-body-cell">
                            {info.notesAtoms.map((atom, aIdx) => (
                              <div
                                key={`mn-${bIdx}-${aIdx}`}
                                data-fiche-atom={`${bIdx}-notes-${aIdx}`}
                                className="fiche-atom-block"
                              >
                                <FicheContentRenderer content={atom.content} />
                              </div>
                            ))}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  )}

                  {block.type === "exercices" && (
                    <table className="moroccan-fiche-table">
                      <colgroup>
                        <col style={{ width: "11%" }} />
                        <col style={{ width: "24%" }} />
                        <col style={{ width: "11%" }} />
                        <col style={{ width: "54%" }} />
                      </colgroup>
                      <tbody>
                        {info.exRows.map((row, rIdx) => (
                          <tr
                            key={`me-${bIdx}-${rIdx}`}
                            data-fiche-ex-row={`${bIdx}-${rIdx}`}
                          >
                            <td className="moroccan-fiche-body-cell text-center align-middle font-sans font-semibold">
                              {row.etape}
                            </td>
                            <td className="moroccan-fiche-body-cell">
                              <FicheContentRenderer content={row.apprenant} />
                            </td>
                            <td className="moroccan-fiche-body-cell text-center align-middle font-sans font-semibold">
                              {row.methodologie}
                            </td>
                            <td className="moroccan-fiche-body-cell">
                              <FicheContentRenderer content={row.enseignant} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {legacySessions.length > 0 && (
          <div
            data-fiche-session-measure
            style={{ width: "281mm" }}
          >
            <table style={{ width: "100%", tableLayout: "fixed" }}>
              <tbody>
                {legacySessions.map((session) => (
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
      </div>
      )}

      {/* =========================================================================
          PAGE 1 : CADRE ADMINISTRATIF & PÉDAGOGIQUE (UNCHANGED DESIGN)
      ========================================================================= */}
      <div className="a4-page-sheet page-portrait">
        <div>
          {renderHeader()}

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
                    <BulletList text={fiche.prerequisites} />
                  </td>
                </tr>
                {fiche.extensions && fiche.extensions.trim() !== "" && (
                  <tr className="border-b border-[#C9D2DC]">
                    <td className="py-1.5 font-bold text-[#1B3A5C] align-top">
                      Extensions
                    </td>
                    <td className="py-1.5">
                      <BulletList text={fiche.extensions} />
                    </td>
                  </tr>
                )}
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
          PAGES 2 À N : SÉANCES PACKÉES EN CONTINU (MODÈLE OFFICIEL MAROCAIN)
      ========================================================================= */}
      {effectiveModernPages.map((pageBlocks, pageIdx) => {
        const pageNumber = 2 + pageIdx;
        return (
          <div
            key={`page-${pageNumber}`}
            className="a4-page-sheet page-landscape"
          >
            <div>
              {renderHeader()}

              {pageBlocks.map((block, bIdx) => {
                const prev = bIdx > 0 ? pageBlocks[bIdx - 1] : null;
                const isSameSessionCont =
                  prev !== null &&
                  block.type === "seance" &&
                  block.isContinuation &&
                  prev.type === "seance" &&
                  prev.session.id === block.session.id;

                return (
                  <div
                    key={`p${pageNumber}-b${bIdx}`}
                    style={
                      bIdx === 0
                        ? undefined
                        : isSameSessionCont
                          ? { marginTop: 0 }
                          : { marginTop: "10px" }
                    }
                  >
                    {renderModernBlock(
                      block,
                      `p${pageNumber}-block-${bIdx}`,
                      isSameSessionCont
                    )}
                  </div>
                );
              })}
            </div>

            {renderFooter(pageNumber)}
          </div>
        );
      })}

      {/* Legacy fallback pages */}
      {legacyChunks.map((chunk, chunkIdx) => {
        const pageNumber = 2 + effectiveModernPages.length + chunkIdx;
        return (
          <div
            key={`page-${pageNumber}`}
            className="a4-page-sheet page-landscape"
          >
            <div>
              {renderHeader()}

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
                      Partie {chunkIdx + 1} / {legacyChunks.length}
                    </span>
                  </div>
                  <table className="legacy-table w-full text-xs border-collapse border border-[#C9D2DC]">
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
                              <FicheContentRenderer content={session.demarche} />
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
            </div>

            {renderFooter(pageNumber)}
          </div>
        );
      })}
    </div>
  );
}
