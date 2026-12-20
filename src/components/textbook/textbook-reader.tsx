"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { TextbookLesson, ContentBlock } from '@/types/textbook';
import { TextbookHeader } from './textbook-header';
import { TextbookTOC } from './textbook-toc';
import { DefinitionBlock } from './blocks/definition-block';
import { TheoremBlock } from './blocks/theorem-block';
import { ProofBlock } from './blocks/proof-block';
import { ExampleBlock } from './blocks/example-block';
import { RemarkBlock } from './blocks/remark-block';
import { MethodBlock } from './blocks/method-block';
import { ExerciseBlock } from './blocks/exercise-block';
import { CommonErrorBlock } from './blocks/common-error-block';
import { SummaryBlock } from './blocks/summary-block';
import { SelfAssessmentBlock } from './blocks/self-assessment-block';
import MarkdownRenderer from '@/components/markdown-renderer';
import { ReadingProgressBar } from '@/components/lessons/reading-progress-bar';
import { Sun, Moon, CheckCircle, HelpCircle, ArrowLeft, ArrowRight, ImagePlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { toast } from 'sonner';
import { LessonAnnotation, AnnotationImage } from './lesson-annotation-image';

const MemoizedMarkdownRenderer = React.memo(MarkdownRenderer);

// ─── HELPER: SPLIT TEXT INTO RESPONSIVE LINES / SEGMENTS ─────────────────────
// Never splits inside $$...$$, \begin{...}...\end{...}, <details>...</details>, or Markdown tables.
export function splitTextIntoSegments(rawText: string): string[] {
  if (!rawText) return [];
  const lines = rawText.split('\n');
  const paragraphs: string[] = [];
  let buffer: string[] = [];
  let inDisplayMath = false;
  let inCodeFence = false;
  let envDepth = 0;
  let detailsDepth = 0;

  const flush = () => {
    const joined = buffer.join('\n').trim();
    if (joined) paragraphs.push(joined);
    buffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      inCodeFence = !inCodeFence;
    }

    if (!inCodeFence) {
      // Track display math $$ toggles on the line (even count cancels out)
      const ddCount = (trimmed.match(/(?<!\\)\$\$/g) || []).length;
      if (ddCount % 2 === 1) {
        inDisplayMath = !inDisplayMath;
      }

      // Track LaTeX environments like \begin{array}...\end{array}
      const begins = (trimmed.match(/\\begin\{[a-zA-Z*]+\}/g) || []).length;
      const ends = (trimmed.match(/\\end\{[a-zA-Z*]+\}/g) || []).length;
      envDepth = Math.max(0, envDepth + begins - ends);

      // Keep <details>...</details> blocks atomic so remarkCollapsibleDetails sees the whole block
      const detailsOpens = (trimmed.match(/<details(?:\s[^>]*)?>/gi) || []).length;
      const detailsCloses = (trimmed.match(/<\/details>/gi) || []).length;
      detailsDepth = Math.max(0, detailsDepth + detailsOpens - detailsCloses);
    }

    if (!trimmed && !inDisplayMath && !inCodeFence && envDepth === 0 && detailsDepth === 0) {
      flush();
    } else {
      buffer.push(line);
    }
  }
  flush();

  return paragraphs.length > 0 ? paragraphs : [rawText];
}

interface TextbookReaderProps {
  lesson: TextbookLesson;
  isAdmin?: boolean;
  linkedSeries?: { id: string; title: string; slug?: string | null }[];
}

export function TextbookReader({ lesson, isAdmin = false, linkedSeries = [] }: TextbookReaderProps) {
  const [paperMode, setPaperMode] = useState<boolean>(false);
  const [annotations, setAnnotations] = useState<LessonAnnotation[]>([]);

  // Currently active cursor / selection spot
  const [activeCursor, setActiveCursor] = useState<{ blockId: string; position: string } | null>(null);

  // Active hover and drag-over slots
  const [dragOverSlot, setDragOverSlot] = useState<string | null>(null);
  const hoveredTargetRef = useRef<{ blockId: string; position: string } | null>(null);

  // Hidden file input for double-click to upload
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileInputTargetRef = useRef<{ blockId: string; position: string } | null>(null);

  // Flat list of all block IDs in order
  const orderedBlockIds = useMemo(() => {
    const list: string[] = [];
    lesson.sections.forEach(sec => {
      list.push(`intro-${sec.id}`);
      sec.blocks.forEach(b => list.push(b.id));
    });
    return list;
  }, [lesson.sections]);

  // Load existing annotations
  useEffect(() => {
    fetch(`/api/lesson-annotations?lessonId=${lesson.id}`)
      .then(r => r.json())
      .then((data: LessonAnnotation[]) => {
        if (Array.isArray(data)) setAnnotations(data);
      })
      .catch(() => {});
  }, [lesson.id]);

  useEffect(() => {
    const savedMode = localStorage.getItem('mathsophos_paper_mode');
    if (savedMode === 'true') setPaperMode(true);
  }, []);

  // ── Upload & Create Annotation ──────────────────────────────────────────────
  const createAnnotation = useCallback(async (
    file: File,
    blockId: string,
    position: string
  ) => {
    if (!file.type.startsWith('image/')) return;
    if (file.size > 8 * 1024 * 1024) {
      toast.error("Image trop volumineuse (max 8 Mo)");
      return;
    }

    const toastId = toast.loading("Ajout de l'image...");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("entityType", "lesson");
      fd.append("entityId", lesson.id);

      const upRes = await fetch("/api/admin/images/upload", { method: "POST", body: fd });
      let imageUrl = "";
      let imageId: string | undefined;
      if (upRes.ok) {
        const upData = await upRes.json();
        if (upData.image?.id) {
          imageUrl = `/api/images/${upData.image.id}`;
          imageId = upData.image.id;
        }
      }
      if (!imageUrl) {
        // base64 fallback
        imageUrl = await new Promise<string>(res => {
          const reader = new FileReader();
          reader.onload = () => res(reader.result as string);
          reader.readAsDataURL(file);
        });
      }

      // Default float: if inserted between lines, center it; otherwise float left
      const isBetweenLines = position.startsWith('line-') && position !== 'line-0';
      const defaultFloat = isBetweenLines ? 'center' : position.startsWith('inside') ? 'right' : 'left';

      const annRes = await fetch("/api/lesson-annotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId: lesson.id,
          blockId,
          imageUrl,
          imageId,
          position,
          float: defaultFloat,
          widthPct: isBetweenLines ? 60 : 45
        }),
      });

      if (annRes.ok) {
        const ann = await annRes.json();
        setAnnotations(prev => [...prev, ann]);
        toast.success("Image insérée avec succès !", { id: toastId });
      } else {
        toast.error("Erreur lors de l'enregistrement", { id: toastId });
      }
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de l'envoi", { id: toastId });
    }
  }, [lesson.id]);

  // ── Global Ctrl+V (Paste) — Direct to Cursor (NO MODAL) ─────────────────────
  useEffect(() => {
    if (!isAdmin) return;

    const handlePaste = (e: ClipboardEvent) => {
      if (!e.clipboardData?.files?.length) return;
      const file = e.clipboardData.files[0];
      if (!file.type.startsWith('image/')) return;
      e.preventDefault();

      const target = activeCursor || hoveredTargetRef.current;
      if (target) {
        createAnnotation(file, target.blockId, target.position);
      } else {
        const allBlocks = document.querySelectorAll('[data-block-id]');
        const scrollMid = window.scrollY + window.innerHeight / 3;
        let closest: Element | null = null;
        let closestDist = Infinity;
        allBlocks.forEach(el => {
          const rect = el.getBoundingClientRect();
          const elMid = rect.top + window.scrollY + rect.height / 2;
          const dist = Math.abs(elMid - scrollMid);
          if (dist < closestDist) {
            closestDist = dist;
            closest = el;
          }
        });
        const fallbackId = closest ? (closest as HTMLElement).dataset.blockId! : orderedBlockIds[0];
        if (fallbackId) {
          createAnnotation(file, fallbackId, 'line-0');
        } else {
          toast.info("Cliquez sur le texte ou entre deux lignes où vous souhaitez coller l'image.");
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isAdmin, activeCursor, createAnnotation, orderedBlockIds]);

  // ── Annotation Update & Delete ──────────────────────────────────────────────
  const handleUpdate = useCallback(async (id: string, patch: Partial<LessonAnnotation>) => {
    setAnnotations(prev => prev.map(a => a.id === id ? { ...a, ...patch } : a));
    try {
      await fetch("/api/lesson-annotations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
    } catch { /* silent */ }
  }, []);

  const handleDelete = useCallback(async (id: string) => {
    setAnnotations(prev => prev.filter(a => a.id !== id));
    try {
      await fetch(`/api/lesson-annotations?id=${id}`, { method: "DELETE" });
      toast.success("Image supprimée");
    } catch { /* silent */ }
  }, []);

  // ── Move Up / Move Down ─────────────────────────────────────────────────────
  const handleMoveUp = useCallback((annotationId: string) => {
    const ann = annotations.find(a => a.id === annotationId);
    if (!ann) return;

    if (ann.position === 'after') {
      handleUpdate(annotationId, { position: 'line-1' });
      return;
    }
    if (ann.position.startsWith('line-')) {
      const lineNum = parseInt(ann.position.replace('line-', '')) || 0;
      if (lineNum > 0) {
        handleUpdate(annotationId, { position: `line-${lineNum - 1}` });
        return;
      }
      handleUpdate(annotationId, { position: 'before' });
      return;
    }
    if (ann.position.startsWith('inside')) {
      handleUpdate(annotationId, { position: 'before' });
      return;
    }

    // Move to previous block
    const currentIndex = orderedBlockIds.indexOf(ann.blockId);
    if (currentIndex > 0) {
      const prevBlockId = orderedBlockIds[currentIndex - 1];
      handleUpdate(annotationId, { blockId: prevBlockId, position: 'inside' });
      toast.info("Image déplacée vers le bloc précédent");
    }
  }, [annotations, orderedBlockIds, handleUpdate]);

  const handleMoveDown = useCallback((annotationId: string) => {
    const ann = annotations.find(a => a.id === annotationId);
    if (!ann) return;

    if (ann.position === 'before') {
      handleUpdate(annotationId, { position: 'line-0' });
      return;
    }
    if (ann.position.startsWith('line-')) {
      const lineNum = parseInt(ann.position.replace('line-', '')) || 0;
      handleUpdate(annotationId, { position: `line-${lineNum + 1}` });
      return;
    }
    if (ann.position.startsWith('inside')) {
      handleUpdate(annotationId, { position: 'after' });
      return;
    }

    // Move to next block
    const currentIndex = orderedBlockIds.indexOf(ann.blockId);
    if (currentIndex >= 0 && currentIndex < orderedBlockIds.length - 1) {
      const nextBlockId = orderedBlockIds[currentIndex + 1];
      handleUpdate(annotationId, { blockId: nextBlockId, position: 'line-0' });
      toast.info("Image déplacée vers le bloc suivant");
    }
  }, [annotations, orderedBlockIds, handleUpdate]);

  // ── Toggle Inside / Outside ────────────────────────────────────────────────
  const handleToggleInside = useCallback((annotationId: string) => {
    const ann = annotations.find(a => a.id === annotationId);
    if (!ann) return;

    const isInside = ann.position.startsWith('inside') || ann.position.startsWith('line-');
    const newPos = isInside ? 'before' : 'line-0';
    handleUpdate(annotationId, { position: newPos });
    toast.info(newPos.startsWith('line') ? "Image intégrée dans le texte !" : "Image placée au-dessus du texte !");
  }, [annotations, handleUpdate]);

  // ── Move Annotation to another Block or Line (Drag & Drop) ─────────────────
  const handleDropMoveAnnotation = useCallback((annotationId: string, newBlockId: string, newPos: string) => {
    handleUpdate(annotationId, { blockId: newBlockId, position: newPos });
    toast.success("Image repositionnée !");
  }, [handleUpdate]);

  // ── Paper mode toggle ─────────────────────────────────────────────────────
  const togglePaperMode = () => {
    const newMode = !paperMode;
    setPaperMode(newMode);
    localStorage.setItem('mathsophos_paper_mode', String(newMode));
  };

  // ── File input change handler (from double click) ───────────────────────────
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && fileInputTargetRef.current) {
      createAnnotation(file, fileInputTargetRef.current.blockId, fileInputTargetRef.current.position);
    }
    e.target.value = '';
  };

  // ── Render an individual AnnotationImage ───────────────────────────────────
  const renderAnnotationItem = useCallback((ann: LessonAnnotation) => (
    <AnnotationImage
      key={ann.id}
      annotation={ann}
      isAdmin={isAdmin}
      onUpdate={handleUpdate}
      onDelete={handleDelete}
      onMoveUp={handleMoveUp}
      onMoveDown={handleMoveDown}
      onToggleInside={handleToggleInside}
    />
  ), [isAdmin, handleUpdate, handleDelete, handleMoveUp, handleMoveDown, handleToggleInside]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${paperMode ? 'paper-mode bg-[#FAF8F5] text-[#2C2825]' : 'bg-background text-foreground'}`}>
      <ReadingProgressBar />

      {/* Hidden file input for double-click uploads */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileInputChange}
      />

      {/* Floating Action Controls (bottom-left on phones so it never overlaps FloatingAssistant) */}
      <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-3 sm:left-6 z-40 print:hidden flex flex-col items-start gap-2">
        <Button
          onClick={togglePaperMode}
          variant="outline"
          size="sm"
          className="shadow-xl rounded-full bg-card/95 backdrop-blur-md border-border text-xs font-semibold px-3 sm:px-4 py-2 flex items-center gap-1.5 sm:gap-2 hover:scale-105 transition-transform max-w-[60vw]"
        >
          {paperMode ? (
            <><Moon className="w-4 h-4 text-indigo-500 shrink-0" /><span className="truncate"><span className="sm:hidden">Normal</span><span className="hidden sm:inline">Mode Sombre / Normal</span></span></>
          ) : (
            <><Sun className="w-4 h-4 text-amber-500 shrink-0" /><span className="truncate"><span className="sm:hidden">Mode Papier</span><span className="hidden sm:inline">Mode Papier Académique</span></span></>
          )}
        </Button>

        {isAdmin && (
          <div
            title="Cliquez entre deux lignes ou dans une boîte pour insérer une image. Ctrl+V pour coller."
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-lg flex items-center gap-2 cursor-pointer transition-all"
            onClick={() => {
              toast.info("1. Cliquez entre deux lignes de texte ou dans une boîte pour placer le curseur.\n2. Faites Ctrl+V ou glissez une image.\n3. Redimensionnez librement avec les poignées aux bords (la taille reste fixée).\n4. Déplacez l'image d'un paragraphe à un autre en la glissant avec la souris.");
            }}
          >
            <ImagePlus className="w-4 h-4" />
            <span>Mode Images Word Actif (Entre les lignes & Dans les boîtes)</span>
          </div>
        )}
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground print:hidden">
          <div className="flex items-center gap-2">
            <Link
              href={
                lesson.level === 'UNIVERSITY'
                  ? `/lessons?cycle=SUPERIEUR`
                  : `/lessons?cycle=${lesson.level.startsWith('COLLEGE') ? 'COLLEGE' : 'LYCEE'}&level=${lesson.level}${lesson.stream && lesson.stream !== 'NONE' ? `&stream=${lesson.stream}` : ''}&semester=${lesson.semester}`
              }
              className="inline-flex items-center gap-1.5 hover:text-primary font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Toutes les leçons du programme</span>
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate max-w-[240px] md:max-w-md">{lesson.title}</span>
          </div>
          {linkedSeries.length > 0 && (
            <Link
              href={`/exercises/${linkedSeries[0].id}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              <span>Série d'exercices du cours</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <main className="lg:col-span-9 max-w-4xl mx-auto w-full">
            <TextbookHeader lesson={lesson} />

            {/* Objectives & Prerequisites Banner */}
            {((lesson.metadata.objectives?.length ?? 0) > 0 || (lesson.metadata.prerequisites?.length ?? 0) > 0) && (
              <div className="my-8 rounded-2xl border border-blue-200 dark:border-blue-900/40 bg-blue-50/50 dark:bg-blue-950/20 p-6 shadow-xs break-inside-avoid">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {lesson.metadata.objectives && lesson.metadata.objectives.length > 0 && (
                    <div>
                      <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-blue-800 dark:text-blue-300 mb-3 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        Objectifs d'apprentissage
                      </h3>
                      <ul className="space-y-1.5 text-sm text-foreground/90 font-serif list-disc pl-5">
                        {lesson.metadata.objectives.map((obj, i) => (
                          <li key={i}>
                            <MarkdownRenderer content={obj} className="inline [&>p]:inline" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {lesson.metadata.prerequisites && lesson.metadata.prerequisites.length > 0 && (
                    <div>
                      <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-3 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        Prérequis recommandés
                      </h3>
                      <ul className="space-y-1.5 text-sm text-foreground/90 font-serif list-disc pl-5">
                        {lesson.metadata.prerequisites.map((p, i) => (
                          <li key={i}>
                            <MarkdownRenderer content={p} className="inline [&>p]:inline" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Content Sections */}
            <div className="space-y-12 mt-8">
              {lesson.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <div className="border-b-2 border-primary/30 pb-3 mb-6 flex items-center gap-3">
                    <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-primary-foreground font-bold font-sans text-base shadow-sm">
                      {section.number}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-extrabold font-serif text-foreground tracking-tight">
                      {section.title}
                    </h2>
                  </div>

                  {/* Section introduction with segmented text support */}
                  {section.introduction && (
                    <div className="mb-6 italic text-muted-foreground font-serif text-base md:text-lg pl-4 border-l-2 border-primary/40 relative">
                      <LessonSegmentedText
                        text={section.introduction}
                        blockId={`intro-${section.id}`}
                        annotations={annotations}
                        isAdmin={isAdmin}
                        activeCursor={activeCursor}
                        setActiveCursor={setActiveCursor}
                        dragOverSlot={dragOverSlot}
                        setDragOverSlot={setDragOverSlot}
                        fileInputTargetRef={fileInputTargetRef}
                        fileInputRef={fileInputRef}
                        renderAnnotationItem={renderAnnotationItem}
                        handleDropMoveAnnotation={handleDropMoveAnnotation}
                        createAnnotation={createAnnotation}
                      />
                    </div>
                  )}

                  <div className="space-y-4">
                    {section.blocks.map((block) => (
                      <LessonBlockZone
                        key={block.id}
                        block={block}
                        annotations={annotations}
                        isAdmin={isAdmin}
                        activeCursor={activeCursor}
                        setActiveCursor={setActiveCursor}
                        dragOverSlot={dragOverSlot}
                        setDragOverSlot={setDragOverSlot}
                        hoveredTargetRef={hoveredTargetRef}
                        fileInputTargetRef={fileInputTargetRef}
                        fileInputRef={fileInputRef}
                        renderAnnotationItem={renderAnnotationItem}
                        handleDropMoveAnnotation={handleDropMoveAnnotation}
                        createAnnotation={createAnnotation}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Standalone Exercises */}
            {lesson.exercises && lesson.exercises.length > 0 && (
              <section id="section-exercises" className="scroll-mt-28 mt-14 pt-8 border-t-2 border-amber-300 dark:border-amber-900/60">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">✏️</span>
                  <h2 className="text-2xl md:text-3xl font-extrabold font-serif text-foreground">
                    Exercices d'application du chapitre
                  </h2>
                </div>
                <div className="space-y-6">
                  {lesson.exercises.map((exBlock) => <ExerciseBlock key={exBlock.id} block={exBlock} />)}
                </div>
              </section>
            )}

            {lesson.summary && (
              <section id="section-summary" className="scroll-mt-28 mt-12">
                <SummaryBlock block={lesson.summary} />
              </section>
            )}

            {lesson.selfAssessment && (
              <section className="mt-8">
                <SelfAssessmentBlock block={lesson.selfAssessment} />
              </section>
            )}

            {/* Course End Navigation & Linked Exercise Series Card */}
            <div className="mt-14 pt-8 border-t border-border space-y-4 print:hidden">
              {linkedSeries.length > 0 && (
                <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-emerald-500/10 p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                      Passage à la pratique — Série associée à ce cours
                    </p>
                    <h3 className="text-base md:text-lg font-bold font-serif text-foreground">
                      {linkedSeries[0].title.replace(/^Série d'Exercices Corrigés\s*:\s*/i, "")}
                    </h3>
                  </div>
                  <Link href={`/exercises/${linkedSeries[0].id}`} className="shrink-0">
                    <Button className="flex items-center gap-2 bg-primary text-primary-foreground shadow-sm">
                      <span>Accéder à la série d'exercices</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link href="/lessons">
                  <Button variant="outline" className="flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /><span>Tous les cours</span>
                  </Button>
                </Link>
                <div className="flex flex-wrap gap-3">
                  <Link href={
                    lesson.level === 'UNIVERSITY'
                      ? `/exams-controls?cycle=SUPERIEUR`
                      : `/exams-controls?cycle=${lesson.level.startsWith('COLLEGE') ? 'COLLEGE' : 'LYCEE'}&level=${lesson.level}${lesson.stream && lesson.stream !== 'NONE' ? `&stream=${lesson.stream}` : ''}&semester=${lesson.semester}`
                  }>
                    <Button variant="outline" className="flex items-center gap-2">
                      <span>Contrôles & Examens</span>
                    </Button>
                  </Link>
                  {linkedSeries.length === 0 && (
                    <Link href={
                      lesson.level === 'UNIVERSITY'
                        ? `/exercises?cycle=SUPERIEUR`
                        : `/exercises?cycle=${lesson.level.startsWith('COLLEGE') ? 'COLLEGE' : 'LYCEE'}&level=${lesson.level}${lesson.stream && lesson.stream !== 'NONE' ? `&stream=${lesson.stream}` : ''}&semester=${lesson.semester}`
                    }>
                      <Button className="flex items-center gap-2 bg-primary text-primary-foreground">
                        <span>Voir les séries d&apos;exercices corrigés</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </main>

          <aside className="lg:col-span-3">
            <TextbookTOC
              sections={lesson.sections}
              hasSummary={!!lesson.summary}
              hasExercises={!!(lesson.exercises && lesson.exercises.length > 0)}
              linkedSeriesId={linkedSeries[0]?.id}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}

const isInteractiveLessonTarget = (target: EventTarget | null) =>
  target instanceof Element &&
  Boolean(target.closest('button, a, summary, details, input, textarea, select, [role="button"]'));

const StableSegmentMarkdown = React.memo(function StableSegmentMarkdown({ content }: { content: string }) {
  return <MarkdownRenderer content={content} />;
});

interface LessonSegmentedTextProps {
  text: string;
  blockId: string;
  annotations: any[];
  isAdmin: boolean;
  activeCursor: { blockId: string; position: string } | null;
  setActiveCursor: React.Dispatch<React.SetStateAction<{ blockId: string; position: string } | null>>;
  dragOverSlot: string | null;
  setDragOverSlot: React.Dispatch<React.SetStateAction<string | null>>;
  fileInputTargetRef: React.MutableRefObject<{ blockId: string; position: string } | null>;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  renderAnnotationItem: (ann: any) => React.ReactNode;
  handleDropMoveAnnotation: (annotationId: string, newBlockId: string, newPos: string) => void;
  createAnnotation: (file: File, blockId: string, position: string) => void;
}

const LessonSegmentedText = React.memo(function LessonSegmentedText({
  text,
  blockId,
  annotations,
  isAdmin,
  activeCursor,
  setActiveCursor,
  dragOverSlot,
  setDragOverSlot,
  fileInputTargetRef,
  fileInputRef,
  renderAnnotationItem,
  handleDropMoveAnnotation,
  createAnnotation,
}: LessonSegmentedTextProps) {
  const segments = useMemo(() => splitTextIntoSegments(text), [text]);

  const handleSlotDrop = (e: React.DragEvent, slotPosition: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverSlot(null);

    const existingAnnotationId = e.dataTransfer.getData("text/annotation-id");
    if (existingAnnotationId) {
      handleDropMoveAnnotation(existingAnnotationId, blockId, slotPosition);
      return;
    }

    const file = e.dataTransfer.files?.[0];
    if (file) {
      createAnnotation(file, blockId, slotPosition);
    }
  };

  return (
    <div className="relative clearfix">
      {segments.map((segment, idx) => {
        const slotPos = `line-${idx}`;
        const slotAnnotations = annotations.filter(
          (a) => a.blockId === blockId && (a.position === slotPos || (idx === 0 && a.position === 'inside'))
        );
        const isCursorHere =
          activeCursor?.blockId === blockId &&
          (activeCursor.position === slotPos || (idx === 0 && activeCursor.position === 'inside'));
        const isDragOver = dragOverSlot === `${blockId}:${slotPos}`;

        return (
          <React.Fragment key={idx}>
            {idx > 0 && isAdmin && (
              <div
                onClick={(e) => {
                  if (isInteractiveLessonTarget(e.target)) return;
                  e.stopPropagation();
                  setActiveCursor({ blockId, position: slotPos });
                }}
                onDoubleClick={(e) => {
                  if (isInteractiveLessonTarget(e.target)) return;
                  e.stopPropagation();
                  fileInputTargetRef.current = { blockId, position: slotPos };
                  fileInputRef.current?.click();
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverSlot(`${blockId}:${slotPos}`);
                }}
                onDragLeave={() => setDragOverSlot(null)}
                onDrop={(e) => handleSlotDrop(e, slotPos)}
                className="group my-2.5 py-1.5 cursor-pointer transition-all flex items-center justify-center rounded-md"
                style={{
                  minHeight: isDragOver ? 28 : 10,
                  border: isDragOver ? '2px dashed #16a34a' : isCursorHere ? '2px solid #16a34a' : '1px dashed transparent',
                  background: isDragOver ? '#f0fdf4' : isCursorHere ? '#f0fdf4' : 'transparent',
                }}
                title="Cliquer pour placer le curseur entre ces deux lignes | Ctrl+V pour coller | Glisser une image ici"
              >
                {(isDragOver || isCursorHere) ? (
                  <span className="text-xs text-green-700 dark:text-green-300 font-semibold px-2.5 py-0.5 bg-green-100 dark:bg-green-950/60 rounded border border-green-300 dark:border-green-800">
                    📍 {isDragOver ? "Déposer l'image entre ces deux lignes" : "Curseur entre ces deux lignes (Ctrl+V pour insérer)"}
                  </span>
                ) : (
                  <div className="h-0.5 w-full bg-slate-300 dark:bg-slate-700 opacity-0 group-hover:opacity-80 transition-opacity" />
                )}
              </div>
            )}

            {slotAnnotations.map(renderAnnotationItem)}

            <div
              onClick={(e) => {
                if (!isAdmin || isInteractiveLessonTarget(e.target)) return;
                e.stopPropagation();
                setActiveCursor({ blockId, position: slotPos });
              }}
              onDoubleClick={(e) => {
                if (!isAdmin || isInteractiveLessonTarget(e.target)) return;
                e.stopPropagation();
                fileInputTargetRef.current = { blockId, position: slotPos };
                fileInputRef.current?.click();
              }}
              className="relative my-2 leading-relaxed text-foreground/90 font-serif"
            >
              <StableSegmentMarkdown content={segment} />
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
});

interface LessonBlockZoneProps extends Omit<LessonSegmentedTextProps, 'text' | 'blockId'> {
  block: ContentBlock;
  hoveredTargetRef: React.MutableRefObject<{ blockId: string; position: string } | null>;
}

const LessonBlockZone = React.memo(function LessonBlockZone({
  block,
  annotations,
  isAdmin,
  activeCursor,
  setActiveCursor,
  dragOverSlot,
  setDragOverSlot,
  hoveredTargetRef,
  fileInputTargetRef,
  fileInputRef,
  renderAnnotationItem,
  handleDropMoveAnnotation,
  createAnnotation,
}: LessonBlockZoneProps) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const [dragOverZone, setDragOverZone] = useState<'before' | 'after' | 'inside' | null>(null);

  const getZone = (e: React.MouseEvent | React.DragEvent): 'before' | 'after' | 'inside' => {
    const el = zoneRef.current;
    if (!el) return 'inside';
    const rect = el.getBoundingClientRect();
    const relativeY = e.clientY - rect.top;
    const height = rect.height;

    if (relativeY < Math.min(32, height * 0.16)) return 'before';
    if (relativeY > Math.max(height - 32, height * 0.84)) return 'after';
    return 'inside';
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!isAdmin || isInteractiveLessonTarget(e.target)) return;
    e.stopPropagation();
    const zone = getZone(e);
    setActiveCursor({ blockId: block.id, position: zone === 'inside' ? 'line-0' : zone });
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (!isAdmin || isInteractiveLessonTarget(e.target)) return;
    e.stopPropagation();
    const zone = getZone(e);
    fileInputTargetRef.current = { blockId: block.id, position: zone === 'inside' ? 'line-0' : zone };
    fileInputRef.current?.click();
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isAdmin) return;
    const zone = getZone(e);
    hoveredTargetRef.current = { blockId: block.id, position: zone === 'inside' ? 'line-0' : zone };
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    setDragOverZone(getZone(e));
  };

  const onDragLeave = () => {
    setDragOverZone(null);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    const zone = getZone(e);
    setDragOverZone(null);
    const pos = zone === 'inside' ? 'line-0' : zone;

    const existingAnnotationId = e.dataTransfer.getData("text/annotation-id");
    if (existingAnnotationId) {
      handleDropMoveAnnotation(existingAnnotationId, block.id, pos);
      return;
    }

    const file = e.dataTransfer.files?.[0];
    if (file) {
      createAnnotation(file, block.id, pos);
    }
  };

  const isCursorHere = activeCursor?.blockId === block.id;
  const beforeAnnotations = annotations.filter((a) => a.blockId === block.id && a.position === 'before');
  const afterAnnotations = annotations.filter((a) => a.blockId === block.id && a.position === 'after');

  const segmentedProps = {
    annotations,
    isAdmin,
    activeCursor,
    setActiveCursor,
    dragOverSlot,
    setDragOverSlot,
    fileInputTargetRef,
    fileInputRef,
    renderAnnotationItem,
    handleDropMoveAnnotation,
    createAnnotation,
  };

  const renderBlockContent = () => {
    switch (block.type) {
      case 'definition':
        return (
          <DefinitionBlock block={block}>
            <LessonSegmentedText text={block.statement} blockId={block.id} {...segmentedProps} />
          </DefinitionBlock>
        );
      case 'theorem':
      case 'proposition':
      case 'lemma':
      case 'corollary':
        return (
          <TheoremBlock block={block}>
            <LessonSegmentedText text={block.statement} blockId={block.id} {...segmentedProps} />
          </TheoremBlock>
        );
      case 'proof':
        return (
          <ProofBlock block={block}>
            <LessonSegmentedText text={block.content} blockId={block.id} {...segmentedProps} />
          </ProofBlock>
        );
      case 'example':
      case 'application':
        return (
          <ExampleBlock block={block}>
            <LessonSegmentedText text={block.problem} blockId={block.id} {...segmentedProps} />
          </ExampleBlock>
        );
      case 'remark':
      case 'important':
      case 'warning':
        return (
          <RemarkBlock block={block}>
            <LessonSegmentedText text={block.content} blockId={block.id} {...segmentedProps} />
          </RemarkBlock>
        );
      case 'exercise':
        return (
          <ExerciseBlock block={block}>
            <LessonSegmentedText text={block.statement} blockId={block.id} {...segmentedProps} />
          </ExerciseBlock>
        );
      default: {
        const text =
          ('content' in block ? (block as any).content : null) ||
          ('statement' in block ? (block as any).statement : null) ||
          '';
        return (
          <div className="my-4 text-foreground/90 font-serif text-base md:text-lg leading-relaxed relative clearfix">
            <LessonSegmentedText text={text} blockId={block.id} {...segmentedProps} />
          </div>
        );
      }
    }
  };

  return (
    <div
      ref={zoneRef}
      data-block-id={block.id}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onMouseMove={onMouseMove}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      style={{
        position: 'relative',
        borderRadius: 8,
        transition: 'all 0.15s ease',
        outline: isAdmin && isCursorHere ? '2px solid #3b82f6' : 'none',
        outlineOffset: 3,
      }}
    >
      {isAdmin && dragOverZone === 'before' && (
        <div style={{ height: 4, background: '#2563eb', borderRadius: 2, marginBottom: 6, boxShadow: '0 0 8px #2563eb' }} />
      )}

      {isAdmin && isCursorHere && activeCursor?.position === 'before' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 8px', background: '#eff6ff', borderRadius: 4, marginBottom: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2563eb', animation: 'pulse 1.5s infinite' }} />
          <span style={{ fontSize: 11, color: '#1d4ed8', fontWeight: 600 }}>↑ Curseur AU-DESSUS de la boîte (Ctrl+V ou Glisser)</span>
        </div>
      )}

      {beforeAnnotations.map(renderAnnotationItem)}

      <div style={{ overflow: 'hidden' }}>{renderBlockContent()}</div>

      {afterAnnotations.map(renderAnnotationItem)}

      {isAdmin && isCursorHere && activeCursor?.position === 'after' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 8px', background: '#eff6ff', borderRadius: 4, marginTop: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2563eb', animation: 'pulse 1.5s infinite' }} />
          <span style={{ fontSize: 11, color: '#1d4ed8', fontWeight: 600 }}>↓ Curseur EN-DESSOUS de la boîte (Ctrl+V ou Glisser)</span>
        </div>
      )}

      {isAdmin && dragOverZone === 'after' && (
        <div style={{ height: 4, background: '#2563eb', borderRadius: 2, marginTop: 6, boxShadow: '0 0 8px #2563eb' }} />
      )}

      <div style={{ clear: 'both' }} />
    </div>
  );
});
