"use client";

import { useTransition, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { gradeSubmission } from "@/actions/classroom";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface GradingDialogProps {
  submissionId: string;
  studentName: string;
  maxPoints?: number;
  currentGrade?: number | null;
  currentFeedback?: string | null;
}

export function GradingDialog({
  submissionId,
  studentName,
  maxPoints = 20,
  currentGrade,
  currentFeedback,
}: GradingDialogProps) {
  const [open, setOpen] = useState(false);
  const [grade, setGrade] = useState(currentGrade?.toString() || "");
  const [feedback, setFeedback] = useState(currentFeedback || "");
  const [isPending, startTransition] = useTransition();

  const handleGrade = () => {
    const numeric = Number(grade);
    if (!Number.isFinite(numeric) || numeric < 0 || numeric > maxPoints) {
      toast.error(`La note doit être comprise entre 0 et ${maxPoints}.`);
      return;
    }
    startTransition(async () => {
      try {
        await gradeSubmission(submissionId, numeric, feedback);
        toast.success("Note enregistrée !");
        setOpen(false);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Échec de l'enregistrement");
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant={currentGrade !== null && currentGrade !== undefined ? "outline" : "default"}>
          {currentGrade !== null && currentGrade !== undefined ? "Modifier la note" : "Noter"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Évaluer le rendu</DialogTitle>
          <DialogDescription>
            Correction du travail de {studentName}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label className="text-right text-sm font-medium">Note (/{maxPoints})</label>
            <Input
              type="number"
              min={0}
              max={maxPoints}
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label className="text-right text-sm font-medium">Remarque</label>
            <Textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="col-span-3"
              placeholder="Excellent travail !"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleGrade} disabled={isPending}>
            {isPending ? "Enregistrement..." : "Enregistrer la note"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
