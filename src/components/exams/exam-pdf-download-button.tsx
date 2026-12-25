"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { TeacherPdfDialog } from "@/components/pdf/teacher-pdf-dialog"
import { formatLevel, formatStream } from "@/utils/formatters"
import {
  getDefaultClassPrefix,
  getDevoirHeaderTitle,
  isCollegeLevel,
  isHomeworkExam,
} from "@/lib/pdf/devoir-format"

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
  const [includeSolutions, setIncludeSolutions] = useState(false)
  const [columns, setColumns] = useState<"auto" | "1" | "2">("auto")

  const isCollege = isCollegeLevel(level)
  const isHomework = isHomeworkExam({ examType, title: examTitle })
  const showCollegeLayoutControls = isCollege && !isHomework && !includeSolutions

  const formattedLevel = level ? formatLevel(level) : ""
  const formattedStream = stream && stream !== "NONE" ? (formatStream(stream) || "") : ""
  const defaultHeaderTitle = getDevoirHeaderTitle({
    type,
    examType,
    controlNumber,
    title: examTitle,
  })
  const mode = includeSolutions ? "corrige" : "sujet"
  const prefix = isHomework ? "devoir-maison" : type === "EXAM" ? "examen" : "devoir-surveille"
  const safeFilename = `${prefix}-${mode}-${examTitle.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.pdf`

  return (
    <>
      <Button
        variant={variant}
        size={size}
        onClick={() => setOpen(true)}
        className={className}
      >
        <Download className="h-4 w-4" />
        <span className="ml-2 hidden sm:inline">PDF</span>
      </Button>

      <TeacherPdfDialog
        open={open}
        onOpenChange={setOpen}
        dialogTitle={
          isHomework
            ? "Télécharger le devoir à la maison (PDF)"
            : "Personnaliser et télécharger le devoir (PDF)"
        }
        showClassField={isCollege && !isHomework}
        initialFields={{
          teacherName: "M. Nagchi",
          schoolName: "Nagchi Math Academy",
          title: defaultHeaderTitle,
          gradeLevel: formattedLevel,
          stream: formattedStream,
          semester: semester ? String(semester) : "",
          duration: duration || "",
          subject: "Mathématiques",
          className: isCollege && !isHomework ? getDefaultClassPrefix(level) : "",
        }}
        optionsSlot={
          <div className="flex flex-wrap items-center justify-between gap-4 py-1">
            <label className="flex items-center gap-2 text-xs cursor-pointer font-medium">
              <Checkbox
                checked={includeSolutions}
                onCheckedChange={(checked) => setIncludeSolutions(checked === true)}
              />
              <span>Inclure les réponses (corrigé style Solveur IA)</span>
            </label>

            {showCollegeLayoutControls && (
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-muted-foreground font-medium">Mise en page :</span>
                {(
                  [
                    { value: "auto", label: "Auto (1–2 p.)" },
                    { value: "1", label: "1 colonne" },
                    { value: "2", label: "2 colonnes" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setColumns(opt.value)}
                    className={`px-2 py-0.5 rounded border text-[11px] font-medium transition-colors ${
                      columns === opt.value
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-border hover:bg-muted"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        }
        buildPreviewUrl={(fields) => {
          const sp = new URLSearchParams()
          sp.set("include", includeSolutions ? "exercises,solutions" : "exercises")
          sp.set("columns", columns)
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
        }}
        onDownloadPdf={(fields) =>
          fetch("/api/pdf/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "exam",
              id: examId,
              title: fields.title || defaultHeaderTitle,
              includeCorrection: includeSolutions,
              columns,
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
          })
        }
        downloadFilename={safeFilename}
      />
    </>
  )
}
