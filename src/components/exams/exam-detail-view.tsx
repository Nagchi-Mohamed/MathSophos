"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  ListChecks,
  Moon,
  Printer,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExerciseContentRenderer } from "@/components/exercises/exercise-content-renderer";
import { ExamCard } from "@/components/ui/exam-card";
import { ExamPdfDownloadButton } from "@/components/exams/exam-pdf-download-button";
import { ExamHeaderVideoButton } from "@/components/exams/exam-header-video-button";
import { formatSolutionForPdf, splitInlineQuestions } from "@/lib/pdf/devoir-format";
import { formatLevel, formatStream } from "@/utils/formatters";

interface ExamExerciseItem {
  title: string;
  problem: string;
  solution?: string;
  points: number;
}

interface ExamDetailViewProps {
  exam: {
    id: string;
    title: string;
    subtitle: string | null;
    type: string;
    examType: string | null;
    controlNumber: number | null;
    cycle: string;
    level: string;
    stream: string;
    semester: number;
    content: any;
  };
  relatedExams: any[];
}

export function ExamDetailView({ exam, relatedExams }: ExamDetailViewProps) {
  const [paperMode, setPaperMode] = useState(false);
  const [openSolutions, setOpenSolutions] = useState<Record<number, boolean>>({});
  const [printWithSolutions, setPrintWithSolutions] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mathsophos-paper-mode");
    if (saved === "true") setPaperMode(true);
  }, []);

  const togglePaperMode = () => {
    const next = !paperMode;
    setPaperMode(next);
    localStorage.setItem("mathsophos-paper-mode", String(next));
  };

  const content = (exam.content || {}) as {
    duration?: string;
    instructions?: string;
    totalPoints?: number;
    exercises?: ExamExerciseItem[];
    metadata?: {
      streamName?: string;
      moduleName?: string;
      lessonName?: string;
      lessonTitlesCovered?: string[];
      lessonWeights?: Array<{ titleFr: string; percentage: number; points: number }>;
      cadreReferenceWeights?: string;
    };
  };

  const exercises = Array.isArray(content.exercises) ? content.exercises : [];
  const metadata = content.metadata || {};
  const lessonWeights = Array.isArray(metadata.lessonWeights) ? metadata.lessonWeights : [];

  const allExpanded =
    exercises.length > 0 && exercises.every((_, idx) => Boolean(openSolutions[idx]));

  const toggleAllSolutions = () => {
    const next = !allExpanded;
    const map: Record<number, boolean> = {};
    exercises.forEach((_, idx) => {
      map[idx] = next;
    });
    setOpenSolutions(map);
  };

  const getTypeInfo = () => {
    if (exam.type === "EXAM") {
      if (exam.examType === "NATIONAL") {
        return {
          label: "Examen National Blanc",
          bar: "from-blue-600 via-indigo-600 to-cyan-500",
          badge: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
        };
      }
      if (exam.examType === "REGIONAL") {
        return {
          label: "Examen Régional Normalisé",
          bar: "from-purple-600 via-fuchsia-600 to-indigo-500",
          badge: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30",
        };
      }
      if (exam.examType === "LOCAL") {
        return {
          label: "Examen Normalisé Local",
          bar: "from-emerald-600 via-teal-500 to-cyan-500",
          badge: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
        };
      }
      return {
        label: "Examen Officiel",
        bar: "from-blue-600 to-indigo-600",
        badge: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
      };
    }
    const modelNum =
      Number((metadata as any)?.modelNumber) ||
      Number(String(exam.title || "").match(/Mod[èe]le\s*(\d+)/i)?.[1]) ||
      null;
    const modelSuffix = modelNum ? ` · Modèle ${modelNum}` : "";
    if (exam.examType === "HOMEWORK") {
      return {
        label: `Devoir à la maison N°${exam.controlNumber || 1}${modelSuffix}`,
        bar: "from-cyan-500 via-teal-500 to-emerald-500",
        badge: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
      };
    }
    return {
      label: `Devoir surveillé N°${exam.controlNumber || 1}${modelSuffix}`,
      bar: "from-amber-500 via-orange-500 to-rose-500",
      badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    };
  };

  const typeInfo = getTypeInfo();
  const listHref =
    exam.cycle === "SUPERIEUR"
      ? "/exams-controls?cycle=SUPERIEUR"
      : `/exams-controls?cycle=${exam.cycle}&level=${exam.level}${
          exam.stream && exam.stream !== "NONE" ? `&stream=${exam.stream}` : ""
        }&semester=${exam.semester}`;

  const handlePrint = (includeSolutions: boolean) => {
    setPrintWithSolutions(includeSolutions);
    setTimeout(() => window.print(), 60);
  };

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
        {/* Breadcrumb & Quick Actions */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              href={listHref}
              className="inline-flex items-center gap-1.5 hover:text-primary font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Examens et Contrôles</span>
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate max-w-[260px] md:max-w-md">
              {exam.title}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePrint(false)}
              className="gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimer le sujet</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePrint(true)}
              className="gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Sujet + Corrigé</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Subject & Solutions Column */}
          <main className="lg:col-span-9 space-y-8">
            {/* Academic Exam Header Banner */}
            <header className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className={`h-1.5 w-full bg-gradient-to-r ${typeInfo.bar}`} />

              <div className="p-6 md:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className={`font-semibold text-xs ${typeInfo.badge}`}>
                      {typeInfo.label}
                    </Badge>
                    {exam.cycle !== "SUPERIEUR" ? (
                      <>
                        <Badge variant="outline" className="text-xs">
                          {formatLevel(exam.level)}
                        </Badge>
                        {exam.stream && exam.stream !== "NONE" && (
                          <Badge variant="outline" className="text-xs">
                            {formatStream(exam.stream)}
                          </Badge>
                        )}
                        <Badge variant="outline" className="text-xs">
                          Semestre {exam.semester}
                        </Badge>
                      </>
                    ) : (
                      <>
                        {metadata.streamName && (
                          <Badge variant="outline" className="text-xs">
                            {metadata.streamName}
                          </Badge>
                        )}
                        {(metadata.lessonName || metadata.moduleName) && (
                          <Badge variant="outline" className="text-xs">
                            {metadata.lessonName || metadata.moduleName}
                          </Badge>
                        )}
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2 print:hidden">
                    <ExamHeaderVideoButton examId={exam.id} examTitle={exam.title} />
                    <ExamPdfDownloadButton
                      examId={exam.id}
                      examTitle={exam.title}
                      type={exam.type}
                      examType={exam.examType}
                      controlNumber={exam.controlNumber}
                      level={exam.level}
                      stream={exam.stream}
                      semester={exam.semester}
                      duration={content.duration}
                      variant="outline"
                      size="sm"
                      className="gap-1.5"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                    <FileText className="w-4 h-4" />
                    Épreuve Officielle — NAGCHI MATH ACADEMY (Royaume du Maroc)
                  </p>
                  <h1 className="text-2xl md:text-4xl font-extrabold font-serif tracking-tight">
                    {metadata.streamName && metadata.lessonName
                      ? `Examen ${metadata.streamName} — ${metadata.lessonName}`
                      : exam.title}
                  </h1>
                  {exam.subtitle && (
                    <p className="text-sm text-muted-foreground mt-1">{exam.subtitle}</p>
                  )}
                </div>

                {/* Official Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="rounded-xl bg-muted/40 border border-border/60 p-3">
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-primary" /> Durée
                    </p>
                    <p className="font-bold text-sm mt-0.5">{content.duration || "2h"}</p>
                  </div>
                  <div className="rounded-xl bg-muted/40 border border-border/60 p-3">
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-amber-500" /> Barème total
                    </p>
                    <p className="font-bold text-sm mt-0.5">{content.totalPoints || 20} points</p>
                  </div>
                  <div className="rounded-xl bg-muted/40 border border-border/60 p-3">
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground flex items-center gap-1">
                      <ListChecks className="w-3.5 h-3.5 text-emerald-500" /> Structure
                    </p>
                    <p className="font-bold text-sm mt-0.5">
                      {exercises.length} exercice{exercises.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="rounded-xl bg-muted/40 border border-border/60 p-3">
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-indigo-500" /> Référentiel
                    </p>
                    <p className="font-bold text-sm mt-0.5 truncate">MENPS Maroc</p>
                  </div>
                </div>

                {/* OP Lesson Percentage Weights */}
                {lessonWeights.length > 0 && (
                  <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                      <BarChart3 className="w-4 h-4" />
                      <span>Programme couvert & Pondération officielle (Orientations Pédagogiques)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {lessonWeights.map((lw, i) => (
                        <div
                          key={i}
                          className="rounded-lg bg-card border border-border/70 p-2.5 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold truncate">{lw.titleFr}</span>
                            <span className="font-mono font-bold text-primary shrink-0">
                              {lw.percentage}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${Math.min(100, Math.max(8, lw.percentage))}%` }}
                            />
                          </div>
                          <p className="text-[11px] text-muted-foreground">
                            Poids indicatif : ~{lw.points} points
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Toolbar */}
                <div className="pt-3 border-t border-border/70 flex flex-wrap items-center justify-between gap-3 print:hidden">
                  <div className="text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      {process.env.NEXT_PUBLIC_PROFESSOR_NAME || "Prof:Mohamed Nagchi"}
                    </span>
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
                        Masquer tous les corrigés
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Afficher tous les corrigés
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </header>

            {/* Instructions Box */}
            {content.instructions && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-5 py-4 text-xs md:text-sm text-muted-foreground font-serif whitespace-pre-line">
                <span className="font-sans font-bold uppercase tracking-wider text-[11px] text-amber-700 dark:text-amber-300 block mb-1">
                  Consignes générales aux candidats
                </span>
                {content.instructions}
              </div>
            )}

            {/* Exercises in Exam */}
            <div className="space-y-8">
              {exercises.map((exercise, index) => {
                const isSolOpen = Boolean(openSolutions[index]);
                const numLabel = String(index + 1).padStart(2, "0");

                return (
                  <article
                    key={index}
                    id={`exam-ex-${index + 1}`}
                    className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-xs overflow-hidden break-inside-avoid"
                  >
                    <div className="px-6 py-4 bg-muted/40 border-b border-border flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-bold shadow-xs">
                          {numLabel}
                        </span>
                        <h2 className="text-lg md:text-xl font-bold font-serif">
                          {exercise.title || `Exercice ${index + 1}`}
                        </h2>
                      </div>

                      <Badge className="font-mono text-xs bg-blue-600/15 text-blue-700 dark:text-blue-300 border border-blue-500/30 px-3 py-1 whitespace-nowrap shrink-0">
                        {exercise.points} points
                      </Badge>
                    </div>

                    <div className="p-6 md:p-7 space-y-5">
                      <div className="font-serif text-base md:text-[17px] leading-relaxed text-foreground/95">
                        <ExerciseContentRenderer content={splitInlineQuestions(exercise.problem || "")} />
                      </div>

                      {exercise.solution && (
                        <>
                          <div className="pt-2 print:hidden">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenSolutions((prev) => ({
                                  ...prev,
                                  [index]: !prev[index],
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
                                {isSolOpen ? "Masquer le corrigé officiel" : "Voir le corrigé barémé"}
                              </span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform ${
                                  isSolOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          </div>

                          <div
                            className={`${
                              isSolOpen
                                ? "block"
                                : printWithSolutions
                                  ? "hidden print:block"
                                  : "hidden"
                            } rounded-xl border border-emerald-500/30 border-l-4 border-l-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 p-5 md:p-6`}
                          >
                            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-3 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4" />
                              Corrigé officiel détaillé ({exercise.points} pts)
                            </h3>
                            <div className="font-serif text-base leading-relaxed">
                              <ExerciseContentRenderer content={formatSolutionForPdf(exercise.solution || "")} />
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Related Exams */}
            {relatedExams && relatedExams.length > 0 && (
              <section className="pt-6 border-t border-border print:hidden">
                <h2 className="text-xl md:text-2xl font-bold font-serif mb-5">
                  Autres contrôles & examens du niveau
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedExams.map((relatedExam: any) => (
                    <ExamCard key={relatedExam.id} exam={relatedExam} />
                  ))}
                </div>
              </section>
            )}
          </main>

          {/* Desktop Sticky Sommaire */}
          <aside className="hidden lg:block lg:col-span-3 print:hidden">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground pb-2 border-b border-border">
                <BookOpen className="w-4 h-4 text-primary" />
                <span>Sommaire de l'épreuve</span>
              </div>
              <nav className="space-y-1.5">
                {exercises.map((ex, idx) => (
                  <a
                    key={idx}
                    href={`#exam-ex-${idx + 1}`}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-sm hover:bg-muted/70 transition-colors group"
                  >
                    <span className="font-semibold truncate pr-2 group-hover:text-primary">
                      Exercice {idx + 1}
                    </span>
                    <span className="font-mono text-xs font-bold text-muted-foreground shrink-0">
                      {ex.points} pts
                    </span>
                  </a>
                ))}
              </nav>
              <div className="pt-3 border-t border-border flex items-center justify-between text-xs font-bold">
                <span>Total Barème</span>
                <span className="text-primary font-mono">{content.totalPoints || 20} / 20</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
