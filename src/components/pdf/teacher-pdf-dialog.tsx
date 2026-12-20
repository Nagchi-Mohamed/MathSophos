"use client";

import React, { useEffect, useId, useState } from "react";
import { useSession } from "next-auth/react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, Loader2, Printer, RotateCcw, CheckCircle2 } from "lucide-react";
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
}

interface TeacherPdfDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dialogTitle?: string;
  initialFields: Partial<TeacherPdfFields>;
  showTextbook?: boolean;
  buildPreviewUrl: (fields: TeacherPdfFields) => string;
  onDownloadPdf: (fields: TeacherPdfFields) => Promise<Response>;
  downloadFilename: string;
  optionsSlot?: React.ReactNode;
  extraActions?: React.ReactNode;
}

export function TeacherPdfDialog({
  open,
  onOpenChange,
  dialogTitle = "Personnaliser et télécharger le PDF",
  initialFields,
  showTextbook = false,
  buildPreviewUrl,
  onDownloadPdf,
  downloadFilename,
  optionsSlot,
  extraActions,
}: TeacherPdfDialogProps) {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const iframeId = `pdf_preview_${useId().replace(/:/g, "_")}`;
  const [isDownloading, setIsDownloading] = useState(false);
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
  });
  const [previewFields, setPreviewFields] = useState<TeacherPdfFields>(fields);

  // Pre-fill saved teacher defaults every time the dialog opens
  useEffect(() => {
    if (!open) return;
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
    };
    setFields(nextFields);
    setPreviewFields(nextFields);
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

  const handlePrintIframe = () => {
    const iframe = document.getElementById(iframeId) as HTMLIFrameElement | null;
    if (iframe?.contentWindow) {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      return true;
    }
    return false;
  };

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
        if (handlePrintIframe()) {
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
      URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("PDF téléchargé avec succès");
    } catch (err) {
      if (handlePrintIframe()) {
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

  // Wait for open-effect to populate fields before rendering iframe, and debounce edits while typing
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setPreviewFields(fields), 250);
    return () => clearTimeout(t);
  }, [open, fields]);

  const previewUrl = open && previewFields.title ? buildPreviewUrl(previewFields) : (open ? buildPreviewUrl(fields) : "");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl h-[92vh] flex flex-col p-0">
        <div className="p-4 pr-12 border-b flex flex-wrap justify-between items-center gap-2 bg-muted/30">
          <DialogTitle className="font-semibold text-base md:text-lg flex items-center gap-2 m-0">
            <Download className="w-5 h-5 text-primary" />
            {dialogTitle}
          </DialogTitle>
          <div className="flex flex-wrap gap-2 items-center">
            {extraActions}
            <Button variant="outline" size="sm" onClick={handlePrintIframe}>
              <Printer className="w-4 h-4 mr-1.5" /> Imprimer / PDF
            </Button>
            <Button size="sm" onClick={handleDownload} disabled={isDownloading}>
              {isDownloading ? (
                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-1.5" />
              )}
              {isDownloading ? "Génération..." : "Télécharger le PDF"}
            </Button>
          </div>
        </div>

        <div className="border-b bg-background p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold">Personnaliser l&apos;en-tête du document</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                Vos informations (professeur, établissement, année, matière) sont mémorisées automatiquement pour tous vos téléchargements.
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-xs h-7 gap-1 text-muted-foreground"
              onClick={handleResetProfile}
            >
              <RotateCcw className="w-3 h-3" /> Réinitialiser
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
            <div className="space-y-1">
              <Label className="text-xs">Nom du professeur</Label>
              <Input
                className="h-8 text-xs"
                value={fields.teacherName}
                onChange={(e) => updateField("teacherName", e.target.value)}
                placeholder="Ex: Prof. Mohamed..."
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Établissement</Label>
              <Input
                className="h-8 text-xs"
                value={fields.schoolName}
                onChange={(e) => updateField("schoolName", e.target.value)}
                placeholder="Lycée / Collège..."
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Année scolaire</Label>
              <Input
                className="h-8 text-xs"
                value={fields.schoolYear}
                onChange={(e) => updateField("schoolYear", e.target.value)}
                placeholder="2026/2027"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Matière</Label>
              <Input
                className="h-8 text-xs"
                value={fields.subject}
                onChange={(e) => updateField("subject", e.target.value)}
              />
            </div>
            {showTextbook ? (
              <div className="space-y-1">
                <Label className="text-xs">Manuel</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.textbook}
                  onChange={(e) => updateField("textbook", e.target.value)}
                />
              </div>
            ) : (
              <div className="space-y-1">
                <Label className="text-xs">Durée</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.duration}
                  onChange={(e) => updateField("duration", e.target.value)}
                  placeholder="Ex: 2h"
                />
              </div>
            )}

            <div className="space-y-1">
              <Label className="text-xs">Niveau</Label>
              <Input
                className="h-8 text-xs"
                value={fields.gradeLevel}
                onChange={(e) => updateField("gradeLevel", e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Filière</Label>
              <Input
                className="h-8 text-xs"
                value={fields.stream}
                onChange={(e) => updateField("stream", e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Semestre</Label>
              <Input
                className="h-8 text-xs"
                value={fields.semester}
                onChange={(e) => updateField("semester", e.target.value)}
              />
            </div>
            <div className={`space-y-1 ${showTextbook ? "md:col-span-1" : "md:col-span-2"}`}>
              <Label className="text-xs">Titre du document</Label>
              <Input
                className="h-8 text-xs"
                value={fields.title}
                onChange={(e) => updateField("title", e.target.value)}
              />
            </div>
            {showTextbook && (
              <div className="space-y-1">
                <Label className="text-xs">Durée globale</Label>
                <Input
                  className="h-8 text-xs"
                  value={fields.duration}
                  onChange={(e) => updateField("duration", e.target.value)}
                />
              </div>
            )}
          </div>

          {optionsSlot && <div className="pt-1 border-t border-border/60">{optionsSlot}</div>}
        </div>

        <div className="flex-1 bg-muted relative">
          {open && (
            <iframe
              id={iframeId}
              src={previewUrl}
              className="w-full h-full border-0 bg-white"
              title="Aperçu PDF"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
