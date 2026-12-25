"use client";

import { useState, useEffect, useCallback } from "react";
import {
  X,
  Plus,
  Send,
  BarChart3,
  CheckCircle2,
  Download,
  Lock,
  Unlock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { RoomEvent, type Room, type Participant } from "livekit-client";
import { MathText } from "@/components/classroom/math-text";

interface PollsProps {
  room: Room;
  isTeacher: boolean;
  participants: Participant[];
  onClose: () => void;
}

interface Poll {
  id: string;
  question: string;
  options: string[];
  createdBy: string;
  createdAt: number;
  closed?: boolean;
  responses: Record<string, number>; // participantIdentity -> optionIndex
}

export function Polls({ room, isTeacher, participants, onClose }: PollsProps) {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [activePollId, setActivePollId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newQuestion, setNewQuestion] = useState("");
  const [newOptions, setNewOptions] = useState(["", ""]);

  const localParticipant = room.localParticipant;
  const activePoll = polls.find((p) => p.id === activePollId) || polls[polls.length - 1] || null;

  const publish = useCallback(
    (payload: Record<string, unknown>) => {
      try {
        const bytes = new TextEncoder().encode(JSON.stringify(payload));
        room.localParticipant.publishData(bytes, { reliable: true });
      } catch (e) {
        console.error("Poll publish error:", e);
      }
    },
    [room]
  );

  // Listen for polls, responses & close events (no stale closures!)
  useEffect(() => {
    if (!room) return;

    const onDataReceived = (payload: Uint8Array, participant?: Participant) => {
      try {
        const parsed = JSON.parse(new TextDecoder().decode(payload));
        if (parsed.type === "poll" && parsed.poll?.id) {
          const incoming: Poll = {
            id: String(parsed.poll.id),
            question: String(parsed.poll.question || ""),
            options: Array.isArray(parsed.poll.options) ? parsed.poll.options.map(String) : [],
            createdBy: String(parsed.poll.createdBy || ""),
            createdAt: Number(parsed.poll.createdAt) || Date.now(),
            closed: Boolean(parsed.poll.closed),
            responses:
              parsed.poll.responses && typeof parsed.poll.responses === "object"
                ? { ...parsed.poll.responses }
                : {},
          };
          setPolls((prev) =>
            prev.some((p) => p.id === incoming.id) ? prev : [...prev, incoming]
          );
          setActivePollId(incoming.id);
          if (participant?.identity !== localParticipant.identity) {
            toast.info("Nouveau sondage !", { description: incoming.question });
          }
        } else if (parsed.type === "poll-response" && parsed.pollId) {
          const { pollId, optionIndex, participantId } = parsed;
          if (typeof optionIndex !== "number" || !participantId) return;
          setPolls((prev) =>
            prev.map((p) =>
              p.id === pollId
                ? { ...p, responses: { ...p.responses, [participantId]: optionIndex } }
                : p
            )
          );
        } else if (parsed.type === "poll-toggle-closed" && parsed.pollId) {
          setPolls((prev) =>
            prev.map((p) =>
              p.id === parsed.pollId ? { ...p, closed: Boolean(parsed.closed) } : p
            )
          );
        }
      } catch {
        // Ignore unrelated data packets
      }
    };

    room.on(RoomEvent.DataReceived, onDataReceived);
    return () => {
      room.off(RoomEvent.DataReceived, onDataReceived);
    };
  }, [room, localParticipant]);

  const createPoll = () => {
    const q = newQuestion.trim();
    if (!q) {
      toast.error("Veuillez saisir une question.");
      return;
    }
    const validOptions = newOptions.map((o) => o.trim()).filter(Boolean);
    if (validOptions.length < 2) {
      toast.error("Ajoutez au moins 2 choix de réponse.");
      return;
    }

    const poll: Poll = {
      id: `poll-${Date.now()}`,
      question: q,
      options: validOptions,
      createdBy: localParticipant.identity,
      createdAt: Date.now(),
      closed: false,
      responses: {},
    };

    setPolls((prev) => [...prev, poll]);
    setActivePollId(poll.id);
    publish({ type: "poll", poll });

    setNewQuestion("");
    setNewOptions(["", ""]);
    setIsCreating(false);
    toast.success("Sondage envoyé à toute la classe !");
  };

  const submitResponse = (optionIndex: number) => {
    if (!activePoll || activePoll.closed) return;
    const myId = localParticipant.identity;

    // Update locally immediately (LiveKit publishData does NOT echo back to sender!)
    setPolls((prev) =>
      prev.map((p) =>
        p.id === activePoll.id
          ? { ...p, responses: { ...p.responses, [myId]: optionIndex } }
          : p
      )
    );
    publish({
      type: "poll-response",
      pollId: activePoll.id,
      optionIndex,
      participantId: myId,
    });
    toast.success("Votre vote a été enregistré !");
  };

  const toggleClosed = () => {
    if (!activePoll) return;
    const next = !activePoll.closed;
    setPolls((prev) =>
      prev.map((p) => (p.id === activePoll.id ? { ...p, closed: next } : p))
    );
    publish({ type: "poll-toggle-closed", pollId: activePoll.id, closed: next });
    toast.info(next ? "Sondage clôturé" : "Sondage rouvert");
  };

  const exportCsv = () => {
    if (!activePoll) return;
    const values = Object.values(activePoll.responses);
    const total = values.length;
    const rows = [
      ["Option", "Votes", "Pourcentage"],
      ...activePoll.options.map((opt, idx) => {
        const count = values.filter((v) => v === idx).length;
        const pct = total > 0 ? ((count / total) * 100).toFixed(1) : "0.0";
        return [opt, String(count), `${pct}%`];
      }),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sondage-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast.success("Résultats exportés (.csv)");
  };

  const myChoice = activePoll ? activePoll.responses[localParticipant.identity] : undefined;
  const totalVotes = activePoll ? Object.keys(activePoll.responses).length : 0;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90dvh] flex flex-col text-white overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800 bg-zinc-900/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center">
              <BarChart3 className="h-4.5 w-4.5 text-purple-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">Sondages rapides</h2>
              <p className="text-[11px] text-zinc-400">
                Compatible formules LaTeX (<code className="text-indigo-300">$...$</code>)
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-zinc-300 hover:text-white rounded-xl">
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {isCreating ? (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="poll-question" className="text-xs text-zinc-300">
                  Question
                </Label>
                <Input
                  id="poll-question"
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="Ex : Quelle est la dérivée de $x^2 + 3x$ ?"
                  className="bg-zinc-900 border-zinc-700 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-zinc-300">Choix de réponse</Label>
                {newOptions.map((option, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={option}
                      onChange={(e) => {
                        const updated = [...newOptions];
                        updated[index] = e.target.value;
                        setNewOptions(updated);
                      }}
                      placeholder={`Option ${index + 1}`}
                      className="bg-zinc-900 border-zinc-700 text-white"
                    />
                    {newOptions.length > 2 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setNewOptions(newOptions.filter((_, i) => i !== index))}
                        className="text-zinc-400 hover:text-rose-400"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setNewOptions([...newOptions, ""])}
                  className="border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                >
                  <Plus className="h-3.5 w-3.5 mr-1.5" />
                  Ajouter une option
                </Button>
              </div>

              <div className="flex gap-2 pt-2">
                <Button onClick={createPoll} className="flex-1 bg-purple-600 hover:bg-purple-500 text-white font-semibold">
                  <Send className="h-4 w-4 mr-2" />
                  Lancer le sondage
                </Button>
                <Button variant="outline" className="border-zinc-700 text-zinc-200" onClick={() => setIsCreating(false)}>
                  Annuler
                </Button>
              </div>
            </div>
          ) : activePoll ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    <MathText text={activePoll.question} />
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {totalVotes} / {participants.length} vote{totalVotes > 1 ? "s" : ""}
                  </p>
                </div>
                {activePoll.closed && (
                  <Badge className="bg-zinc-800 text-zinc-300 border-zinc-700 text-[10px] shrink-0">
                    Clôturé
                  </Badge>
                )}
              </div>

              <div className="space-y-2.5">
                {activePoll.options.map((option, index) => {
                  const count = Object.values(activePoll.responses).filter((v) => v === index).length;
                  const pct = totalVotes > 0 ? (count / totalVotes) * 100 : 0;
                  const isMyChoice = myChoice === index;
                  const canVote = !activePoll.closed && !isTeacher;

                  return (
                    <button
                      key={index}
                      type="button"
                      disabled={!canVote}
                      onClick={() => canVote && submitResponse(index)}
                      className={cn(
                        "w-full text-left p-3 rounded-xl border transition-all space-y-2",
                        isMyChoice
                          ? "bg-purple-500/15 border-purple-500/60"
                          : canVote
                            ? "bg-zinc-900 border-zinc-800 hover:border-purple-400/50 cursor-pointer"
                            : "bg-zinc-900/70 border-zinc-800 cursor-default"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className={cn("font-medium flex items-center gap-2", isMyChoice ? "text-purple-200" : "text-zinc-100")}>
                          {isMyChoice && <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" />}
                          <MathText text={option} />
                        </span>
                        {(isTeacher || myChoice !== undefined || activePoll.closed) && (
                          <span className="text-xs font-mono text-zinc-300 shrink-0">
                            {count} ({pct.toFixed(0)}%)
                          </span>
                        )}
                      </div>
                      {(isTeacher || myChoice !== undefined || activePoll.closed) && (
                        <Progress value={pct} className="h-1.5 bg-zinc-800" />
                      )}
                    </button>
                  );
                })}
              </div>

              {polls.length > 1 && (
                <div className="pt-4 border-t border-zinc-800 space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Sondages précédents
                  </h4>
                  <div className="space-y-1">
                    {polls
                      .filter((p) => p.id !== activePoll.id)
                      .map((poll) => (
                        <button
                          key={poll.id}
                          type="button"
                          onClick={() => setActivePollId(poll.id)}
                          className="w-full text-left px-3 py-2 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-200 truncate"
                        >
                          {poll.question}
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <BarChart3 className="h-11 w-11 mx-auto text-zinc-600" />
              <p className="text-sm text-zinc-300 font-medium">Aucun sondage actif pour le moment</p>
              <p className="text-xs text-zinc-500">
                {isTeacher
                  ? "Créez un sondage instantané pour tester la compréhension de vos élèves."
                  : "Les sondages lancés par l'enseignant apparaîtront ici en direct."}
              </p>
              {isTeacher && (
                <Button onClick={() => setIsCreating(true)} className="mt-2 bg-purple-600 hover:bg-purple-500 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Créer un sondage
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Teacher Footer */}
        {isTeacher && !isCreating && activePoll && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-t border-zinc-800 bg-zinc-900/70 shrink-0">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-200 gap-1.5" onClick={toggleClosed}>
                {activePoll.closed ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                {activePoll.closed ? "Rouvrir" : "Clôturer"}
              </Button>
              <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-200 gap-1.5" onClick={exportCsv}>
                <Download className="h-3.5 w-3.5" />
                CSV
              </Button>
            </div>
            <Button size="sm" className="bg-purple-600 hover:bg-purple-500 text-white gap-1.5" onClick={() => setIsCreating(true)}>
              <Plus className="h-3.5 w-3.5" />
              Nouveau sondage
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
