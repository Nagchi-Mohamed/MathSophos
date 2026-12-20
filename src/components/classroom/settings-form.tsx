"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Copy, Check, RefreshCw, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  updateClassroom,
  regenerateClassroomCode,
  deleteClassroom,
} from "@/actions/classroom";

interface ClassroomSettingsFormProps {
  classroom: {
    id: string;
    name: string;
    section: string | null;
    subject: string | null;
    description: string | null;
    code: string;
  };
  isOwner: boolean;
}

export function ClassroomSettingsForm({ classroom, isOwner }: ClassroomSettingsFormProps) {
  const router = useRouter();
  const [name, setName] = useState(classroom.name);
  const [section, setSection] = useState(classroom.section || "");
  const [subject, setSubject] = useState(classroom.subject || "");
  const [description, setDescription] = useState(classroom.description || "");
  const [code, setCode] = useState(classroom.code);
  const [copied, setCopied] = useState(false);

  const [isSaving, startSaving] = useTransition();
  const [isRegen, startRegen] = useTransition();
  const [isDeleting, startDeleting] = useTransition();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    startSaving(async () => {
      try {
        await updateClassroom(classroom.id, { name, section, subject, description });
        toast.success("Paramètres enregistrés !");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Échec de la mise à jour.");
      }
    });
  };

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Code copié !");
    setTimeout(() => setCopied(false), 1800);
  };

  const handleRegenerateCode = () => {
    startRegen(async () => {
      try {
        const res = await regenerateClassroomCode(classroom.id);
        setCode(res.code);
        toast.success(`Nouveau code généré : ${res.code}`);
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Échec de la régénération.");
      }
    });
  };

  const handleDelete = () => {
    startDeleting(async () => {
      try {
        await deleteClassroom(classroom.id);
        toast.success("Classe supprimée.");
        router.push("/classrooms");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Échec de la suppression.");
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Informations générales</CardTitle>
          <CardDescription>Mettez à jour les détails de votre classe.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nom de la classe</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="section">Section / Groupe</Label>
                <Input
                  id="section"
                  value={section}
                  onChange={(e) => setSection(e.target.value)}
                  placeholder="Ex : Groupe A"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="subject">Matière</Label>
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Mathématiques"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Présentation de la classe, objectifs du trimestre..."
                rows={3}
              />
            </div>
            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={isSaving} className="gap-2">
                <Save className="h-4 w-4" />
                {isSaving ? "Enregistrement..." : "Enregistrer les modifications"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Code d'invitation</CardTitle>
          <CardDescription>
            Les élèves utilisent ce code pour rejoindre la classe. Régénérez-le si nécessaire.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-between gap-4">
          <code className="px-4 py-2 rounded-xl bg-muted font-mono text-2xl font-bold tracking-widest text-indigo-600 dark:text-indigo-400">
            {code}
          </code>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => void handleCopyCode()} className="gap-2">
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              Copier
            </Button>
            <Button
              variant="outline"
              onClick={handleRegenerateCode}
              disabled={isRegen}
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isRegen ? "animate-spin" : ""}`} />
              Régénérer
            </Button>
          </div>
        </CardContent>
      </Card>

      {isOwner && (
        <Card className="border-red-200 dark:border-red-900">
          <CardHeader>
            <CardTitle className="text-red-600 dark:text-red-400">Zone de danger</CardTitle>
            <CardDescription>Cette action est définitive et irréversible.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-red-100 dark:border-red-900/50 rounded-xl bg-red-50 dark:bg-red-900/10">
              <div>
                <h4 className="font-semibold text-red-700 dark:text-red-400">Supprimer la classe</h4>
                <p className="text-sm text-red-600/80 dark:text-red-400/70">
                  Supprime définitivement la classe, les annonces, les devoirs et les notes.
                </p>
              </div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="gap-2 shrink-0">
                    <Trash2 className="h-4 w-4" />
                    Supprimer
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
                    <AlertDialogDescription>
                      La classe <strong>{classroom.name}</strong> et toutes ses données seront définitivement supprimées.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleDelete}
                      disabled={isDeleting}
                      className="bg-red-600 hover:bg-red-700 text-white"
                    >
                      {isDeleting ? "Suppression..." : "Supprimer définitivement"}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
