"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { canDownloadTeacherPdf } from "@/lib/roles"
import { TeacherPdfDialog } from "@/components/pdf/teacher-pdf-dialog"
import { formatLevel, formatStream } from "@/utils/formatters"

interface SeriesPdfDownloadButtonProps {
  seriesId: string
  seriesTitle: string
  level?: string
  stream?: string | null
  semester?: number | string
  className?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

export function SeriesPdfDownloadButton({
  seriesId,
  seriesTitle,
  level,
  stream,
  semester,
  className,
  variant = "secondary",
  size = "default",
}: SeriesPdfDownloadButtonProps) {
  const { data: session } = useSession()
  const [open, setOpen] = useState(false)
  const [options, setOptions] = useState({
    exercises: true,
    hints: true,
    solutions: true,
  })

  if (!session?.user || !canDownloadTeacherPdf(session.user.role)) {
    return null
  }

  const formattedLevel = level ? formatLevel(level) : ""
  const formattedStream = stream && stream !== "NONE" ? (formatStream(stream) || "") : ""
  const includeList = [
    options.exercises ? "exercises" : null,
    options.hints ? "hints" : null,
    options.solutions ? "solutions" : null,
  ].filter(Boolean) as string[]
  const safeFilename = `serie-${seriesTitle.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.pdf`

  return (
    <>
      <Button
        variant={variant}
        size={size}
        onClick={() => setOpen(true)}
        className={className}
      >
        <Download className="mr-2 h-4 w-4" />
        Télécharger PDF
      </Button>

      <TeacherPdfDialog
        open={open}
        onOpenChange={setOpen}
        dialogTitle="Personnaliser et télécharger la série d'exercices (PDF)"
        initialFields={{
          title: seriesTitle,
          gradeLevel: formattedLevel,
          stream: formattedStream,
          semester: semester ? String(semester) : "",
          subject: "Mathématiques",
        }}
        optionsSlot={
          <div className="flex flex-wrap items-center gap-5 py-1">
            <span className="text-xs font-semibold text-muted-foreground">Contenu à inclure :</span>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <Checkbox
                checked={options.exercises}
                onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, exercises: checked === true }))}
              />
              <span>Énoncés</span>
            </label>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <Checkbox
                checked={options.hints}
                onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, hints: checked === true }))}
              />
              <span>Indices</span>
            </label>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <Checkbox
                checked={options.solutions}
                onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, solutions: checked === true }))}
              />
              <span>Solutions détaillées</span>
            </label>
          </div>
        }
        buildPreviewUrl={(fields) => {
          const sp = new URLSearchParams()
          sp.set("include", includeList.length > 0 ? includeList.join(",") : "exercises")
          if (fields.teacherName) sp.set("teacherName", fields.teacherName)
          if (fields.schoolName) sp.set("schoolName", fields.schoolName)
          if (fields.schoolYear) sp.set("schoolYear", fields.schoolYear)
          if (fields.subject) sp.set("subject", fields.subject)
          if (fields.gradeLevel) sp.set("level", fields.gradeLevel)
          if (fields.stream) sp.set("stream", fields.stream)
          if (fields.semester) sp.set("semester", fields.semester)
          if (fields.title) sp.set("title", fields.title)
          if (fields.duration) sp.set("duration", fields.duration)
          return `/print/exercises/${seriesId}?${sp.toString()}`
        }}
        onDownloadPdf={(fields) =>
          fetch("/api/pdf/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "series",
              id: seriesId,
              title: fields.title || seriesTitle,
              includeExercises: options.exercises,
              includeHints: options.hints,
              includeCorrection: options.solutions,
              metadata: {
                teacherName: fields.teacherName,
                schoolName: fields.schoolName,
                schoolYear: fields.schoolYear,
                subject: fields.subject,
                level: fields.gradeLevel,
                stream: fields.stream,
                semester: fields.semester,
                title: fields.title || seriesTitle,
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
