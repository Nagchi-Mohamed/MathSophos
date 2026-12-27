"use client"

import { useCallback, useMemo, useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { TeacherPdfDialog, type TeacherPdfFields } from "@/components/pdf/teacher-pdf-dialog"
import { formatLevel, formatStream } from "@/utils/formatters"
import {
  getDefaultClassPrefix,
  getDevoirHeaderTitle,
  isCollegeLevel,
  isHomeworkExam,
} from "@/lib/pdf/devoir-format"

type PdfContentMode = "sujet" | "both" | "corrige"
type PdfDensityMode = "auto" | "compact" | "normal" | "comfortable"

interface ExamPdfDownloadButtonProps {
  examId: string
  examTitle: string
  type?: string
  examType?: string | null
  controlNumber?: number | null
  level?: string
  stream?: string | null
  semester?: number | string
  duration?: string
  className?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

export function ExamPdfDownloadButton({
  examId,
  examTitle,
  type,
  examType,
  controlNumber,
  level,
  stream,
  semester,
  duration,
  className,
  variant = "secondary",
  size = "default",
}: ExamPdfDownloadButtonProps) {
  const [open, setOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)
  const [, startTransition] = useTransition()
  const [contentMode, setContentMode] = useState<PdfContentMode>("sujet")
  const [columns, setColumns] = useState<"auto" | "1" | "2">("auto")
  const [density, setDensity] = useState<PdfDensityMode>("auto")

  const includeExercises = contentMode !== "corrige"
  const includeSolutions = contentMode !== "sujet"

  const isCollege = isCollegeLevel(level)
  const isHomework = isHomeworkExam({ examType, title: examTitle })
  const showCollegeLayoutControls = isCollege && !isHomework && contentMode === "sujet"

  const formattedLevel = level ? formatLevel(level) : ""
  const formattedStream = stream && stream !== "NONE" ? (formatStream(stream) || "") : ""
  const defaultHeaderTitle = useMemo(
    () =>
      getDevoirHeaderTitle({
        type,
        examType,
        controlNumber,
        title: examTitle,
      }),
    [type, examType, controlNumber, examTitle],
  )
  const prefix = isHomework ? "devoir-maison" : type === "EXAM" ? "examen" : "devoir-surveille"
  const safeFilename = `${prefix}-${contentMode}-${examTitle.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.pdf`

  const handleOpen = useCallback(() => {
    setHasOpened(true)
    startTransition(() => {
      setOpen(true)
    })
  }, [startTransition])

  const initialFields = useMemo(
    () => ({
      teacherName: "M. Nagchi",
      schoolName: "NAGCHI ACADEMY",
      title: defaultHeaderTitle,
      gradeLevel: formattedLevel,
      stream: formattedStream,
      semester: semester ? String(semester) : "",
      duration: duration || "",
      subject: "Mathématiques",
      className: isCollege && !isHomework ? getDefaultClassPrefix(level) : "",
    }),
    [defaultHeaderTitle, formattedLevel, formattedStream, semester, duration, isCollege, isHomework, level],
  )

  const buildPreviewUrl = useCallback(
    (fields: TeacherPdfFields) => {
      const sp = new URLSearchParams()
      const inc: string[] = []
      if (includeExercises) inc.push("exercises")
      if (includeSolutions) inc.push("solutions")
      sp.set("include", inc.join(","))
      sp.set("columns", columns)
      if (density !== "auto") sp.set("density", density)
      if (fields.teacherName) sp.set("teacherName", fields.teacherName)
      if (fields.schoolName) sp.set("schoolName", fields.schoolName)
      if (fields.schoolYear) sp.set("schoolYear", fields.schoolYear)
      if (fields.subject) sp.set("subject", fields.subject)
      if (fields.gradeLevel) sp.set("level", fields.gradeLevel)
      if (fields.stream) sp.set("stream", fields.stream)
      if (fields.semester) sp.set("semester", fields.semester)
      if (fields.title) sp.set("title", fields.title)
      if (fields.duration) sp.set("duration", fields.duration)
      if (fields.className) sp.set("className", fields.className)
      return `/print/exams/${examId}?${sp.toString()}`
    },
    [examId, includeExercises, includeSolutions, columns, density],
  )

  const onDownloadPdf = useCallback(
    (fields: TeacherPdfFields) =>
      fetch("/api/pdf/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "exam",
          id: examId,
          title: fields.title || defaultHeaderTitle,
          includeExercises,
          includeCorrection: includeSolutions,
          columns,
          density,
          metadata: {
            teacherName: fields.teacherName,
            schoolName: fields.schoolName,
            schoolYear: fields.schoolYear,
            subject: fields.subject,
            level: fields.gradeLevel,
            stream: fields.stream,
            semester: fields.semester,
            title: fields.title || defaultHeaderTitle,
            duration: fields.duration,
            className: fields.className,
          },
        }),
      }),
    [examId, defaultHeaderTitle, includeExercises, includeSolutions, columns, density],
  )

  const pillCls = (active: boolean) =>
    `px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors whitespace-nowrap ${
      active
        ? "bg-primary text-primary-foreground border-primary shadow-xs"
        : "bg-background text-foreground border-border hover:bg-muted"
    }`

  return (
    <>
      <Button
        variant={variant}
        size={size}
        onClick={handleOpen}
        className={className}
      >
        <Download className="h-4 w-4" />
        <span className="ml-2 hidden sm:inline">PDF</span>
      </Button>

      {hasOpened && (
        <TeacherPdfDialog
          open={open}
          onOpenChange={setOpen}
          dialogTitle={
            isHomework
              ? "Télécharger le devoir à la maison (PDF)"
              : "Personnaliser et imprimer le devoir (PDF)"
          }
          showClassField={isCollege && !isHomework}
          initialFields={initialFields}
          optionsSlot={
            <div className="flex flex-wrap items-center justify-between gap-3 py-1">
              {/* Segmented Content Mode */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-muted-foreground font-medium mr-0.5">Contenu :</span>
                {(
                  [
                    { value: "sujet", label: "Sujet (élève)" },
                    { value: "both", label: "Sujet + Corrigé" },
                    { value: "corrige", label: "Corrigé seul" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => startTransition(() => setContentMode(opt.value))}
                    className={pillCls(contentMode === opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Density Control */}
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-muted-foreground font-medium mr-0.5">Densité :</span>
                  {(
                    [
                      { value: "auto", label: "Auto" },
                      { value: "compact", label: "Compacte" },
                      { value: "normal", label: "Normale" },
                      { value: "comfortable", label: "Aérée" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => startTransition(() => setDensity(opt.value))}
                      className={pillCls(density === opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Collège 1/2 col layout */}
                {showCollegeLayoutControls && (
                  <div className="flex items-center gap-1 text-xs">
                    <span className="text-muted-foreground font-medium mr-0.5">Colonnes :</span>
                    {(
                      [
                        { value: "auto", label: "Auto" },
                        { value: "1", label: "1 col." },
                        { value: "2", label: "2 col." },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => startTransition(() => setColumns(opt.value))}
                        className={pillCls(columns === opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          }
          buildPreviewUrl={buildPreviewUrl}
          onDownloadPdf={onDownloadPdf}
          downloadFilename={safeFilename}
        />
      )}
    </>
  )
}
