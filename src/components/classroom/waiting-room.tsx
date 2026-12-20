"use client";

import { useState, useEffect } from "react";
import { UserCheck, UserX, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import type { Room } from "livekit-client";

interface WaitingParticipant {
  identity: string;
  name: string;
  joinedAt: number;
}

interface WaitingRoomProps {
  room: Room;
  waitingParticipants: WaitingParticipant[];
  onAdmit: (identity: string) => void;
  onDeny: (identity: string) => void;
  onAdmitAll: () => void;
}

export function WaitingRoom({
  waitingParticipants,
  onAdmit,
  onDeny,
  onAdmitAll,
}: WaitingRoomProps) {
  const [timeElapsed, setTimeElapsed] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const map = new Map<string, number>();
      waitingParticipants.forEach((p) => {
        map.set(p.identity, Math.floor((now - p.joinedAt) / 1000));
      });
      setTimeElapsed(map);
    }, 1000);
    return () => clearInterval(interval);
  }, [waitingParticipants]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (waitingParticipants.length === 0) return null;

  return (
    <div className="fixed bottom-24 right-4 z-[75] w-80 bg-zinc-950 rounded-2xl shadow-2xl border border-zinc-800 overflow-hidden text-white">
      <div className="p-3.5 border-b border-zinc-800 bg-zinc-900 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-amber-400" />
          <h3 className="font-bold text-sm">Salle d'attente</h3>
        </div>
        <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
          {waitingParticipants.length}
        </Badge>
      </div>

      <div className="max-h-60 overflow-y-auto divide-y divide-zinc-800/80">
        {waitingParticipants.map((participant) => (
          <div key={participant.identity} className="p-3 flex items-center gap-3 hover:bg-zinc-900/60">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-indigo-600 text-white font-bold text-xs">
                {participant.name[0]?.toUpperCase() || "?"}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{participant.name}</p>
              <div className="flex items-center gap-1 text-[11px] text-zinc-400">
                <Clock className="h-3 w-3" />
                <span>En attente ({formatTime(timeElapsed.get(participant.identity) || 0)})</span>
              </div>
            </div>

            <div className="flex gap-1">
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/15 rounded-lg"
                onClick={() => {
                  onAdmit(participant.identity);
                  toast.success(`${participant.name} admis dans le cours`);
                }}
                title="Admettre"
              >
                <UserCheck className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-rose-400 hover:text-rose-300 hover:bg-rose-500/15 rounded-lg"
                onClick={() => {
                  onDeny(participant.identity);
                  toast.info(`Accès refusé à ${participant.name}`);
                }}
                title="Refuser"
              >
                <UserX className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {waitingParticipants.length > 1 && (
        <div className="p-3 border-t border-zinc-800 bg-zinc-900">
          <Button
            size="sm"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            onClick={() => {
              onAdmitAll();
              toast.success(`${waitingParticipants.length} participants admis`);
            }}
          >
            Tout admettre ({waitingParticipants.length})
          </Button>
        </div>
      )}
    </div>
  );
}

export function WaitingRoomScreen({
  userName,
  onLeave,
  denied = false,
}: {
  userName: string;
  onLeave?: () => void;
  denied?: boolean;
}) {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-950 via-indigo-950/50 to-zinc-950 text-white p-6">
      <div className="text-center max-w-md space-y-5">
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-25 rounded-full" />
          <div className="relative h-20 w-20 rounded-3xl bg-zinc-900 border border-indigo-500/30 flex items-center justify-center">
            <Users className="h-10 w-10 text-indigo-400" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold">
          {denied ? "Accès refusé" : "Salle d'attente"}
        </h2>

        <p className="text-zinc-300">
          {denied
            ? `Désolé ${userName}, l'enseignant n'a pas autorisé votre entrée.`
            : `Bonjour ${userName} ! L'enseignant va vous admettre sous peu${dots}`}
        </p>

        {!denied && (
          <div className="bg-zinc-900/90 rounded-2xl p-4 border border-zinc-800 flex items-center justify-center gap-2 text-xs text-zinc-400">
            <Clock className="h-4 w-4 text-amber-400" />
            <span>Préparez votre microphone et votre caméra pendant l'attente.</span>
          </div>
        )}

        {onLeave && (
          <Button variant="outline" onClick={onLeave} className="border-zinc-700 text-zinc-200 hover:bg-zinc-800">
            Retour aux classes
          </Button>
        )}
      </div>
    </div>
  );
}
