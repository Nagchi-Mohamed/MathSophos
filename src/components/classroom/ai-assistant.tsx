"use client";

import { useMemo } from "react";
import { Room, Participant } from "livekit-client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { MathSophosIcon } from "@/components/ui/math-sophos-logo";
import { MathText } from "@/components/classroom/math-text";
import {
  Download,
  Copy,
  X,
  Clock,
  Users,
  MessageSquare,
  HelpCircle,
  Sigma,
  FileText,
} from "lucide-react";

interface ChatEntry {
  timestamp: number;
  senderName: string;
  message: string;
}

interface AIAssistantProps {
  room: Room;
  participants: Participant[];
  sessionDuration: number;
  chatMessages?: ChatEntry[];
  raisedHandsCount?: number;
  onClose: () => void;
}

function formatDuration(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}min`;
  if (m > 0) return `${m}min ${s}s`;
  return `${s}s`;
}

export function AIAssistant({
  room,
  participants,
  sessionDuration,
  chatMessages = [],
  raisedHandsCount = 0,
  onClose,
}: AIAssistantProps) {
  const summary = useMemo(() => {
    const questions = chatMessages.filter((m) => m.message.includes("?"));
    const formulas = chatMessages.filter((m) => m.message.includes("$"));
    const activeSenders = Array.from(new Set(chatMessages.map((m) => m.senderName)));
    return {
      title: room.name,
      participantNames: participants.map((p) => p.name || p.identity),
      questions,
      formulas,
      activeSenders,
    };
  }, [room.name, participants, chatMessages]);

  const buildMarkdown = () => {
    const lines: string[] = [
      `# Compte-rendu de session — NAGCHI MATH ACADEMY`,
      ``,
      `- **Date :** ${new Date().toLocaleString("fr-FR")}`,
      `- **Durée :** ${formatDuration(sessionDuration)}`,
      `- **Participants présents (${summary.participantNames.length}) :** ${summary.participantNames.join(", ") || "Aucun"}`,
      `- **Messages échangés :** ${chatMessages.length}`,
      `- **Mains levées actives :** ${raisedHandsCount}`,
      ``,
      `## Questions posées dans le chat (${summary.questions.length})`,
      ...(summary.questions.length > 0
        ? summary.questions.map((q) => `- **${q.senderName} :** ${q.message}`)
        : [`- Aucune question enregistrée.`]),
      ``,
      `## Formules partagées (${summary.formulas.length})`,
      ...(summary.formulas.length > 0
        ? summary.formulas.map((f) => `- **${f.senderName} :** ${f.message}`)
        : [`- Aucune formule LaTeX partagée dans le chat.`]),
      ``,
      `## Transcription du chat`,
      ...(chatMessages.length > 0
        ? chatMessages.map(
            (m) =>
              `- [${new Date(m.timestamp).toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })}] **${m.senderName} :** ${m.message}`
          )
        : [`- Aucun message échangé durant la session.`]),
    ];
    return lines.join("\n");
  };

  const exportMarkdown = () => {
    const blob = new Blob([buildMarkdown()], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `compte-rendu-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Compte-rendu exporté (.md)");
  };

  const copyMarkdown = async () => {
    await navigator.clipboard.writeText(buildMarkdown());
    toast.success("Compte-rendu copié dans le presse-papiers");
  };

  return (
    <div className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="bg-zinc-950 border-zinc-800 w-full max-w-3xl max-h-[88vh] flex flex-col text-white shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <MathSophosIcon size={30} />
            <div>
              <h2 className="text-lg font-bold text-white">Synthèse de Session</h2>
              <p className="text-xs text-zinc-400">
                Extraite en temps réel depuis la classe, le chat et les formules LaTeX
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-zinc-300 hover:text-white">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="flex-1 p-5">
          <div className="space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-blue-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-zinc-400 uppercase">Durée</p>
                  <p className="text-sm font-bold">{formatDuration(sessionDuration)}</p>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-2.5">
                <Users className="h-4 w-4 text-purple-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-zinc-400 uppercase">Présents</p>
                  <p className="text-sm font-bold">{summary.participantNames.length}</p>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-zinc-400 uppercase">Messages</p>
                  <p className="text-sm font-bold">{chatMessages.length}</p>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center gap-2.5">
                <Sigma className="h-4 w-4 text-amber-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-zinc-400 uppercase">Formules</p>
                  <p className="text-sm font-bold">{summary.formulas.length}</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2.5">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-indigo-400" />
                <h3 className="text-sm font-bold">Participants connectés</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {summary.participantNames.map((name, i) => (
                  <Badge key={`${name}-${i}`} variant="outline" className="bg-zinc-950 border-zinc-700 text-zinc-200">
                    {name}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2.5">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-amber-400" />
                <h3 className="text-sm font-bold">Questions détectées ({summary.questions.length})</h3>
              </div>
              {summary.questions.length === 0 ? (
                <p className="text-xs text-zinc-500 italic">Aucune question (message avec « ? ») n'a encore été posée dans la discussion.</p>
              ) : (
                <div className="space-y-2">
                  {summary.questions.map((q, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs">
                      <span className="font-semibold text-amber-300 mr-1.5">{q.senderName} :</span>
                      <MathText text={q.message} className="text-zinc-200" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2.5">
              <div className="flex items-center gap-2">
                <Sigma className="h-4 w-4 text-blue-400" />
                <h3 className="text-sm font-bold">Formules partagées ({summary.formulas.length})</h3>
              </div>
              {summary.formulas.length === 0 ? (
                <p className="text-xs text-zinc-500 italic">Partagez des formules avec $...$ dans la discussion pour les retrouver ici.</p>
              ) : (
                <div className="space-y-2">
                  {summary.formulas.map((f, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs">
                      <span className="font-semibold text-blue-300 mr-1.5">{f.senderName} :</span>
                      <MathText text={f.message} className="text-zinc-100" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-emerald-400" />
                <h3 className="text-sm font-bold">Intervenants actifs dans le chat</h3>
              </div>
              <p className="text-xs text-zinc-400">
                {summary.activeSenders.length > 0
                  ? summary.activeSenders.join(", ")
                  : "Aucun message envoyé pour le moment."}
              </p>
            </div>
          </div>
        </ScrollArea>

        <div className="flex items-center justify-end gap-2 p-4 border-t border-zinc-800">
          <Button variant="outline" size="sm" onClick={copyMarkdown} className="border-zinc-700 text-zinc-200">
            <Copy className="h-3.5 w-3.5 mr-1.5" />
            Copier
          </Button>
          <Button size="sm" onClick={exportMarkdown} className="bg-indigo-600 hover:bg-indigo-700 text-white">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Exporter (.md)
          </Button>
        </div>
      </Card>
    </div>
  );
}
