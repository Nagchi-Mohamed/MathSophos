"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileCode2,
  FileText,
  FlaskConical,
  GraduationCap,
  History,
  Layers,
  Lightbulb,
  Loader2,
  Plus,
  Printer,
  RotateCcw,
  ScrollText,
  Search,
  Shuffle,
  Sigma,
  Trash2,
  X,
} from "lucide-react";
import { NagchiYellowEmblemIcon } from "@/components/ui/math-sophos-logo";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { LatexRenderer } from "@/components/latex-renderer";
import { SuperieurMathText } from "@/components/superieur/superieur-math";
import {
  SUPERIEUR_DISCIPLINES,
  getDisciplineMeta,
  type SuperieurDisciplineId,
} from "@/lib/superieur-catalog";
import {
  SUPERIEUR_BIOGRAPHIES,
  SUPERIEUR_COUNTER_EXAMPLES,
  SUPERIEUR_DICTIONARY,
  SUPERIEUR_FORMULAS,
  SUPERIEUR_METHODS,
} from "@/lib/superieur-reference-data";
import {
  getRandomSuperieurExercise,
  getSuperieurExercisesBySeries,
  type SuperieurCatalogData,
  type SuperieurExerciseDTO,
  type SuperieurLessonDTO,
} from "@/actions/superieur";
import { cn } from "@/lib/utils";

const PROGRESS_STORAGE_KEY = "nagchi-superieur-progress-v1";
const SHEET_STORAGE_KEY = "nagchi-superieur-td-sheet-v1";

type LessonStatus = "todo" | "learning" | "mastered";

interface SuperieurHubProps {
  initialData: SuperieurCatalogData;
  initialTab?: string;
  initialStream?: string;
  initialDiscipline?: string;
}

function normalizeSearch(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function buildLatexSheet(
  title: string,
  author: string,
  school: string,
  exercises: SuperieurExerciseDTO[],
  includeHints: boolean,
  includeSolutions: boolean,
): string {
  const esc = (v: string) => v.replace(/([%&#_])/g, "\\$1");
  const blocks = exercises.map((ex, idx) => {
    const parts = [
      `\\section*{Exercice ${idx + 1} \\hfill {\\small\\textit{(${esc(ex.streamLabel)})}}}`,
      ex.problemTextFr.trim(),
    ];
    if (includeHints && ex.hints.length > 0) {
      parts.push(
        `\\medskip\\noindent\\textbf{Indications :}\n\\begin{itemize}\n${ex.hints
          .map((h) => `  \\item ${h.trim()}`)
          .join("\n")}\n\\end{itemize}`,
      );
    }
    if (includeSolutions && ex.solutionFr.trim()) {
      parts.push(`\\medskip\\noindent\\textbf{Corrigé :}\n\n${ex.solutionFr.trim()}`);
    }
    return parts.join("\n\n");
  });

  return `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[french]{babel}
\\usepackage{amsmath,amssymb,amsthm,geometry}
\\geometry{margin=2cm}

\\title{${esc(title || "Feuille de TD — Mathématiques Supérieures")}}
\\author{${esc(author || "NAGCHI MATH ACADEMY — Prof. Mohamed Nagchi")}${school ? ` \\\\ ${esc(school)}` : ""}}
\\date{\\today}

\\begin{document}
\\maketitle

${blocks.join("\n\n\\bigskip\\hrule\\bigskip\n\n")}

\\end{document}
`;
}

function renderPrintableSheetHtml(
  title: string,
  author: string,
  school: string,
  exercises: SuperieurExerciseDTO[],
  includeHints: boolean,
  includeSolutions: boolean,
): string {
  const esc = (v: string) =>
    v
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const body = exercises
    .map(
      (ex, idx) => `
      <section style="margin-bottom:22px;page-break-inside:avoid;">
        <h2 style="font-size:14pt;color:#1e3a8a;border-bottom:1px solid #cbd5e1;padding-bottom:4px;">
          Exercice ${idx + 1} <span style="float:right;font-size:9pt;color:#64748b;font-weight:normal;">${esc(ex.streamLabel)} — ${esc(ex.seriesTitle)}</span>
        </h2>
        <div style="white-space:pre-wrap;line-height:1.55;">${esc(ex.problemTextFr)}</div>
        ${
          includeHints && ex.hints.length > 0
            ? `<div style="margin-top:8px;padding:8px 12px;background:#fefce8;border-left:3px solid #eab308;font-size:9.5pt;"><strong>Indications :</strong><br/>${ex.hints.map((h) => `• ${esc(h)}`).join("<br/>")}</div>`
            : ""
        }
        ${
          includeSolutions && ex.solutionFr
            ? `<div style="margin-top:10px;padding:10px 12px;background:#eff6ff;border-left:3px solid #2563eb;color:#1e3a8a;font-size:10pt;white-space:pre-wrap;"><strong>Corrigé :</strong><br/>${esc(ex.solutionFr)}</div>`
            : ""
        }
      </section>`,
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<title>${esc(title)}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.25/dist/katex.min.css" />
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.25/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.25/dist/contrib/auto-render.min.js"
  onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\\\[',right:'\\\\]',display:true},{left:'\\\\(',right:'\\\\)',display:false}],throwOnError:false});"></script>
<style>
  @page { size: A4; margin: 16mm; }
  body { font-family: Georgia, serif; color: #0f172a; line-height: 1.5; max-width: 180mm; margin: 0 auto; }
  header { border-bottom: 2px solid #0f213e; padding-bottom: 10px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; }
  h1 { margin: 0; font-size: 18pt; color: #0f213e; }
  .meta { font-size: 9.5pt; color: #475569; text-align: right; }
</style>
</head>
<body>
  <header>
    <div>
      <div style="font-size:9pt;letter-spacing:0.14em;color:#b45309;font-weight:bold;text-transform:uppercase;">NAGCHI MATH ACADEMY — Supérieur</div>
      <h1>${esc(title || "Feuille de TD — Mathématiques Supérieures")}</h1>
    </div>
    <div class="meta">
      <div><strong>${esc(author || "Prof. Mohamed Nagchi")}</strong></div>
      ${school ? `<div>${esc(school)}</div>` : ""}
      <div>${new Date().toLocaleDateString("fr-FR")}</div>
    </div>
  </header>
  ${body}
</body>
</html>`;
}

export function SuperieurHub({
  initialData,
  initialTab = "parcours",
  initialStream = "all",
  initialDiscipline = "all",
}: SuperieurHubProps) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [globalQuery, setGlobalQuery] = useState("");
  const [selectedStream, setSelectedStream] = useState(initialStream);
  const [selectedDiscipline, setSelectedDiscipline] = useState<SuperieurDisciplineId | "all">(
    (initialDiscipline as SuperieurDisciplineId | "all") || "all",
  );
  const [includeSummaries, setIncludeSummaries] = useState(false);

  // Dictionary filters
  const [dicoLetter, setDicoLetter] = useState<string>("ALL");

  // Progress tracking (localStorage)
  const [progressMap, setProgressMap] = useState<Record<string, LessonStatus>>({});

  // "Juste un exo" random trainer
  const [randomEx, setRandomEx] = useState<SuperieurExerciseDTO | null>(null);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [loadingRandom, setLoadingRandom] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);

  // Custom TD Sheet Builder (better than BibMath's feuille d'exercices!)
  const [sheetExercises, setSheetExercises] = useState<SuperieurExerciseDTO[]>([]);
  const [sheetTitle, setSheetTitle] = useState("Feuille de TD — Mathématiques Supérieures");
  const [sheetAuthor, setSheetAuthor] = useState("Prof. Mohamed Nagchi");
  const [sheetSchool, setSheetSchool] = useState("NAGCHI MATH ACADEMY");
  const [sheetIncludeHints, setSheetIncludeHints] = useState(true);
  const [sheetIncludeSolutions, setSheetIncludeSolutions] = useState(true);
  const [loadingSeriesId, setLoadingSeriesId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (savedProgress) setProgressMap(JSON.parse(savedProgress));
      const savedSheet = localStorage.getItem(SHEET_STORAGE_KEY);
      if (savedSheet) setSheetExercises(JSON.parse(savedSheet));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const cycleLessonProgress = useCallback((lessonId: string) => {
    setProgressMap((prev) => {
      const cur: LessonStatus = prev[lessonId] || "todo";
      const next: LessonStatus =
        cur === "todo" ? "learning" : cur === "learning" ? "mastered" : "todo";
      const updated = { ...prev, [lessonId]: next };
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  }, []);

  const persistSheet = useCallback((items: SuperieurExerciseDTO[]) => {
    setSheetExercises(items);
    try {
      localStorage.setItem(SHEET_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const addExerciseToSheet = useCallback(
    (ex: SuperieurExerciseDTO) => {
      if (sheetExercises.some((i) => i.id === ex.id)) {
        toast.info("Cet exercice est déjà dans votre feuille de TD.");
        return;
      }
      persistSheet([...sheetExercises, ex]);
      toast.success("Exercice ajouté à votre feuille de TD !");
    },
    [sheetExercises, persistSheet],
  );

  const addSeriesToSheet = useCallback(
    async (seriesId: string) => {
      setLoadingSeriesId(seriesId);
      try {
        const items = await getSuperieurExercisesBySeries(seriesId);
        if (items.length === 0) {
          toast.info("Aucun exercice dans cette série.");
          return;
        }
        const existingIds = new Set(sheetExercises.map((e) => e.id));
        const toAdd = items.filter((e) => !existingIds.has(e.id));
        if (toAdd.length === 0) {
          toast.info("Tous les exercices de cette série sont déjà dans la feuille.");
          return;
        }
        persistSheet([...sheetExercises, ...toAdd]);
        toast.success(`${toAdd.length} exercice(s) ajouté(s) à votre feuille de TD !`);
      } finally {
        setLoadingSeriesId(null);
      }
    },
    [sheetExercises, persistSheet],
  );

  const handleLoadRandomExercise = useCallback(
    async (resetSeen = false) => {
      setLoadingRandom(true);
      setShowHint(false);
      setShowSolution(false);
      try {
        const ex = await getRandomSuperieurExercise({
          streamSlug: selectedStream,
          discipline: selectedDiscipline === "all" ? undefined : selectedDiscipline,
          excludeIds: resetSeen ? [] : seenIds.slice(-40),
        });
        if (!ex) {
          toast.info("Aucun exercice trouvé pour ce filtre.");
          return;
        }
        setRandomEx(ex);
        setSeenIds((prev) => (resetSeen ? [ex.id] : [...prev, ex.id]));
      } finally {
        setLoadingRandom(false);
      }
    },
    [selectedStream, selectedDiscipline, seenIds],
  );

  useEffect(() => {
    if (activeTab === "exercices" && !randomEx && !loadingRandom) {
      void handleLoadRandomExercise(true);
    }
  }, [activeTab, randomEx, loadingRandom, handleLoadRandomExercise]);

  const copyText = useCallback(async (text: string, key: string, message = "Copié !") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(message);
      setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1600);
    } catch {
      toast.error("Impossible de copier dans le presse-papiers.");
    }
  }, []);

  const handleExportTex = () => {
    if (sheetExercises.length === 0) return;
    const tex = buildLatexSheet(
      sheetTitle,
      sheetAuthor,
      sheetSchool,
      sheetExercises,
      sheetIncludeHints,
      sheetIncludeSolutions,
    );
    const blob = new Blob([tex], { type: "text/x-tex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${sheetTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "feuille-td"}.tex`;
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(url);
    document.body.removeChild(a);
    toast.success("Fichier LaTeX (.tex) téléchargé !");
  };

  const handlePrintSheet = () => {
    if (sheetExercises.length === 0) return;
    const html = renderPrintableSheetHtml(
      sheetTitle,
      sheetAuthor,
      sheetSchool,
      sheetExercises,
      sheetIncludeHints,
      sheetIncludeSolutions,
    );
    const win = window.open("", "_blank", "width=900,height=700");
    if (!win) {
      toast.error("Autorisez les pop-ups pour ouvrir l'aperçu imprimable.");
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
    setTimeout(() => win.print(), 750);
  };

  const q = normalizeSearch(globalQuery);

  const filteredLessons = useMemo(() => {
    return initialData.lessons.filter((l) => {
      if (!includeSummaries && l.tier === "summary" && !q) return false;
      if (selectedStream !== "all" && l.streamSlug !== selectedStream) return false;
      if (selectedDiscipline !== "all" && l.discipline !== selectedDiscipline) return false;
      if (q) {
        const hay = normalizeSearch(`${l.titleFr} ${l.moduleName || ""} ${l.streamLabel} ${l.category || ""}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialData.lessons, includeSummaries, selectedStream, selectedDiscipline, q]);

  const filteredSeries = useMemo(() => {
    return initialData.series.filter((s) => {
      if (selectedStream !== "all" && s.streamSlug !== selectedStream) return false;
      if (selectedDiscipline !== "all" && s.discipline !== selectedDiscipline) return false;
      if (q) {
        const hay = normalizeSearch(`${s.title} ${s.lessonTitle || ""} ${s.streamLabel}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialData.series, selectedStream, selectedDiscipline, q]);

  const filteredExams = useMemo(() => {
    return initialData.exams.filter((e) => {
      if (selectedStream !== "all" && e.streamSlug !== selectedStream) return false;
      if (q) {
        const hay = normalizeSearch(`${e.title} ${e.subtitle || ""} ${e.streamLabel}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialData.exams, selectedStream, q]);

  const filteredDictionary = useMemo(() => {
    return SUPERIEUR_DICTIONARY.filter((d) => {
      if (selectedDiscipline !== "all" && d.discipline !== selectedDiscipline) return false;
      if (dicoLetter !== "ALL" && !normalizeSearch(d.termFr).startsWith(dicoLetter.toLowerCase())) {
        return false;
      }
      if (q) {
        const hay = normalizeSearch(`${d.termFr} ${d.termEn} ${d.definition} ${d.intuition}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => a.termFr.localeCompare(b.termFr, "fr"));
  }, [selectedDiscipline, dicoLetter, q]);

  const filteredFormulas = useMemo(() => {
    return SUPERIEUR_FORMULAS.filter((f) => {
      if (selectedDiscipline !== "all" && f.discipline !== selectedDiscipline) return false;
      if (q) {
        const hay = normalizeSearch(
          `${f.title} ${f.subtitle} ${f.items.map((i) => `${i.label} ${i.latex}`).join(" ")}`,
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedDiscipline, q]);

  const filteredCounterExamples = useMemo(() => {
    return SUPERIEUR_COUNTER_EXAMPLES.filter((c) => {
      if (selectedDiscipline !== "all" && c.discipline !== selectedDiscipline) return false;
      if (q) {
        const hay = normalizeSearch(`${c.title} ${c.falseBelief} ${c.explanation}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedDiscipline, q]);

  const filteredMethods = useMemo(() => {
    return SUPERIEUR_METHODS.filter((m) => {
      if (selectedDiscipline !== "all" && m.discipline !== selectedDiscipline) return false;
      if (q) {
        const hay = normalizeSearch(`${m.title} ${m.goal} ${m.steps.join(" ")}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedDiscipline, q]);

  const masteredCount = useMemo(
    () =>
      initialData.lessons.filter(
        (l) => l.tier === "complete" && progressMap[l.id] === "mastered",
      ).length,
    [initialData.lessons, progressMap],
  );

  const masteryPct =
    initialData.totals.completeLessons > 0
      ? Math.round((masteredCount / initialData.totals.completeLessons) * 100)
      : 0;

  const disciplineCounts = useMemo(() => {
    const map: Record<SuperieurDisciplineId, { lessons: number; series: number; exercises: number; dico: number }> = {
      analyse: { lessons: 0, series: 0, exercises: 0, dico: 0 },
      algebre: { lessons: 0, series: 0, exercises: 0, dico: 0 },
      topologie: { lessons: 0, series: 0, exercises: 0, dico: 0 },
      "calcul-diff": { lessons: 0, series: 0, exercises: 0, dico: 0 },
      probabilites: { lessons: 0, series: 0, exercises: 0, dico: 0 },
      "complexe-mesure": { lessons: 0, series: 0, exercises: 0, dico: 0 },
      numerique: { lessons: 0, series: 0, exercises: 0, dico: 0 },
    };
    for (const l of initialData.lessons) {
      if (l.tier === "complete") map[l.discipline].lessons += 1;
    }
    for (const s of initialData.series) {
      map[s.discipline].series += 1;
      map[s.discipline].exercises += s.exerciseCount;
    }
    for (const d of SUPERIEUR_DICTIONARY) {
      map[d.discipline].dico += 1;
    }
    return map;
  }, [initialData.lessons, initialData.series]);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const d of SUPERIEUR_DICTIONARY) {
      set.add(normalizeSearch(d.termFr)[0].toUpperCase());
    }
    return ["ALL", ...Array.from(set).sort()];
  }, []);

  const jumpToDiscipline = (id: SuperieurDisciplineId, tab: string = "cours") => {
    setSelectedDiscipline(id);
    setActiveTab(tab);
    window.scrollTo({ top: 280, behavior: "smooth" });
  };

  const renderLessonCard = (lesson: SuperieurLessonDTO) => {
    const disc = getDisciplineMeta(lesson.discipline);
    const status = progressMap[lesson.id] || "todo";
    return (
      <Card
        key={lesson.id}
        className="flex flex-col h-full border-border/70 hover:border-indigo-500/50 transition-all duration-200 hover:shadow-xl bg-card/95 overflow-hidden group"
      >
        <div className={`h-1 bg-gradient-to-r ${disc.accent}`} />
        <CardHeader className="pb-3 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="outline" className={cn("text-[10px] font-semibold", disc.badgeClass)}>
                {disc.shortLabel}
              </Badge>
              <Badge variant="secondary" className="text-[10px] font-semibold">
                {lesson.streamLabel}
              </Badge>
              {lesson.tier === "summary" && (
                <Badge variant="outline" className="text-[10px] border-dashed text-muted-foreground">
                  Synthèse
                </Badge>
              )}
            </div>
            <button
              type="button"
              onClick={() => cycleLessonProgress(lesson.id)}
              title={
                status === "mastered"
                  ? "Maîtrisé (cliquer pour réinitialiser)"
                  : status === "learning"
                    ? "En cours (cliquer pour marquer maîtrisé)"
                    : "Marquer comme en cours"
              }
              className={cn(
                "shrink-0 rounded-full p-1 transition-colors border",
                status === "mastered"
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-500"
                  : status === "learning"
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-500"
                    : "bg-muted/40 border-border text-muted-foreground hover:text-foreground",
              )}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <CardTitle className="font-serif text-base sm:text-lg leading-snug group-hover:text-indigo-500 dark:group-hover:text-indigo-300 transition-colors">
            <Link href={`/lessons/${lesson.slug}`}>{lesson.titleFr}</Link>
          </CardTitle>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> ~{lesson.readingMinutes} min
            </span>
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="w-3 h-3" /> {lesson.rigorLevel}
            </span>
            {lesson.linkedSeriesExerciseCount > 0 && (
              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                <FlaskConical className="w-3 h-3" /> {lesson.linkedSeriesExerciseCount} exo(s)
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent className="mt-auto pt-0 flex flex-wrap gap-2">
          <Link href={`/lessons/${lesson.slug}`} className="flex-1 min-w-[120px]">
            <Button size="sm" className="w-full gap-1.5 font-semibold bg-indigo-600 hover:bg-indigo-500 text-white">
              <BookOpen className="w-3.5 h-3.5" />
              Étudier
            </Button>
          </Link>
          {lesson.linkedSeriesId && (
            <Link href={`/exercises/${lesson.linkedSeriesId}`}>
              <Button size="sm" variant="outline" className="gap-1.5">
                <FlaskConical className="w-3.5 h-3.5" />
                TD
              </Button>
            </Link>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* ── Flagship Academic Observatory Hero ─────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-indigo-500/20 bg-gradient-to-br from-[#070d1f] via-[#0f172a] to-[#1a1338]">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

        <div className="container relative z-10 py-10 sm:py-14 md:py-16">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
              <NagchiYellowEmblemIcon size={16} className="drop-shadow-[0_0_4px_rgba(250,204,21,0.45)]" />
              <span>Bibliothèque Universitaire • CPGE • Licence • Ingénieur • Recherche</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              Mathématiques <span className="text-amber-300">Supérieures</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Cours complets avec démonstrations rigoureuses, <strong>{initialData.totals.exercises}+ exercices corrigés</strong>,
              encyclopédie bilingue FR/EN, formulaires LaTeX copiables, contre-exemples célèbres,
              mode <em>Juste un exo</em> et générateur de feuilles de TD imprimables.
            </p>

            {/* Instant Omnibox Search */}
            <div className="max-w-2xl mx-auto pt-2">
              <div className="relative">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <Input
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Rechercher un théorème, cours, série, mot FR/EN (ex: Cauchy, réduction, résidus, Banach)..."
                  className="h-12 sm:h-14 pl-12 pr-10 rounded-2xl bg-slate-900/90 border-indigo-400/30 text-white placeholder:text-slate-400 focus-visible:ring-amber-400/50 text-sm sm:text-base shadow-2xl"
                />
                {globalQuery && (
                  <button
                    type="button"
                    onClick={() => setGlobalQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800"
                    aria-label="Effacer la recherche"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {q && (
                <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs text-slate-300">
                  <button onClick={() => setActiveTab("cours")} className="px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 hover:bg-indigo-500/30">
                    Cours ({filteredLessons.length})
                  </button>
                  <button onClick={() => setActiveTab("exercices")} className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 hover:bg-emerald-500/30">
                    Séries ({filteredSeries.length})
                  </button>
                  <button onClick={() => setActiveTab("encyclopedie")} className="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 hover:bg-amber-500/30">
                    Encyclopédie ({filteredDictionary.length})
                  </button>
                  <button onClick={() => setActiveTab("formulaires")} className="px-2.5 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 hover:bg-violet-500/30">
                    Formulaires ({filteredFormulas.length})
                  </button>
                  <button onClick={() => setActiveTab("contre-exemples")} className="px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-400/30 hover:bg-rose-500/30">
                    Contre-exemples ({filteredCounterExamples.length})
                  </button>
                </div>
              )}
            </div>

            {/* Key KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 pt-4">
              {[
                { label: "Cours complets", value: initialData.totals.completeLessons, color: "text-indigo-300" },
                { label: "Exercices corrigés", value: initialData.totals.exercises, color: "text-emerald-300" },
                { label: "Annales & Partiels", value: initialData.totals.exams, color: "text-rose-300" },
                { label: "Entrées FR / EN", value: SUPERIEUR_DICTIONARY.length, color: "text-amber-300" },
                { label: "Contre-exemples", value: SUPERIEUR_COUNTER_EXAMPLES.length, color: "text-cyan-300" },
                { label: "Votre maîtrise", value: `${masteryPct}%`, color: "text-purple-300" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-3 py-2.5 text-center"
                >
                  <div className={cn("font-serif text-xl sm:text-2xl font-bold", stat.color)}>{stat.value}</div>
                  <div className="text-[11px] text-slate-300/90 mt-0.5 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Workspace ─────────────────────────────────────────────────── */}
      <div className="container py-6 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Scrollable Tab Bar (mobile-perfect!) */}
          <div className="overflow-x-auto no-scrollbar -mx-3.5 px-3.5 sm:mx-0 sm:px-0">
            <TabsList className="inline-flex h-auto w-max min-w-full sm:w-full sm:flex-wrap justify-start gap-1 bg-slate-900/90 border border-slate-800 p-1.5 rounded-2xl">
              <TabsTrigger value="parcours" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <Compass className="w-4 h-4" /> Parcours
              </TabsTrigger>
              <TabsTrigger value="cours" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <BookOpen className="w-4 h-4" /> Cours
              </TabsTrigger>
              <TabsTrigger value="exercices" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <FlaskConical className="w-4 h-4" /> Exercices &amp; TD
                {sheetExercises.length > 0 && (
                  <span className="ml-1 rounded-full bg-amber-400 text-slate-950 px-1.5 text-[10px] font-bold">
                    {sheetExercises.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="annales" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <ScrollText className="w-4 h-4" /> Annales
              </TabsTrigger>
              <TabsTrigger value="encyclopedie" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <BookMarked className="w-4 h-4" /> Dictionnaire FR/EN
              </TabsTrigger>
              <TabsTrigger value="formulaires" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <Sigma className="w-4 h-4" /> Formulaires
              </TabsTrigger>
              <TabsTrigger value="contre-exemples" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <AlertTriangle className="w-4 h-4" /> Contre-exemples
              </TabsTrigger>
              <TabsTrigger value="histoire" className="gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <History className="w-4 h-4" /> Histoire &amp; Méthodes
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Shared Filter Pills */}
          {(activeTab === "cours" ||
            activeTab === "exercices" ||
            activeTab === "encyclopedie" ||
            activeTab === "formulaires" ||
            activeTab === "contre-exemples" ||
            activeTab === "annales") && (
            <div className="space-y-2.5">
              {(activeTab === "cours" || activeTab === "exercices" || activeTab === "annales") && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">Filière :</span>
                  <button
                    type="button"
                    onClick={() => setSelectedStream("all")}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium border transition-colors",
                      selectedStream === "all"
                        ? "bg-amber-400 text-slate-950 border-amber-300 font-semibold"
                        : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500",
                    )}
                  >
                    Toutes
                  </button>
                  {initialData.streams.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelectedStream(st.slug)}
                      className={cn(
                        "px-3 py-1 rounded-full text-xs font-medium border transition-colors",
                        selectedStream === st.slug
                          ? "bg-amber-400 text-slate-950 border-amber-300 font-semibold"
                          : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500",
                      )}
                    >
                      {st.shortLabel}
                    </button>
                  ))}
                </div>
              )}

              {activeTab !== "annales" && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">Discipline :</span>
                  <button
                    type="button"
                    onClick={() => setSelectedDiscipline("all")}
                    className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium border transition-colors",
                      selectedDiscipline === "all"
                        ? "bg-indigo-600 text-white border-indigo-400"
                        : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500",
                    )}
                  >
                    Toutes
                  </button>
                  {SUPERIEUR_DISCIPLINES.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDiscipline(d.id)}
                      className={cn(
                        "px-2.5 py-1 rounded-full text-xs font-medium border transition-colors",
                        selectedDiscipline === d.id
                          ? "bg-indigo-600 text-white border-indigo-400"
                          : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500",
                      )}
                    >
                      {d.shortLabel}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ══ TAB 1: PARCOURS & FILIÈRES ══════════════════════════════════ */}
          <TabsContent value="parcours" className="space-y-10">
            {/* Streams */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Filières universitaires &amp; CPGE</h2>
                  <p className="text-sm text-slate-400">Accès direct aux cours complets, TD corrigés et annales de concours.</p>
                </div>
                <span className="text-xs text-slate-400">
                  Progression personnelle : <strong className="text-emerald-400">{masteredCount}/{initialData.totals.completeLessons}</strong> cours maîtrisés
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {initialData.streams.map((st) => (
                  <Card
                    key={st.id}
                    className="bg-slate-900/80 border-slate-800 hover:border-amber-400/50 transition-all hover:-translate-y-0.5 flex flex-col"
                  >
                    <CardHeader className="pb-3">
                      <Badge className="w-fit bg-indigo-500/20 text-indigo-300 border-indigo-500/30 mb-2">
                        {st.shortLabel}
                      </Badge>
                      <CardTitle className="font-serif text-lg text-white leading-snug">{st.name}</CardTitle>
                      {st.description && (
                        <CardDescription className="text-slate-400 text-xs line-clamp-2">{st.description}</CardDescription>
                      )}
                    </CardHeader>
                    <CardContent className="mt-auto space-y-3">
                      <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                        <div>
                          <div className="font-bold text-indigo-300 text-sm">{st.completeLessonsCount}</div>
                          <div className="text-slate-400">Cours</div>
                        </div>
                        <div>
                          <div className="font-bold text-emerald-300 text-sm">{st.exercisesCount}</div>
                          <div className="text-slate-400">Exos</div>
                        </div>
                        <div>
                          <div className="font-bold text-rose-300 text-sm">{st.examsCount}</div>
                          <div className="text-slate-400">Annales</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs"
                          onClick={() => {
                            setSelectedStream(st.slug);
                            setSelectedDiscipline("all");
                            setActiveTab("cours");
                          }}
                        >
                          Voir les cours
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-slate-700 text-slate-200 hover:bg-slate-800 text-xs"
                          onClick={() => {
                            setSelectedStream(st.slug);
                            setSelectedDiscipline("all");
                            setActiveTab("exercices");
                          }}
                        >
                          TD
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Discipline Knowledge Graph / Roadmap */}
            <div className="space-y-4">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Carte des disciplines &amp; prérequis</h2>
                <p className="text-sm text-slate-400">Parcours structuré de L1/MPSI jusqu&apos;à L3/Recherche (standard CPGE + BibMath + MIT/Harvard).</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {SUPERIEUR_DISCIPLINES.map((disc) => {
                  const counts = disciplineCounts[disc.id];
                  return (
                    <Card
                      key={disc.id}
                      className="bg-slate-900/80 border-slate-800 hover:border-indigo-400/50 transition-all flex flex-col overflow-hidden"
                    >
                      <div className={`h-1.5 bg-gradient-to-r ${disc.accent}`} />
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="outline" className={cn("text-[10px]", disc.badgeClass)}>
                            {disc.level}
                          </Badge>
                          <span className="text-[11px] italic text-slate-400">{disc.english}</span>
                        </div>
                        <CardTitle className="font-serif text-xl text-white mt-1">{disc.label}</CardTitle>
                        <CardDescription className="text-slate-400 text-xs leading-relaxed">
                          {disc.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="mt-auto space-y-3 pt-2">
                        {disc.prerequisites.length > 0 && (
                          <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-1">
                            <span>Prérequis :</span>
                            {disc.prerequisites.map((pid) => (
                              <span key={pid} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200">
                                {getDisciplineMeta(pid).shortLabel}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-3 text-xs text-slate-300 border-t border-slate-800 pt-2.5">
                          <span><strong>{counts.lessons}</strong> cours</span>
                          <span><strong>{counts.exercises}</strong> exos</span>
                          <span><strong>{counts.dico}</strong> déf.</span>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="secondary"
                            className="flex-1 text-xs gap-1"
                            onClick={() => jumpToDiscipline(disc.id, "cours")}
                          >
                            Cours <ArrowRight className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-slate-700 text-slate-200 hover:bg-slate-800 text-xs"
                            onClick={() => jumpToDiscipline(disc.id, "encyclopedie")}
                          >
                            Dico
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-slate-700 text-slate-200 hover:bg-slate-800 text-xs"
                            onClick={() => jumpToDiscipline(disc.id, "formulaires")}
                          >
                            Formules
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Why better than BibMath strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab("exercices")}
                className="text-left p-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10 transition-colors"
              >
                <Shuffle className="w-6 h-6 text-emerald-400 mb-2" />
                <div className="font-serif font-bold text-lg text-white">Mode « Juste un exo » + Feuille TD</div>
                <p className="text-xs text-slate-300 mt-1">Tire un exercice corrigé au hasard ou compose ta feuille sur-mesure exportable en <strong>LaTeX (.tex)</strong> et <strong>PDF</strong>.</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("contre-exemples")}
                className="text-left p-5 rounded-2xl border border-rose-500/30 bg-rose-500/5 hover:bg-rose-500/10 transition-colors"
              >
                <AlertTriangle className="w-6 h-6 text-rose-400 mb-2" />
                <div className="font-serif font-bold text-lg text-white">Coffre des Contre-exemples</div>
                <p className="text-xs text-slate-300 mt-1">Les pièges classiques de colles et d&apos;oraux (Weierstrass, Fubini, A₄, ℓ²) avec la bonne hypothèse manquante.</p>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("encyclopedie")}
                className="text-left p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10 transition-colors"
              >
                <BookMarked className="w-6 h-6 text-amber-400 mb-2" />
                <div className="font-serif font-bold text-lg text-white">Encyclopédie Bilingue FR ↔ EN</div>
                <p className="text-xs text-slate-300 mt-1">Définitions formelles KaTeX, intuition géométrique et traduction anglaise pour lire Rudin, MIT OCW et la recherche.</p>
              </button>
            </div>

            {/* BibMath+ Spotlight: Mathématicien(ne) du mois & Outils rapides */}
            {(() => {
              const bio = SUPERIEUR_BIOGRAPHIES[new Date().getMonth() % SUPERIEUR_BIOGRAPHIES.length];
              return (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
                  <div className="lg:col-span-2 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 p-6 flex flex-col justify-between gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                        <NagchiYellowEmblemIcon size={15} className="drop-shadow-[0_0_4px_rgba(250,204,21,0.45)]" /> Mathématicien(ne) du mois
                      </span>
                      <span className="text-xs text-slate-400">{bio.era} • {bio.origin}</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <h3 className="font-serif text-2xl font-bold text-white">{bio.name}</h3>
                        <span className="text-sm text-indigo-300 font-medium">({bio.years})</span>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        <SuperieurMathText content={bio.contribution} />
                      </p>
                      <div className="mt-3 rounded-xl bg-slate-950/80 border border-slate-800 px-4 py-3 overflow-x-auto">
                        <LatexRenderer formula={bio.keyFormula} displayMode />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {bio.domains.map((dom) => (
                          <span key={dom} className="px-2 py-0.5 rounded-full bg-slate-800 text-[11px] text-slate-300">
                            {dom}
                          </span>
                        ))}
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-amber-400/40 text-amber-200 hover:bg-amber-500/10 text-xs gap-1"
                        onClick={() => setActiveTab("histoire")}
                      >
                        Explorer l&apos;Histoire &amp; Méthodes <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-white">Écosystème &amp; Concours</h3>
                      <p className="text-xs text-slate-400 mt-0.5">Tout ce que propose BibMath, réuni avec l&apos;IA et les outils interactifs.</p>
                    </div>
                    <div className="space-y-2">
                      <Link href="/forum" className="flex items-center justify-between p-3 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-indigo-400/50 transition-colors">
                        <span className="text-sm font-medium text-white">Forum d&apos;entraide</span>
                        <ArrowRight className="w-4 h-4 text-indigo-300" />
                      </Link>
                      <Link href="/calculators" className="flex items-center justify-between p-3 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-emerald-400/50 transition-colors">
                        <span className="text-sm font-medium text-white">Calculatrices &amp; Tracés</span>
                        <ArrowRight className="w-4 h-4 text-emerald-300" />
                      </Link>
                      <Link href="/" className="flex items-center justify-between p-3 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-amber-400/50 transition-colors">
                        <span className="text-sm font-medium text-white">Solveur IA (style Nagchi)</span>
                        <ArrowRight className="w-4 h-4 text-amber-300" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveTab("annales")}
                        className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-rose-400/50 transition-colors text-left"
                      >
                        <span className="text-sm font-medium text-white">Concours CNC • Capes • Agrég</span>
                        <ArrowRight className="w-4 h-4 text-rose-300" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </TabsContent>

          {/* ══ TAB 2: COURS (CATALOGUE DÉDOUBLONNÉ) ══════════════════════ */}
          <TabsContent value="cours" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/70 border border-slate-800 p-3.5 rounded-xl">
              <div className="text-sm text-slate-300">
                <strong className="text-white">{filteredLessons.length}</strong> cours affiché{filteredLessons.length > 1 ? "s" : ""}
                {!includeSummaries && !q && (
                  <span className="text-slate-400"> (catalogue principal sans doublons ni fiches courtes)</span>
                )}
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <Checkbox
                  checked={includeSummaries}
                  onCheckedChange={(v) => setIncludeSummaries(v === true)}
                />
                <span>Inclure les fiches de synthèse complémentaires ({initialData.totals.totalLessons - initialData.totals.completeLessons})</span>
              </label>
            </div>

            {filteredLessons.length === 0 ? (
              <Card className="bg-slate-900 border-slate-800 p-10 text-center space-y-3">
                <p className="text-slate-300 text-sm">Aucun cours ne correspond à vos filtres actuels.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {!includeSummaries && (
                    <Button size="sm" variant="secondary" onClick={() => setIncludeSummaries(true)}>
                      Inclure les fiches de synthèse
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-slate-700 text-slate-200"
                    onClick={() => {
                      setSelectedStream("all");
                      setSelectedDiscipline("all");
                      setGlobalQuery("");
                    }}
                  >
                    Réinitialiser les filtres
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredLessons.map(renderLessonCard)}
              </div>
            )}
          </TabsContent>

          {/* ══ TAB 3: EXERCICES, JUSTE UN EXO & GÉNÉRATEUR TD LATEX ════════ */}
          <TabsContent value="exercices" className="space-y-8">
            {/* Mode "Juste un exo" */}
            <Card className="bg-gradient-to-br from-slate-900 to-indigo-950/60 border-indigo-500/30">
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 mb-1">
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>Entraînement aléatoire — Style Colle / Écrit</span>
                    </div>
                    <CardTitle className="font-serif text-xl sm:text-2xl text-white">Juste un exo</CardTitle>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="border-emerald-500/40 text-emerald-300">
                      {solvedCount} réussi{solvedCount > 1 ? "s" : ""}
                    </Badge>
                    <Button
                      size="sm"
                      onClick={() => void handleLoadRandomExercise(false)}
                      disabled={loadingRandom}
                      className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold gap-1.5"
                    >
                      {loadingRandom ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Shuffle className="w-3.5 h-3.5" />}
                      Autre exercice
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {loadingRandom && !randomEx ? (
                  <div className="py-10 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Chargement d&apos;un exercice...
                  </div>
                ) : randomEx ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <Badge className={getDisciplineMeta(randomEx.discipline).badgeClass}>
                        {getDisciplineMeta(randomEx.discipline).shortLabel}
                      </Badge>
                      <Badge variant="secondary">{randomEx.streamLabel}</Badge>
                      <span className="text-slate-400 truncate max-w-full">{randomEx.seriesTitle}</span>
                    </div>
                    <div className="p-4 sm:p-5 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-100 text-sm sm:text-base">
                      <SuperieurMathText content={randomEx.problemTextFr} />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {randomEx.hints.length > 0 && (
                        <Button size="sm" variant="outline" className="border-amber-500/40 text-amber-300 gap-1.5" onClick={() => setShowHint((v) => !v)}>
                          <Lightbulb className="w-3.5 h-3.5" />
                          {showHint ? "Masquer l'indice" : `Indice (${randomEx.hints.length})`}
                        </Button>
                      )}
                      <Button size="sm" variant="outline" className="border-indigo-400/40 text-indigo-300 gap-1.5" onClick={() => setShowSolution((v) => !v)}>
                        {showSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        {showSolution ? "Masquer le corrigé" : "Voir le corrigé"}
                      </Button>
                      <Button size="sm" variant="outline" className="border-emerald-500/40 text-emerald-300 gap-1.5" onClick={() => { setSolvedCount((c) => c + 1); toast.success("Bravo ! Passons au suivant."); }}>
                        <Check className="w-3.5 h-3.5" /> Marquer réussi
                      </Button>
                      <Button size="sm" variant="secondary" className="gap-1.5" onClick={() => addExerciseToSheet(randomEx)}>
                        <Plus className="w-3.5 h-3.5" /> Ajouter à ma feuille TD
                      </Button>
                      {randomEx.lessonSlug && (
                        <Link href={`/lessons/${randomEx.lessonSlug}`}>
                          <Button size="sm" variant="ghost" className="text-slate-300 hover:text-white gap-1.5">
                            <BookOpen className="w-3.5 h-3.5" /> Revoir le cours
                          </Button>
                        </Link>
                      )}
                    </div>
                    {showHint && randomEx.hints.length > 0 && (
                      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-100 text-sm space-y-2">
                        <div className="font-semibold text-amber-300 flex items-center gap-1.5">
                          <Lightbulb className="w-4 h-4" /> Indications
                        </div>
                        {randomEx.hints.map((h, i) => (
                          <SuperieurMathText key={i} content={h} />
                        ))}
                      </div>
                    )}
                    {showSolution && (
                      <div className="p-4 sm:p-5 rounded-xl bg-blue-500/10 border border-blue-400/30 text-slate-100 text-sm space-y-2">
                        <div className="font-semibold text-blue-300 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> Corrigé détaillé
                        </div>
                        <SuperieurMathText content={randomEx.solutionFr} />
                      </div>
                    )}
                  </>
                ) : null}
              </CardContent>
            </Card>

            {/* Générateur de Feuille de TD (LaTeX + PDF) */}
            <Card className="bg-slate-900/90 border-amber-400/30">
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <CardTitle className="font-serif text-xl text-white flex items-center gap-2">
                      <FileCode2 className="w-5 h-5 text-amber-400" />
                      Générateur de Feuille de TD (LaTeX &amp; PDF)
                    </CardTitle>
                    <CardDescription className="text-slate-400 text-xs">
                      Composez une feuille personnalisée à partir de n&apos;importe quelle série, puis exportez en `.tex` ou imprimez en PDF.
                    </CardDescription>
                  </div>
                  {sheetExercises.length > 0 && (
                    <Button size="sm" variant="ghost" className="text-rose-400 hover:text-rose-300 gap-1" onClick={() => persistSheet([])}>
                      <Trash2 className="w-3.5 h-3.5" /> Vider ({sheetExercises.length})
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs text-slate-300">Titre de la feuille</Label>
                    <Input value={sheetTitle} onChange={(e) => setSheetTitle(e.target.value)} className="bg-slate-950 border-slate-700 text-white h-9 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-slate-300">Auteur / Professeur</Label>
                    <Input value={sheetAuthor} onChange={(e) => setSheetAuthor(e.target.value)} className="bg-slate-950 border-slate-700 text-white h-9 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-slate-300">Établissement</Label>
                    <Input value={sheetSchool} onChange={(e) => setSheetSchool(e.target.value)} className="bg-slate-950 border-slate-700 text-white h-9 text-xs" />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox checked={sheetIncludeHints} onCheckedChange={(v) => setSheetIncludeHints(v === true)} />
                      <span>Inclure les indices</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox checked={sheetIncludeSolutions} onCheckedChange={(v) => setSheetIncludeSolutions(v === true)} />
                      <span>Inclure les corrigés</span>
                    </label>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" disabled={sheetExercises.length === 0} onClick={() => copyText(buildLatexSheet(sheetTitle, sheetAuthor, sheetSchool, sheetExercises, sheetIncludeHints, sheetIncludeSolutions), "sheet-tex", "Code LaTeX copié !")} className="border-slate-700 gap-1.5 text-xs">
                      <Copy className="w-3.5 h-3.5" /> Copier LaTeX
                    </Button>
                    <Button size="sm" variant="outline" disabled={sheetExercises.length === 0} onClick={handleExportTex} className="border-amber-500/40 text-amber-300 gap-1.5 text-xs">
                      <Download className="w-3.5 h-3.5" /> Télécharger .tex
                    </Button>
                    <Button size="sm" disabled={sheetExercises.length === 0} onClick={handlePrintSheet} className="bg-indigo-600 hover:bg-indigo-500 text-white gap-1.5 text-xs">
                      <Printer className="w-3.5 h-3.5" /> Imprimer / PDF
                    </Button>
                  </div>
                </div>
                {sheetExercises.length === 0 ? (
                  <p className="text-xs text-slate-400 italic border border-dashed border-slate-700 rounded-lg p-3 text-center">
                    Cliquez sur « + TD » sur une série ci-dessous ou « Ajouter à ma feuille TD » depuis Juste un exo.
                  </p>
                ) : (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {sheetExercises.map((ex, i) => (
                      <div key={ex.id} className="flex items-center justify-between gap-2 text-xs bg-slate-950/70 border border-slate-800 rounded-lg px-3 py-2">
                        <span className="truncate text-slate-200">
                          <strong>Ex. {i + 1}</strong> — {ex.seriesTitle} <span className="text-slate-400">({ex.streamLabel})</span>
                        </span>
                        <button type="button" onClick={() => persistSheet(sheetExercises.filter((item) => item.id !== ex.id))} className="text-slate-400 hover:text-rose-400 shrink-0" aria-label="Retirer">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* All 37 TD Series */}
            <div className="space-y-3">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                Bibliothèque des séries corrigées ({filteredSeries.length})
              </h3>
              {filteredSeries.length === 0 ? (
                <Card className="bg-slate-900/80 border-slate-800 p-8 text-center space-y-3">
                  <p className="text-sm text-slate-300">Aucune série ne correspond à vos filtres.</p>
                  <Button size="sm" variant="outline" className="border-slate-700 text-slate-200" onClick={() => { setSelectedStream("all"); setSelectedDiscipline("all"); setGlobalQuery(""); }}>
                    Voir toutes les séries
                  </Button>
                </Card>
              ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSeries.map((s) => {
                  const disc = getDisciplineMeta(s.discipline);
                  return (
                    <Card key={s.id} className="bg-slate-900/80 border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col overflow-hidden">
                      <div className={`h-1 bg-gradient-to-r ${disc.accent}`} />
                      <CardHeader className="pb-2">
                        <div className="flex flex-wrap gap-1.5 mb-1.5">
                          <Badge variant="outline" className={cn("text-[10px]", disc.badgeClass)}>{disc.shortLabel}</Badge>
                          <Badge variant="secondary" className="text-[10px]">{s.streamLabel}</Badge>
                        </div>
                        <CardTitle className="font-serif text-base text-white leading-snug">{s.title}</CardTitle>
                        <CardDescription className="text-xs text-slate-400">
                          <Layers className="w-3 h-3 inline mr-1" /> {s.exerciseCount} exercices corrigés
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="mt-auto pt-2 flex gap-2">
                        <Link href={`/exercises/${s.id}`} className="flex-1">
                          <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs">
                            Ouvrir la série
                          </Button>
                        </Link>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={loadingSeriesId === s.id}
                          onClick={() => void addSeriesToSheet(s.id)}
                          className="border-slate-700 text-slate-200 hover:bg-slate-800 text-xs gap-1"
                          title="Ajouter tous les exercices à la feuille de TD"
                        >
                          {loadingSeriesId === s.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                          TD
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              )}
            </div>
          </TabsContent>

          {/* ══ TAB 4: ANNALES & PARTIELS ═══════════════════════════════════ */}
          <TabsContent value="annales" className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-white">Annales de Concours, Partiels &amp; Devoirs Surveillés ({filteredExams.length})</h2>
            {filteredExams.length === 0 ? (
              <Card className="bg-slate-900/80 border-slate-800 p-8 text-center space-y-3">
                <p className="text-sm text-slate-300">Aucune annale ne correspond à votre filtre.</p>
                <Button size="sm" variant="outline" className="border-slate-700 text-slate-200" onClick={() => { setSelectedStream("all"); setGlobalQuery(""); }}>
                  Voir toutes les annales
                </Button>
              </Card>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredExams.map((exam) => (
                <Card key={exam.id} className="bg-slate-900/80 border-slate-800 hover:border-rose-500/40 transition-all flex flex-col">
                  <div className="h-1 bg-gradient-to-r from-rose-500 to-amber-500" />
                  <CardHeader className="pb-2">
                    <div className="flex flex-wrap gap-1.5 mb-1.5">
                      <Badge className="bg-rose-500/15 text-rose-300 border-rose-500/30 text-[10px]">
                        {exam.type === "EXAM" ? "Épreuve / Annale" : "Devoir Surveillé"}
                      </Badge>
                      <Badge variant="secondary" className="text-[10px]">{exam.streamLabel}</Badge>
                    </div>
                    <CardTitle className="font-serif text-lg text-white leading-snug">{exam.title}</CardTitle>
                    {exam.subtitle && <CardDescription className="text-xs text-slate-400">{exam.subtitle}</CardDescription>}
                  </CardHeader>
                  <CardContent className="mt-auto space-y-3 pt-2">
                    <div className="flex flex-wrap gap-3 text-xs text-slate-300 bg-slate-950/60 px-3 py-2 rounded-lg border border-slate-800">
                      <span>{exam.exerciseCount} problème(s)</span>
                      <span>{exam.duration}</span>
                      <span>{exam.totalPoints} pts</span>
                    </div>
                    <Link href={`/exams-controls/${exam.id}`} className="block">
                      <Button size="sm" className="w-full bg-rose-600 hover:bg-rose-500 text-white gap-1.5">
                        <FileText className="w-3.5 h-3.5" /> Consulter le sujet &amp; corrigé
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
            )}
          </TabsContent>

          {/* ══ TAB 5: DICTIONNAIRE & LEXIQUE FR/EN ════════════════════════ */}
          <TabsContent value="encyclopedie" className="space-y-4">
            <div className="flex flex-wrap items-center gap-1">
              {availableLetters.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setDicoLetter(letter)}
                  className={cn(
                    "min-w-[30px] h-8 px-2 rounded-lg text-xs font-bold border transition-colors",
                    dicoLetter === letter
                      ? "bg-amber-400 text-slate-950 border-amber-300"
                      : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600",
                  )}
                >
                  {letter === "ALL" ? "A–Z" : letter}
                </button>
              ))}
            </div>

            {filteredDictionary.length === 0 ? (
              <Card className="bg-slate-900/80 border-slate-800 p-8 text-center space-y-3">
                <p className="text-sm text-slate-300">Aucune entrée du dictionnaire pour cette lettre ou ce filtre.</p>
                <Button size="sm" variant="outline" className="border-slate-700 text-slate-200" onClick={() => { setDicoLetter("ALL"); setSelectedDiscipline("all"); setGlobalQuery(""); }}>
                  Afficher tout le dictionnaire
                </Button>
              </Card>
            ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredDictionary.map((entry) => {
                const disc = getDisciplineMeta(entry.discipline);
                return (
                  <Card key={entry.id} className="bg-slate-900/85 border-slate-800 overflow-hidden">
                    <div className={`h-1 bg-gradient-to-r ${disc.accent}`} />
                    <CardHeader className="pb-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="outline" className={cn("text-[10px]", disc.badgeClass)}>{disc.shortLabel}</Badge>
                        <Badge variant="secondary" className="text-[10px]">{entry.level}</Badge>
                      </div>
                      <CardTitle className="font-serif text-xl text-white mt-1">{entry.termFr}</CardTitle>
                      <p className="text-xs italic text-amber-300/90">EN : {entry.termEn}</p>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm text-slate-200">
                      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                        <SuperieurMathText content={entry.definition} />
                      </div>
                      <p className="text-xs text-slate-300">
                        <strong className="text-indigo-300">Intuition : </strong>
                        <SuperieurMathText content={entry.intuition} className="inline" />
                      </p>
                      <div className="text-xs text-emerald-200 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
                        <strong className="text-emerald-300">Exemple : </strong>
                        <SuperieurMathText content={entry.example} className="inline" />
                      </div>
                      {entry.counterExample && (
                        <div className="text-xs text-rose-200 bg-rose-500/10 border border-rose-500/20 rounded-lg p-2.5">
                          <strong className="text-rose-300">Contre-exemple : </strong>
                          <SuperieurMathText content={entry.counterExample} className="inline" />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            )}
          </TabsContent>

          {/* ══ TAB 6: FORMULAIRES DE RÉFÉRENCE ═════════════════════════════ */}
          <TabsContent value="formulaires" className="space-y-6">
            {filteredFormulas.length === 0 && (
              <Card className="bg-slate-900/80 border-slate-800 p-8 text-center space-y-3">
                <p className="text-sm text-slate-300">Aucun formulaire ne correspond à votre filtre.</p>
                <Button size="sm" variant="outline" className="border-slate-700 text-slate-200" onClick={() => { setSelectedDiscipline("all"); setGlobalQuery(""); }}>
                  Afficher tous les formulaires
                </Button>
              </Card>
            )}
            {filteredFormulas.map((sheet) => {
              const disc = getDisciplineMeta(sheet.discipline);
              return (
                <Card key={sheet.id} className="bg-slate-900/85 border-slate-800 overflow-hidden">
                  <div className={`h-1 bg-gradient-to-r ${disc.accent}`} />
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <CardTitle className="font-serif text-xl sm:text-2xl text-white">{sheet.title}</CardTitle>
                        <CardDescription className="text-slate-400 text-xs">{sheet.subtitle}</CardDescription>
                      </div>
                      <Badge variant="outline" className={cn("text-[10px]", disc.badgeClass)}>{disc.shortLabel}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {sheet.items.map((item, idx) => {
                      const key = `${sheet.id}-${idx}`;
                      return (
                        <div key={key} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-indigo-300">
                              <SuperieurMathText content={item.label} className="inline" />
                            </span>
                            <button
                              type="button"
                              onClick={() => void copyText(item.latex, key, "Formule LaTeX copiée !")}
                              className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0"
                            >
                              {copiedKey === key ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              LaTeX
                            </button>
                          </div>
                          <div className="overflow-x-auto no-scrollbar py-1 text-white">
                            <LatexRenderer formula={item.latex} displayMode={true} />
                          </div>
                          {item.note && (
                            <p className="text-[11px] text-slate-400 leading-snug pt-0.5">
                              <SuperieurMathText content={item.note} className="inline" />
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          {/* ══ TAB 7: CONTRE-EXEMPLES CÉLÈBRES ═════════════════════════════ */}
          <TabsContent value="contre-exemples" className="space-y-4">
            {filteredCounterExamples.length === 0 && (
              <Card className="bg-slate-900/80 border-slate-800 p-8 text-center space-y-3">
                <p className="text-sm text-slate-300">Aucun contre-exemple ne correspond à votre filtre.</p>
                <Button size="sm" variant="outline" className="border-slate-700 text-slate-200" onClick={() => { setSelectedDiscipline("all"); setGlobalQuery(""); }}>
                  Afficher tous les contre-exemples
                </Button>
              </Card>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredCounterExamples.map((ce) => {
                const disc = getDisciplineMeta(ce.discipline);
                return (
                  <Card key={ce.id} className="bg-slate-900/85 border-slate-800 overflow-hidden">
                    <div className="h-1 bg-gradient-to-r from-rose-500 to-amber-500" />
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="outline" className={cn("text-[10px]", disc.badgeClass)}>{disc.shortLabel}</Badge>
                        <button
                          type="button"
                          onClick={() => void copyText(ce.exampleLatex, ce.id, "Contre-exemple LaTeX copié !")}
                          className="text-[10px] inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                        >
                          <Copy className="w-3 h-3" /> LaTeX
                        </button>
                      </div>
                      <CardTitle className="font-serif text-lg text-white mt-1">
                        <SuperieurMathText content={ce.title} />
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-xs sm:text-sm">
                      <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-200">
                        <strong className="text-rose-300">Piège / Fausse intuition : </strong>
                        <SuperieurMathText content={ce.falseBelief} className="inline" />
                      </div>
                      <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 overflow-x-auto text-white">
                        <LatexRenderer formula={ce.exampleLatex} displayMode={true} />
                      </div>
                      <div className="text-slate-200">
                        <SuperieurMathText content={ce.explanation} />
                      </div>
                      <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-200">
                        <strong className="text-emerald-300">Hypothèse manquante : </strong>
                        <SuperieurMathText content={ce.missingHypothesis} className="inline" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* ══ TAB 8: HISTOIRE & FICHES MÉTHODE ════════════════════════════ */}
          <TabsContent value="histoire" className="space-y-10">
            {/* Methods */}
            <div className="space-y-4">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Fiches Méthode — Rigueur &amp; Colles</h2>
                <p className="text-sm text-slate-400">Algorithmes mentaux et réflexes d&apos;examinateur pour les écrits et oraux.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredMethods.length === 0 && (
                  <Card className="md:col-span-2 bg-slate-900/80 border-slate-800 p-8 text-center space-y-3">
                    <p className="text-sm text-slate-300">Aucune fiche méthode ne correspond à votre filtre.</p>
                    <Button size="sm" variant="outline" className="border-slate-700 text-slate-200" onClick={() => { setSelectedDiscipline("all"); setGlobalQuery(""); }}>
                      Afficher toutes les fiches méthode
                    </Button>
                  </Card>
                )}
                {filteredMethods.map((m) => (
                  <Card key={m.id} className="bg-slate-900/85 border-slate-800">
                    <CardHeader className="pb-2">
                      <Badge variant="outline" className={cn("w-fit text-[10px]", getDisciplineMeta(m.discipline).badgeClass)}>
                        {getDisciplineMeta(m.discipline).shortLabel}
                      </Badge>
                      <CardTitle className="font-serif text-lg text-white mt-1">
                        <SuperieurMathText content={m.title} />
                      </CardTitle>
                      <CardDescription className="text-xs text-slate-400">
                        <SuperieurMathText content={m.goal} />
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-xs sm:text-sm text-slate-200">
                      <ol className="list-decimal pl-5 space-y-1.5">
                        {m.steps.map((step, i) => (
                          <li key={i}><SuperieurMathText content={step} className="inline" /></li>
                        ))}
                      </ol>
                      <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs">
                        <strong className="text-amber-300">Piège classique : </strong>
                        <SuperieurMathText content={m.pitfall} className="inline" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Mathematicians timeline */}
            <div className="space-y-4">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">Grandes figures de l&apos;histoire des mathématiques</h2>
                <p className="text-sm text-slate-400">D&apos;Al-Khwarizmi à Maryam Mirzakhani — contexte, intuition et formules fondatrices.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {SUPERIEUR_BIOGRAPHIES.map((bio) => (
                  <Card key={bio.name} className="bg-slate-900/85 border-slate-800 flex flex-col">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-amber-300 font-semibold">
                        <span>{bio.years}</span>
                        <span className="text-slate-400 font-normal">{bio.origin}</span>
                      </div>
                      <CardTitle className="font-serif text-lg text-white">{bio.name}</CardTitle>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {bio.domains.map((dom) => (
                          <Badge key={dom} variant="secondary" className="text-[10px]">{dom}</Badge>
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 mt-auto text-xs text-slate-300">
                      <p><SuperieurMathText content={bio.contribution} /></p>
                      <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 overflow-x-auto text-white">
                        <LatexRenderer formula={bio.keyFormula} displayMode={true} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Bottom quick reset when filtering */}
        {(selectedStream !== "all" || selectedDiscipline !== "all" || globalQuery) && (
          <div className="mt-8 flex justify-center">
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-1.5"
              onClick={() => {
                setSelectedStream("all");
                setSelectedDiscipline("all");
                setGlobalQuery("");
                setDicoLetter("ALL");
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser tous les filtres
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
