"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Users, Video, LogIn, ArrowRight, UserCheck, BookOpen } from "lucide-react";
import { joinClassroom } from "@/actions/classroom";
import { toast } from "sonner";
import { MathSophosIcon } from "@/components/ui/math-sophos-logo";

interface JoinClassroomCardProps {
  classroom: {
    id: string;
    name: string;
    description?: string | null;
    subject?: string | null;
    section?: string | null;
    code: string;
    memberCount: number;
    owner: {
      name: string | null;
      image: string | null;
    };
  };
  isAuthenticated: boolean;
  target?: "stream" | "live";
}

export function JoinClassroomCard({
  classroom,
  isAuthenticated,
  target = "stream",
}: JoinClassroomCardProps) {
  const router = useRouter();
  const [guestName, setGuestName] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleJoinAsMember = () => {
    startTransition(async () => {
      try {
        const res = await joinClassroom(classroom.code);
        toast.success(res.message);
        router.push(
          target === "live"
            ? `/classrooms/${res.classroomId}/live`
            : `/classrooms/${res.classroomId}`
        );
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Impossible de rejoindre la classe.");
      }
    });
  };

  const handleGuestLiveJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = guestName.trim();
    if (!trimmed) {
      toast.error("Veuillez saisir votre prénom ou nom pour entrer dans le direct.");
      return;
    }
    router.push(`/classrooms/${classroom.id}/live?guestName=${encodeURIComponent(trimmed)}`);
  };

  const callbackUrl =
    target === "live"
      ? `/classrooms/${classroom.id}/live`
      : `/classrooms/join/${classroom.code}`;

  return (
    <div className="min-h-[75vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border-zinc-200 dark:border-zinc-800">
        <div className="bg-gradient-to-br from-indigo-700 via-blue-700 to-purple-800 p-6 sm:p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/patterns/grid.svg')] opacity-15 mix-blend-overlay pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <Badge className="bg-white/20 text-white border-white/20 gap-1.5 backdrop-blur-md">
                <MathSophosIcon size={14} />
                NAGCHI MATH ACADEMY
              </Badge>
              <Badge className="bg-black/30 text-blue-100 border-white/15 font-mono">
                {classroom.code}
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{classroom.name}</h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-blue-100">
              <span>{classroom.subject || "Mathématiques"}</span>
              {classroom.section && <span>• {classroom.section}</span>}
              <span>•</span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {classroom.memberCount} membre{classroom.memberCount > 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </div>

        <CardHeader className="pb-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border border-indigo-500/30">
              <AvatarImage src={classroom.owner.image || ""} />
              <AvatarFallback className="bg-indigo-600 text-white font-bold">
                {classroom.owner.name?.[0]?.toUpperCase() || "P"}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-sm font-bold">
                {classroom.owner.name || "Professeur NAGCHI MATH ACADEMY"}
              </CardTitle>
              <CardDescription className="text-xs">Enseignant de la classe</CardDescription>
            </div>
          </div>
          {classroom.description && (
            <p className="text-sm text-muted-foreground pt-3 leading-relaxed">
              {classroom.description}
            </p>
          )}
        </CardHeader>

        <CardContent className="space-y-4 pb-6">
          {isAuthenticated ? (
            <div className="space-y-3">
              <Button
                onClick={handleJoinAsMember}
                disabled={isPending}
                className="w-full h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold gap-2"
              >
                <UserCheck className="h-4 w-4" />
                {isPending
                  ? "Inscription..."
                  : target === "live"
                    ? "Rejoindre la classe & entrer dans le Direct HD"
                    : "Rejoindre cette classe"}
              </Button>
              {target !== "live" && (
                <Link href={`/classrooms/${classroom.id}/live`} className="block">
                  <Button variant="outline" className="w-full h-10 rounded-xl gap-2">
                    <Video className="h-4 w-4 text-rose-500" />
                    Accéder directement au Direct HD
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              <form onSubmit={handleGuestLiveJoin} className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="guest-name" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Accès rapide sans compte (Invité)
                  </Label>
                  <Input
                    id="guest-name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Votre prénom ou nom (ex : Youssef)"
                    className="h-11 rounded-xl"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold gap-2"
                >
                  <Video className="h-4 w-4" />
                  <span>Rejoindre le Direct HD (sans inscription)</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-[11px] uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    Ou avec un compte (optionnel)
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                <Link href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`} className="block">
                  <Button variant="outline" className="w-full h-10 rounded-xl gap-2 text-xs">
                    <LogIn className="h-3.5 w-3.5" />
                    Se connecter
                  </Button>
                </Link>
                <Link href="/register" className="block">
                  <Button variant="secondary" className="w-full h-10 rounded-xl gap-2 text-xs">
                    <BookOpen className="h-3.5 w-3.5" />
                    Créer un compte
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
