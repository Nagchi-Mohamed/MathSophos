import { notFound } from "next/navigation"
import { getLessonBySlug } from "@/actions/content"
import { PrintHeader } from "@/components/print/print-header"
import { PrintOptimizer } from "@/components/print/print-optimizer"
import { LessonContentRenderer } from "@/components/lessons/lesson-content-renderer"
import { formatLevel, formatStream } from "@/utils/formatters"

export default async function PrintLessonPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { slug } = await params
  const sp = await searchParams
  const { data: lesson } = await getLessonBySlug(slug)

  if (!lesson) {
    notFound()
  }

  const str = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined)

  return (
    <>
      <PrintOptimizer />
      <div className="min-h-screen bg-white">
        <PrintHeader
          title={str("title") || lesson.titleFr}
          professorName={str("teacherName") || undefined}
          schoolName={str("schoolName")}
          schoolYear={str("schoolYear")}
          duration={str("duration")}
          subject={str("subject")}
          level={str("level") || formatLevel(lesson.level)}
          stream={str("stream") !== undefined ? str("stream") : (formatStream(lesson.stream || "NONE") || undefined)}
          semester={str("semester") || lesson.semester}
          category={lesson.category || "LEÇON"}
        />

        <div className="prose max-w-none prose-slate mt-8">
          <LessonContentRenderer content={lesson.contentFr || ""} skipHeaderStrip={true} />
        </div>

        {/* Footer */}
        <div className="mt-12 pt-4 border-t border-gray-300 text-center text-sm text-gray-500 flex justify-between">
          <span>NAGCHI MATH ACADEMY - Plateforme Éducative</span>
          <span>Page <span className="pageNumber"></span></span>
        </div>
      </div>
    </>
  )
}
