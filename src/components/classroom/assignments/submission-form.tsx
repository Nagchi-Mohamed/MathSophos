"use client";

import { useTransition, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { submitAssignment } from "@/actions/classroom";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";

interface SubmissionFormProps {
  assignmentId: string;
  maxPoints?: number;
  existingSubmission: {
    content: string | null;
    status: string;
    grade: number | null;
    feedback: string | null;
  } | null;
}

export function SubmissionForm({
  assignmentId,
  maxPoints = 20,
  existingSubmission,
}: SubmissionFormProps) {
  const [content, setContent] = useState(existingSubmission?.content || "");
  const [isPending, startTransition] = useTransition();

  const isGraded = existingSubmission?.status === "GRADED";
  const isSubmitted = existingSubmission?.status === "SUBMITTED" || isGraded;

  const handleSubmit = () => {
    if (!content.trim()) {
      toast.error("Veuillez saisir votre réponse avant de rendre le devoir.");
      return;
    }
    startTransition(async () => {
      try {
        await submitAssignment(assignmentId, content);
        toast.success("Devoir rendu avec succès !");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Échec de l'envoi du devoir");
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center gap-2">
          <CardTitle>Votre travail</CardTitle>
          {isSubmitted && (
            <Badge variant={isGraded ? "default" : "secondary"}>
              {isGraded ? `Noté : ${existingSubmission.grade}/${maxPoints}` : "Rendu"}
            </Badge>
          )}
        </div>
        {isGraded && existingSubmission.feedback && (
          <div className="mt-2 p-3 bg-muted rounded-xl text-sm">
            <span className="font-semibold">Remarque du professeur :</span>{" "}
            {existingSubmission.feedback}
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Saisissez votre réponse ou collez un lien vers votre travail..."
          className="min-h-[150px]"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isPending || isGraded}
        />

        <div className="flex justify-end">
          {isGraded ? (
            <Button disabled variant="outline" className="w-full sm:w-auto">
              <CheckCircle className="w-4 h-4 mr-2" />
              Corrigé
            </Button>
          ) : isSubmitted ? (
            <Button onClick={handleSubmit} disabled={isPending} variant="secondary" className="w-full sm:w-auto">
              {isPending ? "Mise à jour..." : "Renvoyer la réponse"}
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isPending} className="w-full sm:w-auto">
              {isPending ? "Envoi..." : "Rendre le devoir"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
