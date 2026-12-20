import { getClassroom, getClassroomPublicPreview } from "@/actions/classroom";
import { ClassroomNav } from "@/components/classroom/classroom-nav";
import { PeopleList } from "@/components/classroom/people-list";
import { JoinClassroomCard } from "@/components/classroom/join-classroom-card";
import { Separator } from "@/components/ui/separator";
import { notFound } from "next/navigation";

interface PeoplePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PeoplePage(props: PeoplePageProps) {
  const params = await props.params;
  const classroom = await getClassroom(params.id);

  if (!classroom) {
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

  const isTeacher = classroom.currentUserRole === "TEACHER";
  const teachers = classroom.members.filter((m) => m.role === "TEACHER");
  const students = classroom.members.filter((m) => m.role === "STUDENT");

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 pt-6">
      <ClassroomNav classroomId={classroom.id} />

      <div className="space-y-10 max-w-3xl mx-auto pb-12">
        <section>
          <div className="flex items-center justify-between mb-3 px-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400">
              Enseignants
            </h2>
            <span className="text-sm text-muted-foreground font-medium">
              {teachers.length}
            </span>
          </div>
          <Separator className="bg-indigo-600/70 dark:bg-indigo-400/70 mb-4 h-0.5" />
          <PeopleList
            classroomId={classroom.id}
            ownerId={classroom.ownerId}
            isTeacher={false}
            members={teachers}
          />
        </section>

        <section>
          <div className="flex items-center justify-between mb-3 px-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400">
              Élèves
            </h2>
            <span className="text-sm text-muted-foreground font-medium">
              {students.length} élève{students.length > 1 ? "s" : ""}
            </span>
          </div>
          <Separator className="bg-indigo-600/70 dark:bg-indigo-400/70 mb-4 h-0.5" />
          <PeopleList
            classroomId={classroom.id}
            ownerId={classroom.ownerId}
            isTeacher={isTeacher}
            members={students}
            emptyMessage={`Aucun élève inscrit pour le moment. Partagez le code « ${classroom.code} » pour les inviter.`}
          />
        </section>
      </div>
    </div>
  );
}
