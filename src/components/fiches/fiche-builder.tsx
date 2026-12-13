'use client'

import { useState, useEffect, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { CreateFicheInput, createFiche, updateFiche, FicheSession } from "@/actions/fiches"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MetadataForm } from "./metadata-form"
import { ContentEntryForm } from "./content-entry-form"
import { FichePreview } from "./fiche-preview"
import { FicheJsonEditor } from "./fiche-json-editor"
import { toast } from "sonner"
import { MathSophosIcon } from "@/components/ui/math-sophos-logo"
import { ArrowLeft, Save, FileText, List, Eye, FileJson } from "lucide-react"
import Link from "next/link"
import type { PedagogicalSheet } from "@prisma/client"
import { EducationalLevel } from "@/lib/enums"
import { AiGeneratorModal } from "./ai-generator-modal"
import { VideoPlayerTrigger } from "@/components/content/video-player-trigger"
import { VideoUploadManager } from "@/components/admin/video-upload-manager"
import { Video } from "lucide-react"

// Default example sessions matching the official Moroccan Fiche Pédagogique structure
const DEFAULT_EXAMPLE_SESSIONS: FicheSession[] = [
  {
    "id": "session-1",
    "kind": "seance",
    "title": "la séance 1",
    "duration": "2 h",
    "planification": [
      {
        "etape": "Tissage",
        "apprenant": "- Répondre aux questions\n- Présenter les difficultés\n- Présenter la production de chaque groupe\n- Élaborer la propriété (règle) obtenue",
        "methodologie": "Collectif",
        "enseignant": "- Proposer des activités aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger les activités et expliquer certaines difficultés"
      },
      {
        "etape": "Traces écrites",
        "apprenant": "- Relecture de la règle ou propriété\n- Participation oralement ou par écrit à l'élaboration d'exemples",
        "methodologie": "Individuelle",
        "enseignant": "- Présenter la partie concernée du cours :\n1) Développement :\n- Définition\n- Propriété 1\n- Exemples"
      },
      {
        "etape": "évaluation",
        "apprenant": "- Répondre aux questions de l'exercice\n- Présenter les difficultés\n- Corriger sur tableau l'exercice",
        "methodologie": "Collectif",
        "enseignant": "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants"
      }
    ],
    "tissageEvaluation": "<span class='fiche-red'>Activité :</span> Soient $a$, $b$ et $m$ des nombres réels. Montrer que $m(a+b)=ma+mb$.<br><br><span class='fiche-red'>Application :</span> Développer et réduire $A = 3x(2x+1) + (3x+2)(x+7)$.",
    "cours": "<span class='fiche-red'>1) Développement :</span><br><span class='fiche-green'>Définition :</span> Développer un produit signifie le transformer en une somme algébrique.<br><br><span class='fiche-green'>Propriété 1 : distributivité simple</span><br>$a$, $b$ et $c$ des nombres réels :<br>$$a \\times (b + c) = a \\times b + a \\times c$$<br>$$a \\times (b - c) = a \\times b - a \\times c$$",
    "notes": ""
  },
  {
    "id": "session-exercices",
    "kind": "exercices",
    "title": "Séance d'exercices",
    "duration": "1 h",
    "exercicesRows": [
      {
        "etape": "évaluation",
        "apprenant": "- Échange et comparaison des réponses avec les apprenants\n- Présenter les difficultés\n- Corriger sur tableau les exercices",
        "methodologie": "Collectif",
        "enseignant": "- Proposer une série d'exercices ou des exercices du manuel scolaire :<br>• <span class='fiche-red'>Exercice 1 :</span> Développer et réduire les expressions proposées.<br>- Donner des recommandations aux apprenants"
      }
    ]
  }
]

interface FicheBuilderProps {
  initialData?: PedagogicalSheet
  isEditing?: boolean
  userRole?: string
  helpVideo?: any
}

export function FicheBuilder({ initialData, isEditing = false, userRole, helpVideo }: FicheBuilderProps) {
  const router = useRouter()
  const { data: session } = useSession()
  const [activeTab, setActiveTab] = useState("metadata")
  const [isSaving, setIsSaving] = useState(false)
  const [isJsonValid, setIsJsonValid] = useState(true)
  const [showAiModal, setShowAiModal] = useState(false)
  const [, startTransition] = useTransition()

  // Parse and normalize initial content
  const getInitialSteps = () => {
    if (!initialData?.content) return DEFAULT_EXAMPLE_SESSIONS
    try {
      const parsed = typeof initialData.content === 'string' ? JSON.parse(initialData.content) : initialData.content
      if (!Array.isArray(parsed)) return DEFAULT_EXAMPLE_SESSIONS
      return parsed.map((item: any, idx: number) => ({
        ...item,
        id: item.id || `session-${idx + 1}`,
        title: item.title || item.type || `la séance ${idx + 1}`,
        duration: item.duration || "",
      }))
    } catch {
      return DEFAULT_EXAMPLE_SESSIONS
    }
  }

  const [isExampleContent, setIsExampleContent] = useState(!initialData)

  const [metadata, setMetadata] = useState<Omit<CreateFicheInput, "content">>({
    teacherName: initialData?.teacherName || (session?.user?.name || "Mohamed Nagchi"),
    schoolName: initialData?.schoolName || "Lycée Hassan I",
    gradeLevel: initialData?.gradeLevel || ("LYCEE_TC" as EducationalLevel),
    stream: initialData?.stream || "Tronc Commun Scientifique et Technique (TCSF)",
    subject: (initialData as any)?.subject || "Mathématiques",
    schoolYear: (initialData as any)?.schoolYear || "2025 – 2026",
    textbook: (initialData as any)?.textbook || "Najah",
    semester: initialData?.semester || 1,
    lessonTitle: initialData?.lessonTitle || "Arithmétique dans ℕ",
    duration: initialData?.duration || "7 heures",
    capacities: (initialData as any)?.capacities || "• Utiliser la parité et la décomposition en produit de facteurs premiers pour résoudre des problèmes simples portant sur les entiers naturels.\n• Maîtriser les notions de multiple, diviseur, PGCD et PPMC.\n• Initier l'élève à la démonstration mathématique (disjonction des cas).",
    programContents: (initialData as any)?.programContents || "• Les nombres pairs et les nombres impairs.\n• Multiples d'un nombre, le plus petit multiple commun de deux nombres (PPMC).\n• Diviseurs d'un nombre, le plus grand diviseur commun de deux nombres (PGCD).\n• Nombres premiers, décomposition d'un nombre en produit de facteurs premiers.",
    pedagogicalGuidelines: initialData?.pedagogicalGuidelines || "Introduire progressivement les symboles ∈, ∉, ⊂, ∩, ∪ ; privilégier l'initiation à la démonstration à travers la parité, sans excès de technicité.",
    prerequisites: initialData?.prerequisites || "Opérations dans ℕ ; notion élémentaire de divisibilité ; carré parfait.",
    extensions: initialData?.extensions || "",
    didacticTools: initialData?.didacticTools || "Tableau, craie, manuel scolaire (Najah), fiches d'activités, sites électroniques.",
    bilanSequence: (initialData as any)?.bilanSequence || "",
    difficultiesObserved: (initialData as any)?.difficultiesObserved || "",
    remediationProposed: (initialData as any)?.remediationProposed || "",
    observations: (initialData as any)?.observations || ""
  })

  useEffect(() => {
    if (!initialData && session?.user?.name && !metadata.teacherName) {
      setMetadata(prev => ({ ...prev, teacherName: session.user.name || prev.teacherName }))
    }
  }, [session, initialData, metadata.teacherName])

  const [steps, setSteps] = useState<any[]>(getInitialSteps())

  const handleStepsChange = (newSteps: any[]) => {
    if (isExampleContent) {
      setIsExampleContent(false)
      setSteps(newSteps)
    } else {
      setSteps(newSteps)
    }
  }

  const handleAiGenerated = (result: { metadata: Partial<Omit<CreateFicheInput, "content">>; sessions: any[] }) => {
    setMetadata(prev => ({ ...prev, ...result.metadata }))
    if (result.sessions && result.sessions.length > 0) {
      setSteps(result.sessions)
      setIsExampleContent(false)
    }
    toast.success("Fiche Pédagogique générée et chargée dans l'éditeur !")
  }

  const handleSave = async () => {
    if (activeTab === 'json' && !isJsonValid) {
      toast.error("Le JSON est invalide. Veuillez corriger les erreurs avant d'enregistrer.")
      return
    }

    if (!metadata.teacherName || !metadata.schoolName) {
      toast.error("Veuillez remplir les informations obligatoires (Nom, École)")
      return
    }

    setIsSaving(true)
    try {
      const payload = {
        ...metadata,
        content: steps,
        ...(isEditing && initialData?.id ? { id: initialData.id } : {})
      }

      const response = await fetch('/api/fiches', {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const res = await response.json().catch(() => null)

      if (!response.ok || !res || !res.success) {
        toast.error(res?.error || `Erreur (${response.status}) lors de la sauvegarde`)
        return
      }

      toast.success(isEditing ? "Fiche mise à jour avec succès" : "Fiche créée avec succès")
      router.push("/teacher/fiches")
      router.refresh()
    } catch (error: any) {
      console.error("[handleSave Error]:", error)
      toast.error(error?.message || "Erreur de connexion lors de la sauvegarde")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="container mx-auto py-8 space-y-8 max-w-5xl">
      {/* Help Video Section */}
      {(helpVideo || userRole === 'ADMIN') && (
        <div className="flex flex-col items-center justify-center w-full space-y-4">
          <div className="text-center space-y-1">
            <h3 className="text-sm font-medium text-primary flex items-center justify-center gap-2">
              <Video className="h-4 w-4" />
              Tutoriel Vidéo
            </h3>
            <p className="text-xs text-muted-foreground">
              Regardez cette vidéo pour comprendre comment remplir correctement cette fiche.
            </p>
          </div>

          {helpVideo ? (
            <VideoPlayerTrigger src={helpVideo.url} title={helpVideo.title} />
          ) : userRole === 'ADMIN' ? (
            <div className="w-full max-w-[280px] h-32 flex flex-col items-center justify-center bg-muted/40 rounded-xl border border-dashed border-muted-foreground/25">
              <p className="text-muted-foreground text-xs mb-2">Aucune vidéo d'aide</p>
            </div>
          ) : null}

          {userRole === 'ADMIN' && (
            <VideoUploadManager
              entityType="system-help"
              entityId="fiche-creation-help"
              trigger={
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground text-xs h-8">
                  <Video className="mr-2 h-3 w-3" />
                  {helpVideo ? "Modifier la vidéo d'aide" : "Ajouter une vidéo d'aide"}
                </Button>
              }
              onInsert={() => {
                router.refresh()
                toast.success("Vidéo d'aide mise à jour")
              }}
            />
          )}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/teacher/fiches">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">{isEditing ? "Modifier la Fiche" : "Créer une Fiche Pédagogique"}</h1>
            <p className="text-muted-foreground">
              {isEditing ? "Modifiez les informations et le scénario." : "Saisissez les informations ou utilisez le générateur IA pour transformer votre document."}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => startTransition(() => setShowAiModal(true))}
            variant="outline"
            className="border-primary/40 text-primary hover:bg-primary/5"
          >
            <MathSophosIcon size={18} className="mr-2" />
            Générer avec IA / Document
          </Button>
          <Button onClick={handleSave} disabled={isSaving || (activeTab === 'json' && !isJsonValid)}>
            {isSaving ? "Sauvegarde..." : (
              <>
                <Save className="mr-2 h-4 w-4" />
                {isEditing ? "Mettre à jour" : "Enregistrer"}
              </>
            )}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="metadata"><FileText className="mr-2 h-4 w-4" /> Fiche Technique</TabsTrigger>
          <TabsTrigger value="content"><List className="mr-2 h-4 w-4" /> Scénario (Planification & Gestion)</TabsTrigger>
          <TabsTrigger value="json"><FileJson className="mr-2 h-4 w-4" /> Mode JSON</TabsTrigger>
          <TabsTrigger value="preview"><Eye className="mr-2 h-4 w-4" /> Aperçu PDF</TabsTrigger>
        </TabsList>

        <TabsContent value="metadata" className="mt-6">
          <MetadataForm data={metadata} onChange={setMetadata} onNext={() => setActiveTab("content")} />
        </TabsContent>

        <TabsContent value="content" className="mt-6">
          <ContentEntryForm
            steps={steps}
            setSteps={handleStepsChange}
            metadata={metadata}
          />
        </TabsContent>

        <TabsContent value="json" className="mt-6">
          <FicheJsonEditor
            steps={steps}
            onStepsChange={handleStepsChange}
            onValidityChange={setIsJsonValid}
          />
        </TabsContent>

        <TabsContent value="preview" className="mt-6">
          <FichePreview metadata={metadata} steps={steps} />
        </TabsContent>
      </Tabs>

      <AiGeneratorModal
        open={showAiModal}
        onOpenChange={setShowAiModal}
        onGenerated={handleAiGenerated}
        metadata={metadata}
      />
    </div>
  )
}
