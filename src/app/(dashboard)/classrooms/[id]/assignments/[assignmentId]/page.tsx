import { auth } from "@/auth";
import { notFound, redirect } from "next/navigation";
import { getAssignment, getAssignmentSubmissions } from "@/actions/classroom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SubmissionForm } from "@/components/classroom/assignments/submission-form";
import { GradingDialog } from "@/components/classroom/assignments/grading-view";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Calendar } from "lucide-react";
import Link from "next/link";
import { MathText } from "@/components/classroom/math-text";

interface PageProps {
  params: Promise<{
    id: string;
    assignmentId: string;
  }>;
}

export default async function AssignmentPage(props: PageProps) {
  const params = await props.params;
  const session = await auth();
  if (!session?.user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/classrooms/${params.id}/assignments/${params.assignmentId}`)}`);
  }

  const assignment = await getAssignment(params.assignmentId);
  if (!assignment) notFound();

  const isTeacher = assignment.currentUserRole === "TEACHER";
  const maxPoints = assignment.points ?? 20;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Link href={`/classrooms/${params.id}/assignments`} className="text-sm hover:underline text-muted-foreground">
            &larr; Retour aux travaux
          </Link>
          {isTeacher && <Badge variant="outline">Vue Enseignant</Badge>}
        </div>

        <div>
          <h1 className="text-3xl font-bold">{assignment.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-2">
            {assignment.dueDate && (
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                À rendre le {format(new Date(assignment.dueDate), "d MMMM yyyy 'à' HH:mm", { locale: fr })}
              </span>
            )}
            <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-xs font-semibold">
              {maxPoints} points
            </Badge>
          </div>
        </div>

        <Card className="bg-zinc-50 dark:bg-zinc-900 border-dashed">
          <CardContent className="pt-6 text-sm leading-relaxed whitespace-pre-line">
            {assignment.description ? (
              <MathText text={assignment.description} />
            ) : (
              <span className="italic text-muted-foreground">Aucune consigne précisée.</span>
            )}
          </CardContent>
        </Card>
      </div>

      <Separator />

      {isTeacher ? (
        <TeacherView assignmentId={assignment.id} maxPoints={maxPoints} />
      ) : (
        <div className="max-w-xl">
          <SubmissionForm
            assignmentId={assignment.id}
            maxPoints={maxPoints}
            existingSubmission={assignment.currentUserSubmission}
          />
        </div>
      )}
    </div>
  );
}

async function TeacherView({
  assignmentId,
  maxPoints,
}: {
  assignmentId: string;
  maxPoints: number;
}) {
  const submissions = await getAssignmentSubmissions(assignmentId);
  const total = submissions.length;
  const graded = submissions.filter((s) => s.status === "GRADED").length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Rendus des élèves</h2>
        <div className="text-sm text-muted-foreground">
          {graded} / {total} corrigé{graded > 1 ? "s" : ""}
        </div>
      </div>

      <div className="grid gap-4">
        {submissions.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              Aucun rendu reçu pour le moment.
            </CardContent>
          </Card>
        ) : (
          submissions.map((sub) => (
            <div key={sub.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border rounded-xl bg-card">
              <div className="flex items-start gap-3 min-w-0">
                <Avatar>
                  <AvatarImage src={sub.student.image || ""} />
                  <AvatarFallback>{sub.student.name?.[0]?.toUpperCase() || "?"}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="font-medium">{sub.student.name || "Élève"}</div>
                  <div className="text-xs text-muted-foreground">
                    Rendu le {format(new Date(sub.submittedAt), "d MMM yyyy 'à' HH:mm", { locale: fr })}
                  </div>
                  {sub.content && (
                    <div className="mt-2 text-sm bg-muted/60 p-2.5 rounded-lg max-w-lg break-words whitespace-pre-wrap">
                      {sub.content}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {sub.status === "GRADED" && (
                  <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30">
                    {sub.grade}/{maxPoints}
                  </Badge>
                )}
                <GradingDialog
                  submissionId={sub.id}
                  studentName={sub.student.name || "Élève"}
                  maxPoints={maxPoints}
                  currentGrade={sub.grade}
                  currentFeedback={sub.feedback}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
