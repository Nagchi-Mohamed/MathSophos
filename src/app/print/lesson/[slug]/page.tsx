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
      <div className="print-sheet-shell bg-white">
        <table className="print-sheet-table">
          <thead>
            <tr><td><div className="print-sheet-spacer-top" /></td></tr>
          </thead>
          <tbody>
            <tr>
              <td className="print-sheet-cell">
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

                <div className="prose max-w-none prose-slate mt-6">
                  <LessonContentRenderer content={lesson.contentFr || ""} skipHeaderStrip={true} />
                </div>

                {/* Footer */}
                <div className="mt-10 pt-3 border-t border-slate-300 text-center text-xs text-slate-500 flex justify-between break-inside-avoid">
                  <span>NAGCHI MATH ACADEMY — Plateforme Éducative</span>
                  <span>{str("schoolYear") || ""}</span>
                </div>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr><td><div className="print-sheet-spacer-bottom" /></td></tr>
          </tfoot>
        </table>
      </div>
    </>
  )
}
