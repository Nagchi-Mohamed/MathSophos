"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { canDownloadTeacherPdf } from "@/lib/roles";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  FileCheck2,
  GraduationCap,
  Lightbulb,
  ListChecks,
  Moon,
  Printer,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExerciseContentRenderer } from "@/components/exercises/exercise-content-renderer";
import { ExerciseVideoButton } from "@/components/exercises/exercise-video-button";
import { SeriesHeaderVideoButton } from "@/components/exercises/series-header-video-button";
import { SeriesDownloadButton } from "@/components/exercises/series-download-button";
import { LessonContentRenderer } from "@/components/lessons/lesson-content-renderer";
import { formatLevel, formatStream } from "@/utils/formatters";

interface SeriesExerciseItem {
  id: string;
  problemTextFr: string;
  problemTextEn?: string | null;
  solutionFr: string;
  solutionEn?: string | null;
  hints?: string[];
  order: number;
}

interface SeriesViewProps {
  series: {
    id: string;
    title: string;
    description?: string | null;
    cycle: string;
    level: string;
    stream?: string | null;
    semester: number;
    exercises: SeriesExerciseItem[];
    lesson?: {
      id: string;
      slug: string;
      titleFr: string;
      order?: number;
      module?: { id: string; name: string } | null;
      educationalStream?: { id: string; name: string } | null;
    } | null;
    educationalStream?: { id: string; name: string } | null;
  };
  isAdmin: boolean;
}

function getDifficultyTier(index: number, total: number): { label: string; color: string } {
  const ratio = total <= 1 ? 0.5 : index / (total - 1);
  if (ratio <= 0.25) {
    return {
      label: "Application directe",
      color: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    };
  }
  if (ratio <= 0.55) {
    return {
      label: "Consolidation",
      color: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
    };
  }
  if (ratio <= 0.8) {
    return {
      label: "Approfondissement",
      color: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    };
  }
  return {
    label: "Problème de synthèse",
    color: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30",
  };
}

export function SeriesExercisesView({ series, isAdmin }: SeriesViewProps) {
  const canDownloadPdf = true;
  const [paperMode, setPaperMode] = useState(false);
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [tierFilter, setTierFilter] = useState<string>("ALL");

  useEffect(() => {
    const saved = localStorage.getItem("mathsophos-paper-mode");
    if (saved === "true") setPaperMode(true);
  }, []);

  const togglePaperMode = () => {
    const next = !paperMode;
    setPaperMode(next);
    localStorage.setItem("mathsophos-paper-mode", String(next));
  };

  const allExpanded =
    series.exercises.length > 0 &&
    series.exercises.every((ex) => Boolean(openSolutions[ex.id]));

  const toggleAllSolutions = () => {
    const nextVal = !allExpanded;
    const map: Record<string, boolean> = {};
    for (const ex of series.exercises) map[ex.id] = nextVal;
    setOpenSolutions(map);
  };

  const cycleLabel =
    series.cycle === "COLLEGE"
      ? "Collège"
      : series.cycle === "SUPERIEUR"
        ? "Supérieur"
        : "Lycée";

  const backHref =
    series.cycle === "SUPERIEUR"
      ? `/exercises?cycle=SUPERIEUR`
      : `/exercises?cycle=${series.cycle}&level=${series.level}&semester=${series.semester}${
          series.stream && series.stream !== "NONE" ? `&stream=${series.stream}` : ""
        }`;

  const examsHref =
    series.cycle === "SUPERIEUR"
      ? `/exams-controls?cycle=SUPERIEUR`
      : `/exams-controls?cycle=${series.cycle}&level=${series.level}&semester=${series.semester}${
          series.stream && series.stream !== "NONE" ? `&stream=${series.stream}` : ""
        }`;

  const cleanTitle = series.title
    .replace(/^Série d'Exercices Corrigés\s*:\s*/i, "")
    .trim();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        paperMode
          ? "bg-[#FAF8F5] text-[#2C2825]"
          : "bg-slate-50/70 dark:bg-background text-foreground"
      }`}
    >
      {/* Floating Reading Mode Pill (bottom-left on phones so it never overlaps FloatingAssistant) */}
      <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-3 sm:left-auto sm:bottom-6 sm:right-6 z-40 print:hidden">
        <Button
          onClick={togglePaperMode}
          variant="outline"
          size="sm"
          className="shadow-lg rounded-full bg-card/95 backdrop-blur-md border-border text-xs font-semibold px-4 py-2 flex items-center gap-2 hover:scale-105 transition-transform"
        >
          {paperMode ? (
            <>
              <Moon className="w-4 h-4 text-indigo-500" />
              <span>Mode Sombre / Normal</span>
            </>
          ) : (
            <>
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Mode Papier Académique</span>
            </>
          )}
        </Button>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-10 max-w-7xl">
        {/* Top Breadcrumb & Quick Lesson Link */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 hover:text-primary font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Toutes les séries</span>
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate max-w-[260px] md:max-w-md">
              {cleanTitle}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {series.lesson?.slug && (
              <Link href={`/lessons/${series.lesson.slug}`}>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 border-blue-500/40 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Voir le cours : {series.lesson.titleFr}</span>
                </Button>
              </Link>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimer</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Column */}
          <main className="lg:col-span-9 space-y-8">
            {/* Editorial Academic Header Banner (mirrors TextbookHeader polish) */}
            <header className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500" />
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="font-semibold text-xs bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20"
                    >
                      {cycleLabel}
                    </Badge>
                    {series.cycle !== "SUPERIEUR" ? (
                      <>
                        <Badge variant="outline" className="text-xs">
                          {formatLevel(series.level)}
                        </Badge>
                        {series.stream && series.stream !== "NONE" && (
                          <Badge variant="outline" className="text-xs">
                            {formatStream(series.stream)}
                          </Badge>
                        )}
                        <Badge variant="outline" className="text-xs">
                          Semestre {series.semester}
                        </Badge>
                      </>
                    ) : (
                      <>
                        {(series.educationalStream || series.lesson?.educationalStream) && (
                          <Badge variant="outline" className="text-xs">
                            {(series.educationalStream || series.lesson?.educationalStream)?.name}
                          </Badge>
                        )}
                        {series.lesson?.module && (
                          <Badge variant="outline" className="text-xs">
                            {series.lesson.module.name}
                          </Badge>
                        )}
                      </>
                    )}
                    <Badge className="text-xs bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                      <ListChecks className="w-3.5 h-3.5 mr-1" />
                      {series.exercises.length} exercices corrigés
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 print:hidden">
                    <SeriesHeaderVideoButton
                      seriesId={series.id}
                      seriesTitle={series.title}
                    />
                    {canDownloadPdf && (
                      <SeriesDownloadButton
                        seriesId={series.id}
                        seriesTitle={series.title}
                        level={series.level}
                        stream={series.stream}
                        semester={series.semester}
                      />
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest font-semibold text-blue-600 dark:text-blue-400 mb-1.5 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4" />
                      Série d'Exercices Corrigés — NAGCHI MATH ACADEMY
                    </p>
                    <h1 className="text-2xl md:text-4xl font-extrabold font-serif tracking-tight text-foreground">
                      {cleanTitle}
                    </h1>
                  </div>
                </div>

                {series.description &&
                  series.description !== "Série d'exercices complète" && (
                    <div className="mt-4 pt-4 border-t border-border/60 text-sm md:text-base text-muted-foreground font-serif">
                      <LessonContentRenderer content={series.description} />
                    </div>
                  )}

                {/* Controls Toolbar */}
                <div className="mt-6 pt-4 border-t border-border/70 space-y-3 print:hidden">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-muted-foreground">
                      Par{" "}
                      <span className="font-semibold text-foreground">
                        {process.env.NEXT_PUBLIC_PROFESSOR_NAME || "Prof:Mohamed Nagchi"}
                      </span>{" "}
                      • Difficulté progressive du cours vers la synthèse
                    </div>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={toggleAllSolutions}
                      className="gap-1.5 text-xs font-semibold"
                    >
                      {allExpanded ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          Masquer toutes les solutions
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          Afficher toutes les solutions
                        </>
                      )}
                    </Button>
                  </div>

                  {series.exercises.length >= 4 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {["ALL", "Application directe", "Consolidation", "Approfondissement", "Problème de synthèse"].map((tierName) => (
                        <button
                          key={tierName}
                          type="button"
                          onClick={() => setTierFilter(tierName)}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                            tierFilter === tierName
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-muted/50 text-muted-foreground border-border hover:bg-muted"
                          }`}
                        >
                          {tierName === "ALL" ? `Tous (${series.exercises.length})` : tierName}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </header>

            {/* Exercises List */}
            <div className="space-y-8">
              {series.exercises.map((exercise, index) => {
                const tier = getDifficultyTier(index, series.exercises.length);
                if (tierFilter !== "ALL" && tier.label !== tierFilter) return null;
                const isSolOpen = Boolean(openSolutions[exercise.id]);
                const isHintsOpen = Boolean(openHints[exercise.id]);
                const numLabel = String(index + 1).padStart(2, "0");

                return (
                  <article
                    key={exercise.id}
                    id={`ex-${index + 1}`}
                    className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-xs hover:shadow-md transition-shadow overflow-hidden break-inside-avoid"
                  >
                    {/* Exercise Header */}
                    <div className="px-6 py-4 bg-muted/40 border-b border-border flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-bold shadow-xs">
                          {numLabel}
                        </span>
                        <h2 className="text-lg md:text-xl font-bold font-serif tracking-tight">
                          Exercice {index + 1}
                        </h2>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${tier.color}`}
                        >
                          {tier.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 print:hidden">
                        <ExerciseVideoButton
                          exerciseId={exercise.id}
                          exerciseIndex={index + 1}
                        />
                      </div>
                    </div>

                    {/* Problem Statement */}
                    <div className="p-6 md:p-7 space-y-5">
                      <div className="font-serif text-base md:text-[17px] leading-relaxed text-foreground/95">
                        <ExerciseContentRenderer
                          content={exercise.problemTextFr}
                          contentEn={exercise.problemTextEn}
                        />
                      </div>

                      {/* Action Buttons Bar for Hints & Solution */}
                      <div className="flex flex-wrap items-center gap-2.5 pt-2 print:hidden">
                        {exercise.hints && exercise.hints.length > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              setOpenHints((prev) => ({
                                ...prev,
                                [exercise.id]: !prev[exercise.id],
                              }))
                            }
                            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                              isHintsOpen
                                ? "bg-amber-500/15 border-amber-500/40 text-amber-800 dark:text-amber-300"
                                : "bg-amber-500/5 border-amber-500/25 text-amber-700 dark:text-amber-300 hover:bg-amber-500/15"
                            }`}
                          >
                            <Lightbulb className="w-4 h-4" />
                            <span>Indices ({exercise.hints.length})</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${
                                isHintsOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            setOpenSolutions((prev) => ({
                              ...prev,
                              [exercise.id]: !prev[exercise.id],
                            }))
                          }
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                            isSolOpen
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>
                            {isSolOpen ? "Masquer le corrigé" : "Voir le corrigé détaillé"}
                          </span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${
                              isSolOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {/* Hints Panel */}
                      {exercise.hints && exercise.hints.length > 0 && isHintsOpen && (
                        <div className="rounded-xl border border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 p-4 md:p-5 space-y-3 animate-in fade-in duration-200">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                            <Lightbulb className="w-4 h-4" />
                            Indices méthodologiques
                          </h3>
                          <ol className="space-y-2.5 text-sm font-serif">
                            {exercise.hints.map((hint, hIdx) => (
                              <li key={hIdx} className="flex gap-3">
                                <span className="font-mono text-xs font-bold px-1.5 py-0.5 h-fit rounded bg-amber-500/20 text-amber-800 dark:text-amber-300">
                                  {hIdx + 1}
                                </span>
                                <div className="flex-1">
                                  <ExerciseContentRenderer content={hint} />
                                </div>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {/* Detailed Solution Panel (always visible in print) */}
                      <div
                        className={`${
                          isSolOpen ? "block" : "hidden print:block"
                        } rounded-xl border border-emerald-500/30 border-l-4 border-l-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 p-5 md:p-6 animate-in fade-in duration-200`}
                      >
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-3 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" />
                          Corrigé détaillé
                        </h3>
                        <div className="font-serif text-base leading-relaxed">
                          <ExerciseContentRenderer
                            content={exercise.solutionFr}
                            contentEn={exercise.solutionEn}
                          />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Navigation Banner */}
            <div className="rounded-2xl border border-border bg-card p-6 flex flex-wrap items-center justify-between gap-4 print:hidden shadow-xs">
              {series.lesson?.slug ? (
                <Link href={`/lessons/${series.lesson.slug}`}>
                  <Button variant="outline" className="gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    <span>Revoir le cours : {series.lesson.titleFr}</span>
                  </Button>
                </Link>
              ) : (
                <Link href={backHref}>
                  <Button variant="outline" className="gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    <span>Toutes les séries</span>
                  </Button>
                </Link>
              )}

              <Link href={examsHref}>
                <Button className="gap-2 bg-primary text-primary-foreground">
                  <FileCheck2 className="w-4 h-4" />
                  <span>Tester vos acquis : Contrôles & Examens</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </main>

          {/* Sticky Sidebar Sommaire (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 print:hidden">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground pb-2 border-b border-border">
                <ListChecks className="w-4 h-4 text-primary" />
                <span>Sommaire des exercices</span>
              </div>
              <nav className="space-y-1.5">
                {series.exercises.map((ex, idx) => {
                  const tier = getDifficultyTier(idx, series.exercises.length);
                  return (
                    <a
                      key={ex.id}
                      href={`#ex-${idx + 1}`}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-sm hover:bg-muted/70 transition-colors group"
                    >
                      <span className="font-semibold group-hover:text-primary">
                        Exercice {idx + 1}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {tier.label.split(" ")[0]}
                      </span>
                    </a>
                  );
                })}
              </nav>

              {series.lesson?.slug && (
                <div className="pt-3 border-t border-border">
                  <Link href={`/lessons/${series.lesson.slug}`} className="block">
                    <Button variant="secondary" size="sm" className="w-full gap-1.5 text-xs">
                      <BookOpen className="w-3.5 h-3.5" />
                      Ouvrir le cours lié
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
