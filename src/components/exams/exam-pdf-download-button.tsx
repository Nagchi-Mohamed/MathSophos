"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { canDownloadTeacherPdf } from "@/lib/roles"
import { TeacherPdfDialog } from "@/components/pdf/teacher-pdf-dialog"
import { formatLevel, formatStream } from "@/utils/formatters"

interface ExamPdfDownloadButtonProps {
  examId: string
  examTitle: string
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
  level,
  stream,
  semester,
  duration,
  className,
  variant = "secondary",
  size = "default",
}: ExamPdfDownloadButtonProps) {
  const { data: session } = useSession()
  const [open, setOpen] = useState(false)
  const [options, setOptions] = useState({
    exercises: true,
    solutions: false,
  })

  if (!session?.user || !canDownloadTeacherPdf(session.user.role)) {
    return null
  }

  const formattedLevel = level ? formatLevel(level) : ""
  const formattedStream = stream && stream !== "NONE" ? (formatStream(stream) || "") : ""
  const mode = options.solutions ? "correction" : "sujet"
  const safeFilename = `examen-${mode}-${examTitle.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.pdf`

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
        dialogTitle="Personnaliser et télécharger l'examen (PDF)"
        initialFields={{
          title: examTitle,
          gradeLevel: formattedLevel,
          stream: formattedStream,
          semester: semester ? String(semester) : "",
          duration: duration || "",
          subject: "Mathématiques",
        }}
        optionsSlot={
          <div className="flex flex-wrap items-center gap-5 py-1">
            <span className="text-xs font-semibold text-muted-foreground">Version du document :</span>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <Checkbox
                checked={options.exercises && !options.solutions}
                onCheckedChange={() => setOptions({ exercises: true, solutions: false })}
              />
              <span>Sujet d&apos;examen (Élève)</span>
            </label>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <Checkbox
                checked={options.solutions}
                onCheckedChange={() => setOptions({ exercises: true, solutions: true })}
              />
              <span>Sujet + Corrigé détaillé (Prof)</span>
            </label>
          </div>
        }
        buildPreviewUrl={(fields) => {
          const sp = new URLSearchParams()
          sp.set("include", options.solutions ? "exercises,solutions" : "exercises")
          if (fields.teacherName) sp.set("teacherName", fields.teacherName)
          if (fields.schoolName) sp.set("schoolName", fields.schoolName)
          if (fields.schoolYear) sp.set("schoolYear", fields.schoolYear)
          if (fields.subject) sp.set("subject", fields.subject)
          if (fields.gradeLevel) sp.set("level", fields.gradeLevel)
          if (fields.stream) sp.set("stream", fields.stream)
          if (fields.semester) sp.set("semester", fields.semester)
          if (fields.title) sp.set("title", fields.title)
          if (fields.duration) sp.set("duration", fields.duration)
          return `/print/exams/${examId}?${sp.toString()}`
        }}
        onDownloadPdf={(fields) =>
          fetch("/api/pdf/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "exam",
              id: examId,
              title: fields.title || examTitle,
              includeCorrection: options.solutions,
              metadata: {
                teacherName: fields.teacherName,
                schoolName: fields.schoolName,
                schoolYear: fields.schoolYear,
                subject: fields.subject,
                level: fields.gradeLevel,
                stream: fields.stream,
                semester: fields.semester,
                title: fields.title || examTitle,
                duration: fields.duration,
              },
            }),
          })
        }
        downloadFilename={safeFilename}
      />
    </>
  )
}
