"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { canDownloadTeacherPdf } from "@/lib/roles"
import { TeacherPdfDialog } from "@/components/pdf/teacher-pdf-dialog"
import { formatLevel, formatStream } from "@/utils/formatters"

interface LessonPdfDownloadButtonProps {
  lessonId: string
  lessonTitle: string
  lessonSlug?: string
  level?: string
  stream?: string | null
  semester?: number | string
  category?: string | null
  className?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

export function LessonPdfDownloadButton({
  lessonId,
  lessonTitle,
  lessonSlug,
  level,
  stream,
  semester,
  category,
  className,
  variant = "outline",
  size = "sm",
}: LessonPdfDownloadButtonProps) {
  const { data: session } = useSession()
  const [open, setOpen] = useState(false)

  if (!session?.user || !canDownloadTeacherPdf(session.user.role)) {
    return null
  }

  const formattedLevel = level ? formatLevel(level) : ""
  const formattedStream = stream && stream !== "NONE" ? (formatStream(stream) || "") : ""
  const safeFilename = `lecon-${lessonTitle.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.pdf`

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
        dialogTitle="Personnaliser et télécharger la leçon (PDF)"
        initialFields={{
          title: lessonTitle,
          gradeLevel: formattedLevel,
          stream: formattedStream,
          semester: semester ? String(semester) : "",
          subject: "Mathématiques",
        }}
        buildPreviewUrl={(fields) => {
          const sp = new URLSearchParams()
          if (fields.teacherName) sp.set("teacherName", fields.teacherName)
          if (fields.schoolName) sp.set("schoolName", fields.schoolName)
          if (fields.schoolYear) sp.set("schoolYear", fields.schoolYear)
          if (fields.subject) sp.set("subject", fields.subject)
          if (fields.gradeLevel) sp.set("level", fields.gradeLevel)
          if (fields.stream) sp.set("stream", fields.stream)
          if (fields.semester) sp.set("semester", fields.semester)
          if (fields.title) sp.set("title", fields.title)
          if (fields.duration) sp.set("duration", fields.duration)
          return `/print/lesson/${lessonSlug || lessonId}${sp.size ? `?${sp.toString()}` : ""}`
        }}
        onDownloadPdf={(fields) =>
          fetch("/api/pdf/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "lesson",
              id: lessonId,
              title: fields.title || lessonTitle,
              metadata: {
                teacherName: fields.teacherName,
                schoolName: fields.schoolName,
                schoolYear: fields.schoolYear,
                subject: fields.subject,
                level: fields.gradeLevel,
                stream: fields.stream,
                semester: fields.semester,
                title: fields.title || lessonTitle,
                duration: fields.duration,
                category: category || undefined,
              },
            }),
          })
        }
        downloadFilename={safeFilename}
      />
    </>
  )
}
