"use client";

import { useState, useEffect } from "react";
import {
  CreateFicheInput,
  FichePlanificationStep,
  FicheSession,
} from "@/actions/fiches";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TiptapEditor } from "@/components/admin/tiptap-editor";
import { LatexHelper } from "./latex-helper";
import { MathSophosIcon } from "@/components/ui/math-sophos-logo";
import {
  Trash2,
  MoveUp,
  MoveDown,
  Plus,
  Edit,
  Save,
  FileSpreadsheet,
} from "lucide-react";
import { AiGeneratorModal } from "./ai-generator-modal";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { FicheContentRenderer } from "./fiche-content-renderer";

interface ContentEntryFormProps {
  steps: any[];
  setSteps: (steps: any[]) => void;
  metadata: Omit<CreateFicheInput, "content">;
}

const DEFAULT_PLANIFICATION: FichePlanificationStep[] = [
  {
    etape: "Tissage",
    apprenant:
      "- Répondre aux questions\n- Présenter les difficultés\n- Présenter la production de chaque groupe\n- Élaborer la propriété (règle) obtenue",
    methodologie: "Collectif",
    enseignant:
      "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
  },
  {
    etape: "Traces écrites",
    apprenant:
      "- Relecture de la règle ou propriété (les propriétés)\n- Participation oralement ou par écrit à l'élaboration d'exemples",
    methodologie: "Individuelle",
    enseignant: "- Présenter la partie concernée du cours",
  },
  {
    etape: "évaluation",
    apprenant:
      "- Répondre aux questions de l'exercice\n- Présenter les difficultés\n- Présenter la production de chaque groupe\n- Corriger sur tableau l'exercice",
    methodologie: "Collectif",
    enseignant:
      "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
  },
];

export function ContentEntryForm({
  steps,
  setSteps,
  metadata,
}: ContentEntryFormProps) {
  const [currentKind, setCurrentKind] = useState<"seance" | "exercices">(
    "seance"
  );
  const [currentTitle, setCurrentTitle] = useState("");
  const [currentDuration, setCurrentDuration] = useState("");
  const [currentTissageEval, setCurrentTissageEval] = useState("");
  const [currentCours, setCurrentCours] = useState("");
  const [currentNotes, setCurrentNotes] = useState("");
  const [currentPlanif, setCurrentPlanif] = useState<FichePlanificationStep[]>(
    DEFAULT_PLANIFICATION
  );
  const [currentExEnseignant, setCurrentExEnseignant] = useState("");
  const [currentExApprenant, setCurrentExApprenant] = useState(
    "- Échange et comparaison des réponses avec les apprenants\n- Présenter les difficultés\n- Corriger sur tableau les exercices"
  );

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAiModal, setShowAiModal] = useState(false);
  const [tempId, setTempId] = useState("");

  useEffect(() => {
    setTempId(crypto.randomUUID());
  }, []);

  const normalizeSession = (item: any, idx: number): FicheSession => {
    const isModern =
      item.kind === "exercices" ||
      item.kind === "seance" ||
      Array.isArray(item.planification) ||
      Array.isArray(item.exercicesRows) ||
      item.tissageEvaluation !== undefined ||
      item.cours !== undefined;

    if (isModern) {
      return {
        ...item,
        id: item.id || `session-${idx + 1}`,
        kind: item.kind === "exercices" ? "exercices" : "seance",
        title: item.title || `la séance ${idx + 1}`,
        duration: item.duration || "",
        planification: Array.isArray(item.planification)
          ? item.planification
          : DEFAULT_PLANIFICATION,
        tissageEvaluation: item.tissageEvaluation || "",
        cours: item.cours || "",
        notes: item.notes || "",
        exercicesRows: Array.isArray(item.exercicesRows)
          ? item.exercicesRows
          : [],
      };
    }

    // Map legacy 4-col to modern structure cleanly on edit
    return {
      id: item.id || `session-${idx + 1}`,
      kind: "seance",
      title: item.title || item.type || `la séance ${idx + 1}`,
      duration: item.duration || "",
      planification: DEFAULT_PLANIFICATION,
      tissageEvaluation: [item.demarche, item.evaluation]
        .filter(Boolean)
        .join("<br><br>"),
      cours: item.traceEcrite || item.content || "",
      notes: "",
    };
  };

  const normalizedSteps: FicheSession[] = steps.map((s, idx) =>
    normalizeSession(s, idx)
  );

  const resetForm = () => {
    setCurrentKind("seance");
    setCurrentTitle("");
    setCurrentDuration("");
    setCurrentTissageEval("");
    setCurrentCours("");
    setCurrentNotes("");
    setCurrentPlanif(DEFAULT_PLANIFICATION);
    setCurrentExEnseignant("");
    setCurrentExApprenant(
      "- Échange et comparaison des réponses avec les apprenants\n- Présenter les difficultés\n- Corriger sur tableau les exercices"
    );
    setTempId(crypto.randomUUID());
  };

  const handleAddSession = () => {
    if (
      currentKind === "seance" &&
      !currentTitle.trim() &&
      !currentCours.trim() &&
      !currentTissageEval.trim()
    ) {
      toast.warning(
        "Veuillez remplir au moins le titre ou le contenu de la séance"
      );
      return;
    }

    const sessionNum = steps.length + 1;
    const newSession: FicheSession =
      currentKind === "exercices"
        ? {
            id: editingId || tempId || crypto.randomUUID(),
            kind: "exercices",
            title: currentTitle.trim() || "Séance d'exercices",
            duration: currentDuration.trim(),
            exercicesRows: [
              {
                etape: "évaluation",
                apprenant: currentExApprenant,
                methodologie: "Collectif",
                enseignant: currentExEnseignant,
              },
            ],
          }
        : {
            id: editingId || tempId || crypto.randomUUID(),
            kind: "seance",
            title: currentTitle.trim() || `la séance ${sessionNum}`,
            duration: currentDuration.trim(),
            planification: currentPlanif,
            tissageEvaluation: currentTissageEval,
            cours: currentCours,
            notes: currentNotes,
          };

    if (editingId) {
      setSteps(
        normalizedSteps.map((s) => (s.id === editingId ? newSession : s))
      );
      toast.success("Séance mise à jour");
      setEditingId(null);
    } else {
      setSteps([...normalizedSteps, newSession]);
      toast.success("Séance ajoutée au scénario");
    }

    resetForm();
  };

  const handleEditSession = (session: FicheSession) => {
    setCurrentKind(session.kind === "exercices" ? "exercices" : "seance");
    setCurrentTitle(session.title);
    setCurrentDuration(session.duration || "");
    setCurrentTissageEval(session.tissageEvaluation || "");
    setCurrentCours(session.cours || "");
    setCurrentNotes(session.notes || "");
    setCurrentPlanif(
      session.planification && session.planification.length > 0
        ? session.planification
        : DEFAULT_PLANIFICATION
    );
    if (session.exercicesRows && session.exercicesRows.length > 0) {
      setCurrentExApprenant(session.exercicesRows[0].apprenant || "");
      setCurrentExEnseignant(session.exercicesRows[0].enseignant || "");
    }
    setEditingId(session.id);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    resetForm();
  };

  const handleDeleteSession = (id: string) => {
    setSteps(normalizedSteps.filter((s) => s.id !== id));
    if (editingId === id) handleCancelEdit();
  };

  const handleMoveSession = (index: number, direction: "up" | "down") => {
    const newSteps = [...normalizedSteps];
    if (direction === "up" && index > 0) {
      [newSteps[index], newSteps[index - 1]] = [
        newSteps[index - 1],
        newSteps[index],
      ];
    } else if (direction === "down" && index < newSteps.length - 1) {
      [newSteps[index], newSteps[index + 1]] = [
        newSteps[index + 1],
        newSteps[index],
      ];
    }
    setSteps(newSteps);
  };

  const handleAiGenerated = (result: {
    metadata: Partial<Omit<CreateFicheInput, "content">>;
    sessions: any[];
  }) => {
    if (result.sessions && result.sessions.length > 0) {
      setSteps([...normalizedSteps, ...result.sessions]);
    }
    setShowAiModal(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card
          className={`border-2 ${
            editingId
              ? "border-amber-500/50 shadow-lg shadow-amber-500/10"
              : "border-primary/20"
          }`}
        >
          <CardHeader
            className={`${
              editingId ? "bg-amber-500/10" : "bg-primary/5"
            } pb-3 transition-colors`}
          >
            <CardTitle className="flex justify-between items-center text-lg">
              <span className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-primary" />
                {editingId ? (
                  <span className="text-amber-700">
                    Modification de la séance
                  </span>
                ) : (
                  <span>Nouvelle Séance (Planification & Gestion)</span>
                )}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAiModal(true)}
                className="gap-2 border-primary/30 text-primary hover:bg-primary/10"
              >
                <MathSophosIcon size={16} />
                Générer avec IA
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label className="font-semibold text-primary">Type</Label>
                <Select
                  value={currentKind}
                  onValueChange={(v) =>
                    setCurrentKind(v === "exercices" ? "exercices" : "seance")
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="seance">Séance de cours</SelectItem>
                    <SelectItem value="exercices">
                      Séance d&apos;exercices
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label className="font-semibold text-primary">
                  Titre de la Séance *
                </Label>
                <Input
                  value={currentTitle}
                  onChange={(e) => setCurrentTitle(e.target.value)}
                  placeholder={
                    currentKind === "exercices"
                      ? "Séance d'exercices"
                      : "Ex: la séance 1"
                  }
                />
              </div>
              <div className="space-y-2">
                <Label className="font-semibold text-primary">Durée</Label>
                <Input
                  value={currentDuration}
                  onChange={(e) => setCurrentDuration(e.target.value)}
                  placeholder="Ex: 1 h 30"
                />
              </div>
            </div>

            {currentKind === "seance" ? (
              <>
                <div className="space-y-2">
                  <Label className="font-semibold text-[#1B3A5C]">
                    Tissage et évaluation (Activités & Applications)
                  </Label>
                  <TiptapEditor
                    content={currentTissageEval}
                    onChange={setCurrentTissageEval}
                    uploaderContext={{
                      entityId: editingId || tempId || "temp",
                      entityType: "lesson",
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold text-[#1B3A5C]">
                    Cours (Trace écrite : Définitions, Propriétés, Théorèmes,
                    Exemples)
                  </Label>
                  <TiptapEditor
                    content={currentCours}
                    onChange={setCurrentCours}
                    uploaderContext={{
                      entityId: editingId || tempId || "temp",
                      entityType: "lesson",
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold text-[#1B3A5C]">Notes</Label>
                  <Textarea
                    value={currentNotes}
                    onChange={(e) => setCurrentNotes(e.target.value)}
                    placeholder="Notes pédagogiques optionnelles..."
                    className="h-16 font-mono text-xs"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <Label className="font-semibold text-[#1B3A5C]">
                    Ce que fait l&apos;apprenant
                  </Label>
                  <Textarea
                    value={currentExApprenant}
                    onChange={(e) => setCurrentExApprenant(e.target.value)}
                    className="h-24 text-xs"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-semibold text-[#1B3A5C]">
                    Ce que fait l&apos;enseignant (Série d&apos;exercices)
                  </Label>
                  <TiptapEditor
                    content={currentExEnseignant}
                    onChange={setCurrentExEnseignant}
                    uploaderContext={{
                      entityId: editingId || tempId || "temp",
                      entityType: "lesson",
                    }}
                  />
                </div>
              </>
            )}

            <div className="flex gap-2 pt-2">
              {editingId && (
                <Button
                  variant="outline"
                  onClick={handleCancelEdit}
                  size="lg"
                  className="flex-1 border-amber-500/20 hover:bg-amber-500/10 text-amber-600 dark:text-amber-400"
                >
                  Annuler
                </Button>
              )}
              <Button
                onClick={handleAddSession}
                className={`flex-[2] ${
                  editingId ? "bg-amber-600 hover:bg-amber-700" : ""
                }`}
                size="lg"
              >
                {editingId ? (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Mettre à jour la séance
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter cette séance au plan
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            Séances de la séquence{" "}
            <Badge variant="secondary">{normalizedSteps.length}</Badge>
          </h3>
          {normalizedSteps.length === 0 && (
            <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
              Aucune séance enregistrée. Remplissez le formulaire ci-dessus pour
              ajouter votre première séance.
            </div>
          )}
          <div className="space-y-4">
            {normalizedSteps.map((session, idx) => (
              <Card
                key={session.id}
                className={`group hover:border-primary/50 transition-all ${
                  editingId === session.id
                    ? "border-amber-400 bg-amber-500/10 ring-2 ring-amber-500/20"
                    : ""
                }`}
              >
                <CardContent className="p-4 space-y-3">
                  <div className="flex justify-between items-start border-b pb-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#1B3A5C] text-white">
                        {session.kind === "exercices"
                          ? "Exercices"
                          : `Séance ${idx + 1}`}
                      </Badge>
                      <h4 className="font-bold text-base text-[#1B3A5C]">
                        <FicheContentRenderer content={session.title} />
                      </h4>
                      {session.duration && (
                        <span className="text-xs text-muted-foreground font-medium">
                          ({session.duration})
                        </span>
                      )}
                    </div>
                    <div className="flex bg-card border rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-gray-400 hover:text-blue-600"
                        onClick={() => handleMoveSession(idx, "up")}
                        disabled={idx === 0}
                      >
                        <MoveUp className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-gray-400 hover:text-blue-600"
                        onClick={() => handleMoveSession(idx, "down")}
                        disabled={idx === normalizedSteps.length - 1}
                      >
                        <MoveDown className="h-4 w-4" />
                      </Button>
                      <div className="w-px bg-gray-200 mx-1 my-2"></div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-gray-400 hover:text-amber-600"
                        onClick={() => handleEditSession(session)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-400 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDeleteSession(session.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {session.kind === "exercices" ? (
                    <div className="text-xs bg-muted/30 p-3 rounded-md border">
                      <span className="font-bold text-[#1B3A5C] block mb-1">
                        Exercices proposés :
                      </span>
                      <FicheContentRenderer
                        content={
                          session.exercicesRows?.[0]?.enseignant ||
                          "<span class='text-gray-400 italic'>Vide</span>"
                        }
                      />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-muted/30 p-3 rounded-md border">
                      <div>
                        <span className="font-bold text-[#1B3A5C] block mb-1">
                          Tissage et évaluation :
                        </span>
                        <FicheContentRenderer
                          content={
                            session.tissageEvaluation ||
                            "<span class='text-gray-400 italic'>Vide</span>"
                          }
                        />
                      </div>
                      <div>
                        <span className="font-bold text-[#1B3A5C] block mb-1">
                          Cours (Trace écrite) :
                        </span>
                        <FicheContentRenderer
                          content={
                            session.cours ||
                            "<span class='text-gray-400 italic'>Vide</span>"
                          }
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="hidden lg:block space-y-4">
        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
          Aide LaTeX
        </h4>
        <div className="sticky top-6">
          <LatexHelper />
        </div>
      </div>

      <AiGeneratorModal
        open={showAiModal}
        onOpenChange={setShowAiModal}
        onGenerated={handleAiGenerated}
        metadata={metadata}
      />
    </div>
  );
}
