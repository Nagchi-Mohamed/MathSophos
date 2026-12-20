import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { getLessonBySlug } from "@/actions/content"
import { formatLevel } from "@/utils/formatters"
import type { Metadata } from "next"
import { auth } from "@/auth"
import { canAccessAdmin, canDownloadTeacherPdf } from "@/lib/roles"
import { LessonPdfDownloadButton } from "@/components/lessons/lesson-pdf-download-button"
import { FloatingAssistant } from "@/components/ui/floating-assistant"
import { toTextbookLesson } from "@/lib/textbook-adapter"
import { TextbookReader } from "@/components/textbook/textbook-reader"
import { Download, Pencil } from "lucide-react"

// Enable ISR - revalidate every 60 seconds
export const revalidate = 60

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const { data: lesson } = await getLessonBySlug(slug)

  if (!lesson) {
    return {
      title: "Leçon non trouvée | NAGCHI MATH ACADEMY",
    }
  }

  return {
    title: `${lesson.titleFr} | NAGCHI MATH ACADEMY`,
    description: `${lesson.category || "Mathématiques"} - ${formatLevel(lesson.level)} - Semestre ${lesson.semester}`,
  }
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const session = await auth()
  const { data: lesson } = await getLessonBySlug(slug)

  if (!lesson) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Leçon non trouvée</h1>
        <Link href="/lessons">
          <Button>Retour aux leçons</Button>
        </Link>
      </div>
    )
  }

  // Convert raw DB lesson to structured TextbookLesson via read-only runtime adapter
  const textbookLesson = toTextbookLesson(lesson)

  const isAdmin = !!(session?.user?.role && canAccessAdmin(session.user.role))
  const canPdf = !!(session?.user?.role && canDownloadTeacherPdf(session.user.role))

  return (
    <div className="relative">
      {canPdf && (
        <div className="container max-w-7xl mx-auto px-4 pt-4 flex flex-wrap gap-2 justify-end items-center print:hidden">
          {isAdmin && (
            <Link href={`/admin/lessons/${lesson.id}/edit`}>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm">
                <Pencil className="w-3.5 h-3.5" />
                Modifier cette leçon
              </Button>
            </Link>
          )}
          <LessonPdfDownloadButton
            lessonId={lesson.id}
            lessonSlug={lesson.slug}
            lessonTitle={lesson.titleFr}
            level={lesson.level}
            stream={lesson.stream}
            semester={lesson.semester}
            category={lesson.category}
            className="text-xs"
          />
        </div>
      )}

      {/* Textbook Reader with inline annotation support for admin/teachers */}
      <TextbookReader lesson={textbookLesson} isAdmin={isAdmin} linkedSeries={(lesson as any).series || []} />

      {/* Bottom Downloads / Controls */}
      <div className="container max-w-7xl mx-auto px-4 pb-8 flex flex-wrap gap-4 justify-end items-center print:hidden">
        {lesson.fileUrl && (
          <a
            href={lesson.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Télécharger PDF Attaché
            </Button>
          </a>
        )}
        {canPdf && (
          <LessonPdfDownloadButton
            lessonId={lesson.id}
            lessonSlug={lesson.slug}
            lessonTitle={lesson.titleFr}
            level={lesson.level}
            stream={lesson.stream}
            semester={lesson.semester}
            category={lesson.category}
            className="text-xs"
          />
        )}
      </div>

      <FloatingAssistant pageType="lesson" />
    </div>
  )
}
