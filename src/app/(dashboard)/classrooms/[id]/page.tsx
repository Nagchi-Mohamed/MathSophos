import { getClassroom, getClassroomPublicPreview } from "@/actions/classroom";
import { AnnouncementComposer } from "@/components/classroom/announcement-composer";
import { StreamFeed } from "@/components/classroom/stream-feed";
import { JoinClassroomCard } from "@/components/classroom/join-classroom-card";
import { auth } from "@/auth";
import { notFound } from "next/navigation";
import { ClassroomNav } from "@/components/classroom/classroom-nav";
import { ClassroomHeader } from "@/components/classroom/classroom-header";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Video, ArrowRight } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface ClassroomPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ClassroomStreamPage(props: ClassroomPageProps) {
  const params = await props.params;
  const session = await auth();

  const classroom = session?.user?.id ? await getClassroom(params.id) : null;

  if (!classroom) {
    const preview = await getClassroomPublicPreview(params.id);
    if (!preview) {
      return notFound();
    }
    return (
      <JoinClassroomCard
        classroom={preview}
        isAuthenticated={preview.isAuthenticated}
        target="stream"
      />
    );
  }

  const isTeacher = classroom.currentUserRole === "TEACHER";

  return (
    <div className="flex-1 space-y-6 pt-6 px-4 md:px-8 max-w-5xl mx-auto">
      <ClassroomHeader classroom={classroom} />

      <ClassroomNav classroomId={classroom.id} />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar Info */}
        <div className="hidden md:block space-y-4">
          <Card className="border-l-4 border-l-indigo-500 shadow-md">
            <CardContent className="p-5">
              <div className="text-xs font-bold mb-2 text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-indigo-500" />
                Code de la classe
              </div>
              <div className="flex items-center justify-center bg-zinc-50 dark:bg-zinc-900/60 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <div className="text-2xl font-mono font-bold text-indigo-600 dark:text-indigo-400 select-all tracking-widest">
                  {classroom.code}
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                Partagez ce code ou le lien d&apos;invitation pour rejoindre la classe.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardContent className="p-5 space-y-3">
              <h3 className="font-bold text-sm flex items-center justify-between">
                <span>Travaux à venir</span>
                <Link
                  href={`/classrooms/${classroom.id}/assignments`}
                  className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Tout voir
                </Link>
              </h3>

              {classroom.assignments.length === 0 ? (
                <div className="py-4 text-center">
                  <p className="text-xs text-muted-foreground italic">
                    Aucun devoir prévu pour le moment.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {classroom.assignments.map((a) => (
                    <li key={a.id}>
                      <Link
                        href={`/classrooms/${classroom.id}/assignments/${a.id}`}
                        className="block p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 border border-zinc-200/70 dark:border-zinc-800 transition-colors"
                      >
                        <p className="text-xs font-semibold text-foreground truncate">{a.title}</p>
                        {a.dueDate && (
                          <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-1">
                            <Calendar className="h-3 w-3" />
                            {format(new Date(a.dueDate), "d MMM yyyy", { locale: fr })}
                          </p>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              <Link
                href={`/classrooms/${classroom.id}/live`}
                className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/50 rounded-xl transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <Video className="h-3.5 w-3.5" />
                  Ouvrir le Direct HD
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Main Feed */}
        <div className="md:col-span-3 pb-12">
          <AnnouncementComposer classroomId={classroom.id} />
          <StreamFeed
            announcements={classroom.announcements}
            currentUserId={session!.user.id!}
            isTeacher={isTeacher}
          />
        </div>
      </div>
    </div>
  );
}
