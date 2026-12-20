import { getClassroomPublicPreview } from "@/actions/classroom";
import { auth } from "@/auth";
import { ClassroomNav } from "@/components/classroom/classroom-nav";
import { LiveSession } from "@/components/classroom/live-session";
import { JoinClassroomCard } from "@/components/classroom/join-classroom-card";
import { Badge } from "@/components/ui/badge";
import { notFound } from "next/navigation";
import { Info, Video } from "lucide-react";
import { MathSophosIcon } from "@/components/ui/math-sophos-logo";

interface LivePageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    guestName?: string;
  }>;
}

export default async function LiveClassPage(props: LivePageProps) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const session = await auth();

  const preview = await getClassroomPublicPreview(params.id);
  if (!preview) {
    notFound();
  }

  const trimmedGuestName = (searchParams.guestName || "").trim().slice(0, 64);

  // Unregistered visitors can join directly after entering a display name,
  // and signed-in non-members see the one-click join card.
  if (!preview.isMember && (!trimmedGuestName || preview.isAuthenticated)) {
    return (
      <JoinClassroomCard
        classroom={preview}
        isAuthenticated={preview.isAuthenticated}
        target="live"
      />
    );
  }

  const isTeacher = preview.currentUserRole === "TEACHER";
  const displayName = preview.isMember
    ? session?.user?.name || "Participant"
    : trimmedGuestName;
  const roleLabel = isTeacher
    ? "Enseignant"
    : preview.isMember
      ? "Élève"
      : "Invité";

  return (
    <div className="max-w-[1600px] mx-auto px-2 sm:px-4 md:px-6 py-2 sm:py-4 md:py-6 space-y-2 sm:space-y-4">
      {preview.isMember && (
        <div className="hidden sm:block">
          <ClassroomNav classroomId={preview.id} />
        </div>
      )}

      {/* Live Session Title Bar (compact on phones so video fills the viewport) */}
      <div className="hidden sm:flex flex-row items-center justify-between gap-3 bg-white dark:bg-zinc-900 p-3 sm:p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 sm:p-2.5 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 border border-red-200/50 dark:border-red-900/40 flex items-center justify-center shrink-0">
            <Video className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-xl font-bold text-foreground tracking-tight">
                Session Visioconférence HD
              </h1>
              <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-[10px] font-extrabold uppercase px-2 py-0.5 shrink-0">
                En Direct
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              <span className="font-semibold text-foreground">{preview.name}</span>
              {preview.subject && <span className="hidden sm:inline"> • {preview.subject}</span>}
              <span className="ml-2 font-mono text-[11px] opacity-80">({preview.code})</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-zinc-100 dark:bg-zinc-800/60 px-2.5 sm:px-3.5 py-2 rounded-xl border border-zinc-200/60 dark:border-zinc-700/60 shrink-0">
          <MathSophosIcon size={16} />
          <span className="truncate max-w-[180px] sm:max-w-none">
            <strong className="text-foreground">{displayName}</strong>
            <span className="hidden sm:inline"> — {roleLabel}</span>
          </span>
        </div>
      </div>

      {/* Video Canvas */}
      <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 bg-black">
        <LiveSession
          roomName={preview.id}
          joinCode={preview.code}
          userName={displayName}
          userEmail={session?.user?.email}
          isTeacher={isTeacher}
          classroomTitle={preview.name}
        />
      </div>

      {/* Permissions Info (desktop/tablet) */}
      <div className="hidden sm:flex items-center gap-2.5 bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 p-3 sm:p-4 rounded-xl sm:rounded-2xl text-xs text-blue-900 dark:text-blue-200">
        <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5 sm:mt-0" />
        <div>
          <strong>Conseil :</strong> Autorisez l&apos;accès à la caméra et au microphone dans votre navigateur pour participer pleinement à la session.
        </div>
      </div>
    </div>
  );
}
