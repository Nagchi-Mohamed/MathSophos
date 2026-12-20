import { auth } from "@/auth";
import { notFound, redirect } from "next/navigation";
import { getClassroom } from "@/actions/classroom";
import { ClassroomSettingsForm } from "@/components/classroom/settings-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface SettingsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ClassroomSettingsPage(props: SettingsPageProps) {
  const params = await props.params;
  const session = await auth();

  if (!session?.user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/classrooms/${params.id}/settings`)}`);
  }

  const classroom = await getClassroom(params.id);

  if (!classroom) {
    notFound();
  }

  if (classroom.currentUserRole !== "TEACHER") {
    redirect(`/classrooms/${params.id}`);
  }

  return (
    <div className="flex-1 space-y-6 pt-6 px-4 md:px-8 max-w-4xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-2">
        <Link href={`/classrooms/${params.id}`}>
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Paramètres de la classe</h1>
          <p className="text-muted-foreground">Gérez les détails, le code d'accès et les membres de votre classe.</p>
        </div>
      </div>

      <ClassroomSettingsForm
        classroom={{
          id: classroom.id,
          name: classroom.name,
          section: classroom.section,
          subject: classroom.subject,
          description: classroom.description,
          code: classroom.code,
        }}
        isOwner={classroom.ownerId === session.user.id}
      />
    </div>
  );
}
