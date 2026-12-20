"use client";

import { useTransition } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Mail, UserMinus } from "lucide-react";
import { removeClassroomMember } from "@/actions/classroom";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface MemberRow {
  id: string;
  role: string;
  user: {
    id: string;
    name: string | null;
    image: string | null;
    email: string | null;
  };
}

interface PeopleListProps {
  classroomId: string;
  ownerId: string;
  isTeacher: boolean;
  members: MemberRow[];
  emptyMessage?: string;
}

export function PeopleList({
  classroomId,
  ownerId,
  isTeacher,
  members,
  emptyMessage,
}: PeopleListProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleRemove = (memberId: string, name: string) => {
    startTransition(async () => {
      try {
        await removeClassroomMember(classroomId, memberId);
        toast.success(`${name} a été retiré de la classe.`);
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Impossible de retirer ce membre.");
      }
    });
  };

  if (members.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground italic text-sm">
        {emptyMessage || "Aucun membre."}
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {members.map((member) => {
        const displayName = member.user.name || member.user.email || "Membre";
        const canRemove = isTeacher && member.user.id !== ownerId;

        return (
          <div
            key={member.id}
            className="flex items-center justify-between p-3.5 hover:bg-slate-50 dark:hover:bg-zinc-900 rounded-xl transition-colors border-b last:border-0 border-border/40 gap-3"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <Avatar className="h-10 w-10 shrink-0">
                <AvatarImage src={member.user.image || ""} />
                <AvatarFallback className="bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold">
                  {displayName[0]?.toUpperCase() || "?"}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="font-medium truncate">{displayName}</p>
                {member.user.email && (
                  <p className="text-xs text-muted-foreground truncate">{member.user.email}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {member.user.email && (
                <a
                  href={`mailto:${member.user.email}`}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  title="Envoyer un email"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
              {canRemove && (
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={isPending}
                  onClick={() => handleRemove(member.id, displayName)}
                  className="h-8 w-8 text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  title="Retirer de la classe"
                >
                  <UserMinus className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
