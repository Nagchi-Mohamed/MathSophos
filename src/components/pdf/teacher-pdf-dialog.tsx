"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Download,
  Loader2,
  Printer,
  RotateCcw,
  CheckCircle2,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  RefreshCw,
  ZoomIn,
} from "lucide-react";
import { toast } from "sonner";
import {
  clearTeacherPdfProfile,
  getDefaultSchoolYear,
  loadTeacherPdfProfile,
  saveTeacherPdfProfile,
} from "@/lib/teacher-pdf-profile";

export interface TeacherPdfFields {
  teacherName: string;
  schoolName: string;
  schoolYear: string;
  subject: string;
  textbook: string;
  gradeLevel: string;
  stream: string;
  semester: string;
  title: string;
  duration: string;
  className?: string;
}

interface TeacherPdfDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dialogTitle?: string;
  initialFields: Partial<TeacherPdfFields>;
  showTextbook?: boolean;
  showClassField?: boolean;
  buildPreviewUrl: (fields: TeacherPdfFields) => string;
  onDownloadPdf: (fields: TeacherPdfFields) => Promise<Response>;
  downloadFilename: string;
  optionsSlot?: React.ReactNode;
  extraActions?: React.ReactNode;
}

type ZoomOption = "fit" | 0.75 | 1 | 1.25;

export function TeacherPdfDialog({
  open,
  onOpenChange,
  dialogTitle = "Personnaliser et télécharger le PDF",
  initialFields,
  showTextbook = false,
  showClassField = false,
  buildPreviewUrl,
  onDownloadPdf,
  downloadFilename,
  optionsSlot,
  extraActions,
}: TeacherPdfDialogProps) {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const iframeId = `pdf_preview_${useId().replace(/:/g, "_")}`;
  const previewWrapRef = useRef<HTMLDivElement | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showHeaderForm, setShowHeaderForm] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [isPreviewLoading, setIsPreviewLoading] = useState(true);
  const [iframeMounted, setIframeMounted] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [zoom, setZoom] = useState<ZoomOption>("fit");
  const [containerWidth, setContainerWidth] = useState(900);
  const [fields, setFields] = useState<TeacherPdfFields>({
    teacherName: "",
    schoolName: "",
    schoolYear: getDefaultSchoolYear(),
    subject: "Mathématiques",
    textbook: "",
    gradeLevel: "",
    stream: "",
    semester: "",
    title: "",
    duration: "",
    className: "",
  });
  const [previewFields, setPreviewFields] = useState<TeacherPdfFields>(fields);

  // Measure preview viewport width via rAF so opening the dialog never blocks paint/INP
  useEffect(() => {
    if (!open) return;
    const el = previewWrapRef.current;
    if (!el) return;
    let rafId = 0;
    const update = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const w = el.clientWidth;
        if (w > 0) {
          setContainerWidth((prev) => (Math.abs(prev - w) > 2 ? w : prev));
        }
      });
    };
    update();
    if (typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(rafId);
    }
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [open, initialized]);

  // Pre-fill saved teacher defaults once per dialog open (prevents double initial iframe load)
  useEffect(() => {
    if (!open) {
      setInitialized(false);
      setIframeMounted(false);
      return;
    }
    const saved = loadTeacherPdfProfile(userId, session?.user?.name);
    const nextFields: TeacherPdfFields = {
      teacherName: saved.teacherName || initialFields.teacherName || "",
      schoolName: saved.schoolName || initialFields.schoolName || "",
      schoolYear: saved.schoolYear || initialFields.schoolYear || getDefaultSchoolYear(),
      subject: saved.subject || initialFields.subject || "Mathématiques",
      textbook: saved.textbook || initialFields.textbook || "",
      gradeLevel: initialFields.gradeLevel || "",
      stream: initialFields.stream || "",
      semester: initialFields.semester || "",
      title: initialFields.title || "",
      duration: initialFields.duration || "",
      className: initialFields.className || "",
    };
    setFields(nextFields);
    setPreviewFields(nextFields);
    setIsPreviewLoading(true);
    setInitialized(true);
    // Defer heavy iframe creation until after the dialog shell paints (cuts click INP dramatically)
    let timer = 0;
    const raf = requestAnimationFrame(() => {
      timer = window.setTimeout(() => setIframeMounted(true), 0);
    });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, userId, session?.user?.name]);

  const updateField = (key: keyof TeacherPdfFields, value: string) => {
    setFields((prev) => {
      const next = { ...prev, [key]: value };
      if (
        key === "teacherName" ||
        key === "schoolName" ||
        key === "schoolYear" ||
        key === "subject" ||
        key === "textbook"
      ) {
        saveTeacherPdfProfile({ [key]: value }, userId);
      }
      return next;
    });
  };

  const handleResetProfile = () => {
    clearTeacherPdfProfile(userId);
    setFields((prev) => ({
      ...prev,
      teacherName: session?.user?.name || initialFields.teacherName || "",
      schoolName: initialFields.schoolName || "",
      schoolYear: initialFields.schoolYear || getDefaultSchoolYear(),
      subject: initialFields.subject || "Mathématiques",
      textbook: initialFields.textbook || "",
    }));
    toast.info("Informations mémorisées réinitialisées.");
  };

  // Debounce header edits before refreshing preview iframe
  useEffect(() => {
    if (!open || !initialized) return;
    const t = setTimeout(() => {
      setPreviewFields(fields);
    }, 320);
    return () => clearTimeout(t);
  }, [open, initialized, fields]);

  const basePreviewUrl = open && initialized ? buildPreviewUrl(previewFields) : "";
  const previewUrl = basePreviewUrl
    ? `${basePreviewUrl}${basePreviewUrl.includes("?") ? "&" : "?"}_r=${reloadNonce}`
    : "";

  // Show loading overlay whenever preview URL changes
  useEffect(() => {
    if (!previewUrl) return;
    setIsPreviewLoading((prev) => (prev ? prev : true));
    const safety = setTimeout(() => setIsPreviewLoading(false), 9000);
    return () => clearTimeout(safety);
  }, [previewUrl]);

  const waitForPreviewReady = useCallback(async (iframe: HTMLIFrameElement, maxWaitMs = 2500) => {
    const start = Date.now();
    while (Date.now() - start < maxWaitMs) {
      try {
        const doc = iframe.contentDocument;
        if (
          doc &&
          (doc.documentElement.getAttribute("data-devoir-ready") === "true" ||
            Boolean(doc.getElementById("print-ready")))
        ) {
          const fontsReady = (document as Document & { fonts?: { ready?: Promise<unknown> } }).fonts?.ready;
          if (fontsReady) {
            await fontsReady;
          }
          return true;
        }
      } catch {
        // Cross-origin fallback
        return true;
      }
      await new Promise((r) => setTimeout(r, 120));
    }
    return true;
  }, []);

  const handlePrintIframe = useCallback(async () => {
    const iframe = document.getElementById(iframeId) as HTMLIFrameElement | null;
    if (!iframe?.contentWindow) {
      if (basePreviewUrl) {
        window.open(basePreviewUrl, "_blank", "noopener,noreferrer");
        toast.info("Document ouvert dans un nouvel onglet pour impression.");
        return true;
      }
      return false;
    }
    await waitForPreviewReady(iframe);
    try {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      return true;
    } catch {
      if (basePreviewUrl) {
        window.open(basePreviewUrl, "_blank", "noopener,noreferrer");
        toast.info("Ouverture dans un nouvel onglet : lancez l'impression (Ctrl+P).");
        return true;
      }
      return false;
    }
  }, [iframeId, basePreviewUrl, waitForPreviewReady]);

  const handleDownload = async () => {
    setIsDownloading(true);
    saveTeacherPdfProfile(
      {
        teacherName: fields.teacherName,
        schoolName: fields.schoolName,
        schoolYear: fields.schoolYear,
        subject: fields.subject,
        textbook: fields.textbook,
      },
      userId,
    );
    try {
      const response = await onDownloadPdf(fields);
      if (!response.ok) {
        const errBody = await response.json().catch(() => null);
        console.error("PDF generation failed:", response.status, errBody);
        if (await handlePrintIframe()) {
          toast.info(
            "Ouverture de la boîte d'impression : choisissez « Enregistrer au format PDF ».",
          );
          return;
        }
        throw new Error(errBody?.details || errBody?.error || "Impossible de générer le PDF.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = downloadFilename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast.success("PDF téléchargé avec succès");
    } catch (err) {
      if (await handlePrintIframe()) {
        toast.info(
          "Ouverture de la boîte d'impression : choisissez « Enregistrer au format PDF ».",
        );
        return;
      }
      toast.error(err instanceof Error ? err.message : "Erreur lors du téléchargement");
    } finally {
      setIsDownloading(false);
    }
  };

  // Compute responsive A4 preview scale (210mm ≈ 794px + 32px breathing margin)
  const A4_WIDTH_PX = 826;
  const effectiveScale =
    zoom === "fit"
      ? Math.min(1, Math.max(0.45, Math.floor(((containerWidth - 20) / A4_WIDTH_PX) * 100) / 100))
      : zoom;

  const summaryParts = [
    fields.teacherName || "Prof. Nagchi",
    fields.schoolName || "NAGCHI ACADEMY",
    fields.schoolYear,
    fields.duration,
  ].filter(Boolean);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-0.75rem)] sm:w-[calc(100vw-2rem)] max-w-6xl h-[94dvh] max-h-[94dvh] flex flex-col gap-0 p-0 overflow-hidden">
        {/* Top Action Bar */}
        <div className="px-3 py-2.5 sm:px-4 sm:py-3 pr-11 sm:pr-12 border-b flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 bg-muted/30 shrink-0">
          <DialogTitle className="font-semibold text-sm sm:text-base flex items-center gap-2 m-0 leading-snug min-w-0">
            <Download className="w-4 h-4 text-primary shrink-0" />
            <span className="truncate">{dialogTitle}</span>
          </DialogTitle>
          <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center">
            {extraActions}
            {basePreviewUrl && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs h-8 px-2 text-muted-foreground hover:text-foreground"
                title="Ouvrir l'aperçu en plein écran"
                onClick={() => window.open(basePreviewUrl, "_blank", "noopener,noreferrer")}
              >
                <ExternalLink className="w-3.5 h-3.5 sm:mr-1" />
                <span className="hidden sm:inline">Plein écran</span>
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrintIframe}
              disabled={!previewUrl}
              className="text-xs sm:text-sm h-8 sm:h-9"
            >
              <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" /> Imprimer
            </Button>
            <Button
              size="sm"
              onClick={handleDownload}
              disabled={isDownloading}
              className="text-xs sm:text-sm h-8 sm:h-9"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" />
              )}
              {isDownloading ? "Génération..." : "Télécharger PDF"}
            </Button>
          </div>
        </div>

        {/* Collapsible Header Form + Options */}
        <div className="border-b bg-background px-3 py-2 sm:px-4 space-y-2 shrink-0 max-h-[46dvh] overflow-y-auto">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-xs h-7 gap-1.5 shrink-0"
                onClick={() => setShowHeaderForm((v) => !v)}
              >
                <SlidersHorizontal className="w-3 h-3" />
                {showHeaderForm ? "Masquer l'en-tête" : "Personnaliser l'en-tête"}
                {showHeaderForm ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </Button>
              <p className="hidden md:flex text-xs text-muted-foreground items-center gap-1.5 truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">{summaryParts.join(" • ")}</span>
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs h-7 gap-1 text-muted-foreground"
                onClick={handleResetProfile}
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">Réinitialiser</span>
              </Button>
            </div>
          </div>

          {showHeaderForm && (
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-5 gap-2 sm:gap-2.5 pt-1 border-t border-border/50">
              <div className="space-y-1">
                <Label className="text-[11px] font-medium">Nom du professeur</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.teacherName}
                  onChange={(e) => updateField("teacherName", e.target.value)}
                  placeholder="Ex: M. Nagchi"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] font-medium">Établissement</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.schoolName}
                  onChange={(e) => updateField("schoolName", e.target.value)}
                  placeholder="Lycée / Collège..."
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] font-medium">Année scolaire</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.schoolYear}
                  onChange={(e) => updateField("schoolYear", e.target.value)}
                  placeholder="2026/2027"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] font-medium">Matière</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.subject}
                  onChange={(e) => updateField("subject", e.target.value)}
                />
              </div>
              {showTextbook ? (
                <div className="space-y-1">
                  <Label className="text-[11px] font-medium">Manuel</Label>
                  <Input
                    className="h-8 text-xs"
                    value={fields.textbook}
                    onChange={(e) => updateField("textbook", e.target.value)}
                  />
                </div>
              ) : (
                <div className="space-y-1">
                  <Label className="text-[11px] font-medium">Durée</Label>
                  <Input
                    className="h-8 text-xs"
                    value={fields.duration}
                    onChange={(e) => updateField("duration", e.target.value)}
                    placeholder="Ex: 2h"
                  />
                </div>
              )}

              <div className="space-y-1">
                <Label className="text-[11px] font-medium">Niveau</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.gradeLevel}
                  onChange={(e) => updateField("gradeLevel", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] font-medium">Filière</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.stream}
                  onChange={(e) => updateField("stream", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label className="text-[11px] font-medium">Semestre</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.semester}
                  onChange={(e) => updateField("semester", e.target.value)}
                />
              </div>
              <div className={`space-y-1 ${showTextbook || showClassField ? "md:col-span-1" : "md:col-span-2"}`}>
                <Label className="text-[11px] font-medium">Titre du document</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.title}
                  onChange={(e) => updateField("title", e.target.value)}
                />
              </div>
              {showClassField && (
                <div className="space-y-1">
                  <Label className="text-[11px] font-medium">Classe (élèves)</Label>
                  <Input
                    className="h-8 text-xs"
                    value={fields.className || ""}
                    onChange={(e) => updateField("className", e.target.value)}
                    placeholder="Ex: 3/1"
                  />
                </div>
              )}
              {showTextbook && (
                <div className="space-y-1">
                  <Label className="text-[11px] font-medium">Durée globale</Label>
                  <Input
                    className="h-8 text-xs"
                    value={fields.duration}
                    onChange={(e) => updateField("duration", e.target.value)}
                  />
                </div>
              )}
            </div>
          )}

          {optionsSlot && <div className="pt-1 border-t border-border/60">{optionsSlot}</div>}
        </div>

        {/* Live Preview Toolbar */}
        <div className="px-3 py-1.5 bg-slate-200/80 dark:bg-slate-900/80 border-b border-border flex flex-wrap items-center justify-between gap-2 text-[11px] shrink-0">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <ZoomIn className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline font-medium">Aperçu A4 :</span>
            {(
              [
                { value: "fit", label: `Ajuster (${Math.round(effectiveScale * 100)}%)` },
                { value: 0.75, label: "75%" },
                { value: 1, label: "100%" },
                { value: 1.25, label: "125%" },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => setZoom(opt.value)}
                className={`px-2 py-0.5 rounded border font-medium transition-colors ${
                  zoom === opt.value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-foreground border-border hover:bg-muted"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-[11px] gap-1"
            onClick={() => setReloadNonce((n) => n + 1)}
          >
            <RefreshCw className={`w-3 h-3 ${isPreviewLoading ? "animate-spin" : ""}`} />
            Actualiser
          </Button>
        </div>

        {/* Responsive Scaled A4 Iframe Preview */}
        <div
          ref={previewWrapRef}
          className="flex-1 bg-slate-200 dark:bg-slate-950 relative overflow-auto"
        >
          {isPreviewLoading && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-200/90 dark:bg-slate-950/90 gap-2 pointer-events-none">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
              <span className="text-xs font-medium text-foreground">
                Préparation de l&apos;aperçu PDF...
              </span>
            </div>
          )}

          {open && initialized && iframeMounted && previewUrl && (
            <div
              className="mx-auto"
              style={{
                width: `${Math.round(Math.max(containerWidth, A4_WIDTH_PX) * effectiveScale)}px`,
                height: `${Math.ceil(100 / effectiveScale)}%`,
                minHeight: "100%",
                transform: effectiveScale !== 1 ? `scale(${effectiveScale})` : undefined,
                transformOrigin: "top center",
              }}
            >
              <iframe
                id={iframeId}
                key={previewUrl}
                src={previewUrl}
                onLoad={() => setIsPreviewLoading(false)}
                className="border-0 bg-white shadow-md block mx-auto"
                style={{
                  width: `${Math.max(containerWidth, A4_WIDTH_PX)}px`,
                  height: "100%",
                  minHeight: "1123px",
                }}
                title="Aperçu PDF"
              />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
