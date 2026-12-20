import { auth } from "@/auth";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getClassroomPublicPreview } from "@/actions/classroom";
import { JoinClassroomCard } from "@/components/classroom/join-classroom-card";
import { AssignmentList } from "@/components/classroom/assignments/assignment-list";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { ClassroomNav } from "@/components/classroom/classroom-nav";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function AssignmentsIndexPage(props: PageProps) {
  const params = await props.params;
  const session = await auth();

  const classroom = session?.user?.id
    ? await db.classroom.findUnique({
        where: { id: params.id },
        include: {
          members: {
            where: { userId: session.user.id },
          },
          assignments: {
            orderBy: { createdAt: "desc" },
          },
        },
      })
    : null;

  if (!classroom || !classroom.members.length) {
    const preview = await getClassroomPublicPreview(params.id);
    if (!preview) notFound();
    return (
      <JoinClassroomCard
        classroom={preview}
        isAuthenticated={preview.isAuthenticated}
        target="stream"
      />
    );
  }

  const isTeacher = classroom.members[0].role === "TEACHER";

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Travaux & Devoirs</h1>
          <p className="text-muted-foreground">Devoirs et évaluations pour {classroom.name}</p>
        </div>
        {isTeacher && (
          <Link href={`/classrooms/${classroom.id}/assignments/create`}>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nouveau devoir
            </Button>
          </Link>
        )}
      </div>

      <ClassroomNav classroomId={classroom.id} />

      <AssignmentList assignments={classroom.assignments} classroomId={classroom.id} />
    </div>
  );
}
