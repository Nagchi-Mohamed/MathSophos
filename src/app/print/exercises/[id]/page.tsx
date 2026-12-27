import { notFound } from "next/navigation"
import { getSeriesById } from "@/actions/series"
import { ExerciseContentRenderer } from "@/components/exercises/exercise-content-renderer"
import { formatLevel, formatStream } from "@/utils/formatters"
import { PrintHeader } from "@/components/print/print-header"
import { PrintOptimizer } from "@/components/print/print-optimizer"

interface PageProps {
  params: Promise<{
    id: string
  }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function PrintSeriesPage({ params, searchParams }: PageProps) {
  const { id } = await params
  const sp = await searchParams
  const str = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined)
  const include = str("include")
  const { data: series } = await getSeriesById(id)

  if (!series) {
    notFound()
  }

  const options = include ? include.split(',') : ['exercises', 'hints', 'solutions']
  const showExercises = options.includes('exercises')
  const showHints = options.includes('hints')
  const showSolutions = options.includes('solutions')

  return (
    <div className="print-sheet-shell bg-white">
      <PrintOptimizer />
      <table className="print-sheet-table">
        <thead>
          <tr><td><div className="print-sheet-spacer-top" /></td></tr>
        </thead>
        <tbody>
          <tr>
            <td className="print-sheet-cell">
              <PrintHeader
                title={str("title") || `Série: ${series.title}`}
                professorName={str("teacherName") || undefined}
                schoolName={str("schoolName")}
                schoolYear={str("schoolYear")}
                duration={str("duration")}
                subject={str("subject")}
                level={str("level") || formatLevel(series.level)}
                stream={str("stream") !== undefined ? str("stream") : (formatStream(series.stream || "NONE") || undefined)}
                semester={str("semester") || series.semester}
                category="SÉRIE D'EXERCICES"
              />

              <div className="space-y-7 mt-5">
                {series.exercises.map((exercise: any, index: number) => (
                  <div key={exercise.id} className="exercise-item break-inside-avoid">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full text-white font-bold text-xs bg-[#0f213e] shrink-0">
                        {index + 1}
                      </span>
                      <h2 className="text-lg font-bold text-[#0f213e] border-b border-slate-300 pb-0.5 flex-1">
                        Exercice {index + 1}
                      </h2>
                    </div>

                    <div className="pl-10 space-y-4">
                      {showExercises && (
                        <div className="prose prose-slate max-w-none">
                          <ExerciseContentRenderer content={exercise.problemTextFr} />
                        </div>
                      )}

                      {showHints && exercise.hints && exercise.hints.length > 0 && (
                        <div className="p-3 rounded-lg border border-amber-300 bg-amber-50/60 break-inside-avoid">
                          <h3 className="font-bold text-sm text-amber-900 mb-1.5">Indices :</h3>
                          <div className="space-y-1.5">
                            {exercise.hints.map((hint: string, hintIndex: number) => (
                              <div key={hintIndex} className="flex gap-2 text-sm">
                                <span className="font-bold text-amber-800">{hintIndex + 1}.</span>
                                <div className="prose prose-sm max-w-none">
                                  <ExerciseContentRenderer content={hint} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {showSolutions && (
                        <div className="p-3.5 rounded-lg border border-blue-200 border-l-[3px] border-l-[#1546b8] bg-blue-50/40 break-inside-avoid">
                          <h3 className="font-bold text-sm text-[#1546b8] mb-1.5 italic underline underline-offset-2">
                            Solution :
                          </h3>
                          <div className="prose prose-slate max-w-none text-[#1546b8] [&_p]:text-[#1546b8] [&_.katex]:text-[#1546b8] [&_.variation-table-root_.katex]:!text-slate-900 [&_.variation-table-root]:not-italic">
                            <ExerciseContentRenderer content={exercise.solutionFr} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr><td><div className="print-sheet-spacer-bottom" /></td></tr>
        </tfoot>
      </table>
    </div>
  )
}
