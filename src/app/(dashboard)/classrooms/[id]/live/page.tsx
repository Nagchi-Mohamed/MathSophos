import { getClassroomPublicPreview } from "@/actions/classroom";
import { auth } from "@/auth";
import { LiveSession } from "@/components/classroom/live-session";
import { JoinClassroomCard } from "@/components/classroom/join-classroom-card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
    <div className="flex flex-col h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] sm:h-[calc(100dvh-4rem-env(safe-area-inset-top))] w-full max-w-[1800px] mx-auto px-0 sm:px-3 py-0 sm:py-2 gap-1.5 overflow-hidden">
      {/* Slim single-row desktop context bar so cameras & controls get maximum viewport height */}
      <div className="hidden sm:flex items-center justify-between gap-3 h-9 shrink-0 px-3 rounded-xl bg-white/95 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800/90 shadow-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href={`/classrooms/${preview.id}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Classe</span>
          </Link>
          <span className="h-3.5 w-px bg-zinc-300 dark:bg-zinc-700 shrink-0" />
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <h1 className="text-xs sm:text-sm font-bold text-foreground truncate">
            {preview.name}
          </h1>
          {preview.subject && (
            <span className="hidden md:inline text-xs text-muted-foreground truncate">
              • {preview.subject}
            </span>
          )}
          <span className="hidden md:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-muted-foreground shrink-0">
            {preview.code}
          </span>
          <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-[9px] font-extrabold uppercase px-1.5 py-0 shrink-0">
            En Direct
          </Badge>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground shrink-0">
          <MathSophosIcon size={14} />
          <span className="truncate max-w-[180px] sm:max-w-none">
            <strong className="text-foreground">{displayName}</strong>
            <span className="hidden md:inline"> — {roleLabel}</span>
          </span>
        </div>
      </div>

      {/* Full-Height Live Video Studio Canvas */}
      <div className="flex-1 min-h-0 sm:rounded-2xl overflow-hidden shadow-2xl border-y sm:border border-zinc-800 bg-black">
        <LiveSession
          roomName={preview.id}
          joinCode={preview.code}
          userName={displayName}
          userEmail={session?.user?.email}
          isTeacher={isTeacher}
          classroomTitle={preview.name}
        />
      </div>
    </div>
  );
}
