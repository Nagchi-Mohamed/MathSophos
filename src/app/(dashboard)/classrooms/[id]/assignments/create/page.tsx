"use client";

import { useTransition } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createAssignment } from "@/actions/classroom";
import { toast } from "sonner";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function CreateAssignmentPage() {
  const params = useParams();
  const classroomId = params.id as string;

  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  async function onSubmit(formData: FormData) {
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const pointsStr = formData.get("points") as string;
    const dueDateStr = formData.get("dueDate") as string;

    const points = pointsStr ? parseInt(pointsStr, 10) : 20;
    const dueDate = dueDateStr ? new Date(dueDateStr) : undefined;

    startTransition(async () => {
      try {
        await createAssignment(classroomId, {
          title,
          description,
          points,
          dueDate,
        });
        toast.success("Devoir créé avec succès !");
        router.push(`/classrooms/${classroomId}/assignments`);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Échec de la création du devoir");
      }
    });
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <Link
        href={`/classrooms/${classroomId}/assignments`}
        className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
      >
        <ChevronLeft className="w-4 h-4 mr-1" /> Retour aux travaux
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Créer un devoir</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">Titre</Label>
              <Input id="title" name="title" required placeholder="Ex : Série d'exercices — Dérivation" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Consignes</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Décrivez le travail demandé (formules LaTeX $...$ supportées)..."
                className="min-h-[150px]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="points">Barème (points)</Label>
                <Input id="points" name="points" type="number" min={0} defaultValue={20} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dueDate">Date limite</Label>
                <Input id="dueDate" name="dueDate" type="datetime-local" />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Création..." : "Publier le devoir"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
