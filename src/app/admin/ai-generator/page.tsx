"use client"

import { useState } from "react"
import { generateMathContent } from "@/actions/ai-content-generator"
import { Loader2, Wand2, Save, RefreshCw, FileJson } from "lucide-react"

export default function AIGeneratorPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<any>(null)
  const [showJson, setShowJson] = useState(false)
  const [formData, setFormData] = useState({
    contentType: "lesson" as "lesson" | "exercise",
    topic: "",
    difficulty: "medium",
    gradeLevel: "LYCEE_2BAC",
    stream: "SC_PHYSIQUE",
    additionalInstructions: "",
    includeExamples: true,
    includeVisuals: true
  })

  const handleGenerate = async () => {
    if (!formData.topic) return

    setIsLoading(true)
    try {
      const result = await generateMathContent({
        contentType: formData.contentType,
        topic: formData.topic,
        difficulty: formData.difficulty,
        gradeLevel: formData.gradeLevel,
        stream: formData.stream === "NONE" ? undefined : formData.stream,
        additionalInstructions: formData.additionalInstructions,
        includeExamples: formData.includeExamples,
        includeVisuals: formData.includeVisuals
      })

      if (result.success) {
        setGeneratedContent(result.data)
      } else {
        alert("Erreur lors de la génération: " + result.error)
      }
    } catch (error) {
      console.error(error)
      alert("Une erreur est survenue")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Wand2 className="w-8 h-8 text-purple-600" />
          Générateur de Contenu IA (Conforme OP Maroc)
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold mb-4">Configuration</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Type de contenu</label>
                <select
                  className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent"
                  value={formData.contentType}
                  onChange={(e) => setFormData({ ...formData, contentType: e.target.value as any })}
                >
                  <option value="lesson">Leçon</option>
                  <option value="exercise">Exercice</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Niveau (Maroc)</label>
                <select
                  className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent"
                  value={formData.gradeLevel}
                  onChange={(e) => setFormData({ ...formData, gradeLevel: e.target.value })}
                >
                  <option value="COLLEGE_1AC">1ère Année Collège</option>
                  <option value="COLLEGE_2AC">2ème Année Collège</option>
                  <option value="COLLEGE_3AC">3ème Année Collège</option>
                  <option value="LYCEE_TC">Tronc Commun</option>
                  <option value="LYCEE_1BAC">1ère Bac</option>
                  <option value="LYCEE_2BAC">2ème Bac</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Filière</label>
                <select
                  className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent"
                  value={formData.stream}
                  onChange={(e) => setFormData({ ...formData, stream: e.target.value })}
                >
                  <option value="NONE">Collège (Tronc unique)</option>
                  <option value="TC_SCIENCES">TC Sciences</option>
                  <option value="TC_TECHNOLOGIE">TC Technologie</option>
                  <option value="TC_LETTRES">TC Lettres</option>
                  <option value="SC_MATH_A">Sciences Math A</option>
                  <option value="SC_MATH_B">Sciences Math B</option>
                  <option value="SC_EXPERIMENTAL">1BAC Sc. Expérimentales</option>
                  <option value="SC_PHYSIQUE">2BAC Sc. Physiques (PC)</option>
                  <option value="SC_VIE_TERRE">2BAC SVT</option>
                  <option value="SC_ECONOMIE">Sciences Économiques</option>
                  <option value="LETTRES_HUMAINES">Lettres & Sc. Humaines</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Sujet</label>
                <input
                  type="text"
                  placeholder="Ex: Nombres complexes (Partie 2)"
                  className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Instructions supplémentaires</label>
                <textarea
                  rows={3}
                  placeholder="Précisions pédagogiques..."
                  className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-sm"
                  value={formData.additionalInstructions}
                  onChange={(e) => setFormData({ ...formData, additionalInstructions: e.target.value })}
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={isLoading || !formData.topic}
                className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Génération en cours...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    Générer avec l'IA
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 h-full flex flex-col">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <h2 className="font-semibold">Aperçu du contenu</h2>
              {generatedContent && (
                <div className="flex gap-2">
                  <button
                    onClick={handleGenerate}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    title="Régénérer"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setShowJson((v) => !v)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    title="Voir JSON"
                  >
                    <FileJson className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex-1 p-6 overflow-y-auto min-h-[500px]">
              {generatedContent ? (
                showJson ? (
                  <pre className="text-xs overflow-x-auto bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    {JSON.stringify(generatedContent, null, 2)}
                  </pre>
                ) : (
                  <div className="prose dark:prose-invert max-w-none">
                    {formData.contentType === "lesson" ? (
                      <LessonPreview lesson={generatedContent.lesson || generatedContent} />
                    ) : (
                      <ExercisePreview exercise={generatedContent.exercise || generatedContent} />
                    )}
                  </div>
                )
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <Wand2 className="w-16 h-16 mb-4 opacity-20" />
                  <p>Configurez et générez du contenu pour voir l'aperçu</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LessonPreview({ lesson }: { lesson: any }) {
  const title = lesson?.metadata?.title || lesson?.title || "Leçon générée"
  const intro = lesson?.content?.introduction?.hook || lesson?.introduction || ""
  const definitions = lesson?.content?.theory?.definitions || lesson?.definitions || []
  const theorems = lesson?.theorems || []
  const examples = lesson?.content?.examples || lesson?.examples || []

  return (
    <div className="space-y-8">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold mb-2">{title}</h1>
      </div>

      {intro && (
        <section>
          <h2 className="text-xl font-semibold mb-3 text-purple-600">Introduction</h2>
          <p className="mb-4 whitespace-pre-wrap">{intro}</p>
        </section>
      )}

      {definitions.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-3 text-purple-600">Définitions</h2>
          <div className="space-y-4">
            {definitions.map((def: any, i: number) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                <span className="font-bold text-gray-900 dark:text-white">{def.term} :</span> {def.definition}
                {def.example && <p className="text-sm text-gray-500 mt-1 italic">Ex: {def.example}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {theorems.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-3 text-purple-600">Théorèmes et Propriétés</h2>
          <div className="space-y-4">
            {theorems.map((t: any, i: number) => (
              <div key={i} className="border rounded-lg p-4">
                <h3 className="font-semibold mb-1">{t.name}</h3>
                <p className="whitespace-pre-wrap">{t.statement}</p>
                {t.proof && <p className="text-sm text-muted-foreground mt-2 whitespace-pre-wrap">Démonstration : {t.proof}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {examples.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-3 text-purple-600">Exemples</h2>
          <div className="grid gap-4">
            {examples.map((ex: any, i: number) => (
              <div key={i} className="border rounded-lg p-4">
                <h3 className="font-medium mb-2">{ex.title}</h3>
                <p className="mb-2 whitespace-pre-wrap">{ex.problem}</p>
                <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded text-sm font-mono whitespace-pre-wrap">
                  {typeof ex.solution === "string"
                    ? ex.solution
                    : Object.entries(ex.solution || {}).map(([step, desc]: any) => (
                        <div key={step} className="mb-1">
                          <span className="font-bold text-purple-500">{step}:</span> {String(desc)}
                        </div>
                      ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function ExercisePreview({ exercise }: { exercise: any }) {
  const title = exercise?.metadata?.title || exercise?.title || "Exercice généré"
  const statement = exercise?.problem?.statement || exercise?.problem || ""

  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-2xl font-bold mb-2">{title}</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border shadow-sm space-y-4">
        <p className="text-lg whitespace-pre-wrap">{statement}</p>
        {exercise?.solution && (
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-sm whitespace-pre-wrap">
            <strong>Solution :</strong>
            <div className="mt-1">{exercise.solution}</div>
          </div>
        )}
      </div>
    </div>
  )
}
