"use client";

import React, { useEffect, useState, useRef, useCallback, useMemo, Component, type ReactNode } from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  useLocalParticipant,
  useRoomContext,
  useConnectionState,
  useParticipants,
  useMediaDeviceSelect,
} from "@livekit/components-react";
import "@livekit/components-styles";
import {
  LocalVideoTrack,
  createLocalTracks,
  DisconnectReason,
  ConnectionState,
  Participant,
  RemoteParticipant,
  RoomEvent,
  ParticipantEvent,
  Track,
} from "livekit-client";
import {
  Loader2,
  AlertCircle,
  MessageSquare,
  Mic,
  MicOff,
  Video as VideoIcon,
  VideoOff,
  Users,
  Settings2,
  MonitorUp,
  X,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Smile,
  Hand,
  ChevronUp,
  ShieldCheck,
  Disc,
  Check,
  Send,
  Lock,
  StopCircle,
  Sigma,
  Copy,
  Download,
  UserX,
  Layers,
  ClipboardList,
  MessageSquarePlus,
  Keyboard,
  FileText,
  Captions,
  Cloud,
  Palette,
  EyeOff,
  Search,
  MoreHorizontal,
  FlipHorizontal,
  SwitchCamera,
  Clock,
  GraduationCap,
  Radio,
} from "lucide-react";
import { toast } from "sonner";
import { MathSophosIcon, NagchiRedEmblemIcon } from "@/components/ui/math-sophos-logo";
import {
  getParticipantToken,
  muteParticipantServer,
  removeParticipantServer,
  endLiveRoomServer,
} from "@/actions/livekit";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Whiteboard } from "@/components/classroom/whiteboard";
import { Polls } from "@/components/classroom/polls";
import { WaitingRoom, WaitingRoomScreen } from "@/components/classroom/waiting-room";
import {
  BackgroundEffects,
  DEFAULT_BG_EFFECT,
  useBackgroundEffectProcessor,
  type BackgroundEffectConfig,
} from "@/components/classroom/background-effects";
import {
  FileShare,
  FileAttachmentCard,
  FilePreviewModal,
  type FileAttachment,
} from "@/components/classroom/file-share";
import { BreakoutRooms } from "@/components/classroom/breakout-rooms";
import { AttendanceTracker } from "@/components/classroom/attendance-tracker";
import { LiveQuiz } from "@/components/classroom/live-quiz";
import { LiveTranscription } from "@/components/classroom/live-transcription";
import { CollaborativeNotes } from "@/components/classroom/collaborative-notes";
import { KeyboardShortcuts, useKeyboardShortcuts } from "@/components/classroom/keyboard-shortcuts";
import { AIAssistant } from "@/components/classroom/ai-assistant";
import { FocusMode } from "@/components/classroom/focus-mode";
import { WordCloudPoll } from "@/components/classroom/word-cloud-poll";
import { VideoGrid } from "@/components/classroom/video-grid";
import { AudioSettings } from "@/components/classroom/audio-settings";
import { MobileControls } from "@/components/classroom/mobile-controls";
import { MathText } from "@/components/classroom/math-text";

interface LiveSessionProps {
  roomName: string;
  joinCode?: string;
  userName: string;
  userEmail?: string | null;
  isTeacher: boolean;
  classroomTitle?: string;
}

interface ChatMessage {
  id: string;
  timestamp: number;
  senderIdentity: string;
  senderName: string;
  message: string;
}

interface FloatingReaction {
  id: string;
  emoji: string;
  senderName: string;
  leftPercent: number;
}

interface SecuritySettings {
  lockMeeting: boolean;
  enableWaitingRoom: boolean;
  allowShareScreen: boolean;
  allowChat: boolean;
  allowUnmute: boolean;
}

const DEFAULT_SECURITY: SecuritySettings = {
  lockMeeting: false,
  enableWaitingRoom: false,
  allowShareScreen: true,
  allowChat: true,
  allowUnmute: true,
};

const QUICK_REACTIONS = ["👍", "👏", "❤️", "🎉", "😂", "😮", "🤔", "✅"];

const CHAT_MATH_SNIPPETS = [
  { label: "$...$", value: "$  $" },
  { label: "a/b", value: "$\\frac{a}{b}$" },
  { label: "√", value: "$\\sqrt{x}$" },
  { label: "x²", value: "$x^2$" },
  { label: "Δ", value: "$\\Delta = b^2 - 4ac$" },
  { label: "⇒", value: "$\\implies$" },
  { label: "u⃗", value: "$\\overrightarrow{AB}$" },
  { label: "ℝ", value: "$\\mathbb{R}$" },
];

const FILE_CHUNK_SIZE = 14000;

function formatTimer(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function parseMeta(metadata?: string): { role?: string; image?: string | null } {
  if (!metadata) return {};
  try {
    return JSON.parse(metadata);
  } catch {
    return {};
  }
}

class LiveRoomErrorBoundary extends Component<
  { children: ReactNode; roomName: string },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode; roomName: string }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      message: error?.message || "Erreur inattendue lors du chargement du direct.",
    };
  }

  componentDidCatch(error: Error) {
    console.error("LiveRoomErrorBoundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full min-h-[400px] w-full items-center justify-center bg-zinc-950 p-6 text-white">
          <div className="text-center max-w-md space-y-4">
            <AlertCircle className="h-10 w-10 text-rose-400 mx-auto" />
            <h3 className="text-lg font-bold">Impossible d&apos;ouvrir le direct sur cet appareil</h3>
            <p className="text-xs text-zinc-400 break-words">{this.state.message}</p>
            <p className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-xl p-2.5">
              Astuce mobile : ouvrez le lien directement dans Chrome ou Safari (pas dans Messenger/WhatsApp).
            </p>
            <div className="flex justify-center gap-2 pt-1">
              <Button
                variant="outline"
                size="sm"
                className="border-zinc-700 text-zinc-200"
                onClick={() => {
                  window.location.href = `/classrooms/${this.props.roomName}`;
                }}
              >
                Retour
              </Button>
              <Button
                size="sm"
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
                onClick={() => window.location.reload()}
              >
                Réessayer
              </Button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function LiveSession({
  roomName,
  joinCode,
  userName,
  isTeacher,
  classroomTitle,
}: LiveSessionProps) {
  const [token, setToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  const [preJoinChoices, setPreJoinChoices] = useState<{
    username: string;
    videoEnabled: boolean;
    audioEnabled: boolean;
    videoDeviceId?: string;
    audioDeviceId?: string;
    mirrorLocal: boolean;
  } | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_LIVEKIT_URL;
    if (!url) {
      setError(
        "Erreur de configuration : la variable NEXT_PUBLIC_LIVEKIT_URL est manquante."
      );
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const resp = await getParticipantToken(roomName, userName);
        if (!cancelled) setToken(resp);
      } catch (e: unknown) {
        if (!cancelled) {
          const msg =
            e instanceof Error
              ? e.message
              : "Impossible de s'authentifier auprès du serveur de visioconférence.";
          setError(msg);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [roomName, userName]);

  if (error) {
    return (
      <div className="flex h-[70vh] w-full items-center justify-center rounded-2xl bg-zinc-950 border border-zinc-800 p-6">
        <div className="text-center max-w-md space-y-5">
          <div className="h-14 w-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto">
            <AlertCircle className="h-7 w-7 text-rose-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Connexion impossible</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{error}</p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            <Button
              variant="outline"
              className="border-zinc-700 text-zinc-200 hover:bg-zinc-900"
              onClick={() => {
                window.location.href = `/classrooms/${roomName}`;
              }}
            >
              Retour à la classe
            </Button>
            <Button
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
              onClick={() => window.location.reload()}
            >
              Réessayer
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!isMounted) return null;

  return (
    <div className="h-full w-full overflow-hidden bg-zinc-950 relative select-none">
      <style>{`
        @keyframes nagchi-float-up {
          0% {
            transform: translateY(0) scale(0.8);
            opacity: 0;
          }
          15% {
            opacity: 1;
            transform: translateY(-20px) scale(1.1);
          }
          85% {
            opacity: 1;
          }
          100% {
            transform: translateY(-260px) scale(1.25);
            opacity: 0;
          }
        }
        @keyframes nagchi-eq {
          0%, 100% {
            transform: scaleY(0.35);
          }
          50% {
            transform: scaleY(1);
          }
        }
      `}</style>

      {token === "" ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-950 gap-3">
          <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
          <p className="text-sm text-zinc-400 font-medium">Préparation de la salle en direct...</p>
        </div>
      ) : (
        <LiveRoomErrorBoundary roomName={roomName}>
        <LiveKitRoom
          video={
            preJoinChoices?.videoEnabled
              ? preJoinChoices.videoDeviceId
                ? { deviceId: { ideal: preJoinChoices.videoDeviceId } }
                : { facingMode: "user" }
              : false
          }
          audio={
            preJoinChoices?.audioEnabled
              ? preJoinChoices.audioDeviceId
                ? { deviceId: { ideal: preJoinChoices.audioDeviceId } }
                : true
              : false
          }
          token={token}
          serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
          connect={!!preJoinChoices}
          connectOptions={{
            autoSubscribe: true,
            maxRetries: 4,
            websocketTimeout: 20000,
            peerConnectionTimeout: 20000,
          }}
          options={{
            adaptiveStream: true,
            dynacast: true,
            publishDefaults: { simulcast: true },
          }}
          data-lk-theme="default"
          style={{ height: "100%" }}
          onDisconnected={(reason) => {
            if (reason === DisconnectReason.CLIENT_INITIATED) {
              window.location.href = `/classrooms/${roomName}`;
            } else if (reason === DisconnectReason.ROOM_DELETED) {
              toast.info("L'enseignant a mis fin à la session.");
              window.location.href = `/classrooms/${roomName}`;
            } else if (reason === DisconnectReason.PARTICIPANT_REMOVED) {
              toast.error("Vous avez été exclu de cette session.");
              window.location.href = `/classrooms/${roomName}`;
            } else {
              setError("La connexion au cours a été interrompue.");
              setPreJoinChoices(null);
            }
          }}
          onError={(err) => {
            const msg = err?.message || "";
            if (/signal connection|failed to fetch|networkerror|enotfound|timeout/i.test(msg)) {
              setError(
                "Impossible de joindre le serveur vidéo LiveKit (erreur DNS ou réseau temporaire). Vérifiez votre connexion Wi-Fi/4G, désactivez tout VPN/bloqueur de publicité, ou changez le DNS (1.1.1.1 / 8.8.8.8) puis réessayez."
              );
            } else {
              setError(`Erreur de salle : ${msg}`);
            }
          }}
        >
          {!preJoinChoices ? (
            <CustomLobby
              userName={userName}
              isTeacher={isTeacher}
              classroomTitle={classroomTitle}
              onJoin={setPreJoinChoices}
            />
          ) : (
            <LiveConferenceStage
              roomName={roomName}
              joinCode={joinCode}
              isTeacher={isTeacher}
              userName={userName}
              mirrorLocal={preJoinChoices.mirrorLocal}
              classroomTitle={classroomTitle}
            />
          )}
        </LiveKitRoom>
        </LiveRoomErrorBoundary>
      )}
    </div>
  );
}

function CustomLobby({
  userName,
  isTeacher,
  classroomTitle,
  onJoin,
}: {
  userName: string;
  isTeacher: boolean;
  classroomTitle?: string;
  onJoin: (values: {
    username: string;
    videoEnabled: boolean;
    audioEnabled: boolean;
    videoDeviceId?: string;
    audioDeviceId?: string;
    mirrorLocal: boolean;
  }) => void;
}) {
  const hasMediaApi =
    typeof navigator !== "undefined" &&
    typeof navigator.mediaDevices?.getUserMedia === "function";

  const [videoEnabled, setVideoEnabled] = useState(hasMediaApi);
  const [audioEnabled, setAudioEnabled] = useState(hasMediaApi);
  const [mirrorLocal, setMirrorLocal] = useState(true);
  const [mediaWarning, setMediaWarning] = useState<string | null>(
    hasMediaApi
      ? null
      : "Ce navigateur intégré limite l'accès caméra/micro. Ouvrez le lien dans Chrome ou Safari, ou rejoignez en mode écoute."
  );
  const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedVideoDevice, setSelectedVideoDevice] = useState("");
  const [selectedAudioDevice, setSelectedAudioDevice] = useState("");
  const [audioLevel, setAudioLevel] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const activeVideoTrackRef = useRef<LocalVideoTrack | null>(null);

  const refreshDevices = useCallback(async () => {
    try {
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return;
      const devices = await navigator.mediaDevices.enumerateDevices();
      // CRITICAL: Radix <SelectItem value=""> crashes the entire page on mobile browsers
      // before permissions are granted because enumerateDevices returns empty deviceIds.
      const vids = devices.filter(
        (d) => d.kind === "videoinput" && typeof d.deviceId === "string" && d.deviceId.trim().length > 0
      );
      const auds = devices.filter(
        (d) => d.kind === "audioinput" && typeof d.deviceId === "string" && d.deviceId.trim().length > 0
      );
      setVideoDevices(vids);
      setAudioDevices(auds);
      setSelectedVideoDevice((prev) => (prev && vids.some((v) => v.deviceId === prev) ? prev : vids[0]?.deviceId || ""));
      setSelectedAudioDevice((prev) => (prev && auds.some((a) => a.deviceId === prev) ? prev : auds[0]?.deviceId || ""));
    } catch {
      // Ignore gracefully on restricted webviews
    }
  }, []);

  // Enumerate devices safely
  useEffect(() => {
    if (!hasMediaApi) return;
    void refreshDevices();
    navigator.mediaDevices?.addEventListener?.("devicechange", refreshDevices);
    return () => {
      navigator.mediaDevices?.removeEventListener?.("devicechange", refreshDevices);
    };
  }, [hasMediaApi, refreshDevices]);

  // Audio visualizer using AnalyserNode + rAF (with strict mobile/webview guards)
  useEffect(() => {
    if (!audioEnabled || !hasMediaApi) {
      setAudioLevel(0);
      return;
    }

    let cancelled = false;
    let stream: MediaStream | null = null;
    let audioCtx: AudioContext | null = null;
    let rafId = 0;

    const startMicPreview = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: selectedAudioDevice ? { deviceId: { ideal: selectedAudioDevice } } : true,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        void refreshDevices();
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        audioCtx = new AudioCtx();
        if (audioCtx.state === "suspended") {
          await audioCtx.resume().catch(() => null);
        }
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.8;
        const src = audioCtx.createMediaStreamSource(stream);
        src.connect(analyser);
        const buffer = new Uint8Array(analyser.frequencyBinCount);

        const loop = () => {
          if (cancelled) return;
          analyser.getByteFrequencyData(buffer);
          let sum = 0;
          for (let i = 0; i < buffer.length; i++) sum += buffer[i];
          setAudioLevel(Math.min(100, Math.round((sum / buffer.length) * 2.2)));
          rafId = requestAnimationFrame(loop);
        };
        loop();
      } catch {
        if (!cancelled) {
          setAudioLevel(0);
          setAudioEnabled(false);
          setMediaWarning("Microphone indisponible ou non autorisé. Vous pouvez rejoindre sans micro.");
        }
      }
    };

    void startMicPreview();
    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      stream?.getTracks().forEach((t) => t.stop());
      if (audioCtx && audioCtx.state !== "closed") audioCtx.close().catch(() => null);
    };
  }, [audioEnabled, selectedAudioDevice, hasMediaApi, refreshDevices]);

  // Video preview with proper ref cleanup (no stale closure or OverconstrainedError!)
  useEffect(() => {
    if (!hasMediaApi) return;
    let cancelled = false;

    const stopCurrent = () => {
      if (activeVideoTrackRef.current) {
        activeVideoTrackRef.current.detach();
        activeVideoTrackRef.current.stop();
        activeVideoTrackRef.current = null;
      }
    };

    const startPreview = async () => {
      stopCurrent();
      if (!videoEnabled) return;
      try {
        const tracks = await createLocalTracks({
          audio: false,
          video: selectedVideoDevice
            ? { deviceId: { ideal: selectedVideoDevice } }
            : { facingMode: "user" },
        });
        const vidTrack = tracks[0] as LocalVideoTrack;
        if (cancelled) {
          vidTrack.stop();
          return;
        }
        activeVideoTrackRef.current = vidTrack;
        void refreshDevices();
        setMediaWarning(null);
        if (videoRef.current) {
          vidTrack.attach(videoRef.current);
        }
      } catch {
        if (!cancelled) {
          setVideoEnabled(false);
          setMediaWarning("Caméra introuvable ou bloquée. Vous pouvez rejoindre en mode audio ou écoute.");
        }
      }
    };

    void startPreview();
    return () => {
      cancelled = true;
      stopCurrent();
    };
  }, [videoEnabled, selectedVideoDevice, hasMediaApi, refreshDevices]);

  const handleJoinClick = () => {
    // Release preview camera cleanly before LiveKitRoom acquires its own track
    if (activeVideoTrackRef.current) {
      activeVideoTrackRef.current.detach();
      activeVideoTrackRef.current.stop();
      activeVideoTrackRef.current = null;
    }
    onJoin({
      username: userName,
      videoEnabled,
      audioEnabled,
      videoDeviceId: selectedVideoDevice || undefined,
      audioDeviceId: selectedAudioDevice || undefined,
      mirrorLocal,
    });
  };

  return (
    <div className="h-full w-full bg-gradient-to-br from-zinc-950 via-slate-950 to-indigo-950/70 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <Card className="max-w-5xl w-full bg-zinc-900/95 border border-zinc-800 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-5 rounded-3xl">
        {/* Camera Preview */}
        <div className="lg:col-span-3 bg-black relative flex items-center justify-center min-h-[240px] sm:min-h-[340px] overflow-hidden">
          {videoEnabled ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className={cn(
                "w-full h-full object-cover object-[center_25%]",
                mirrorLocal && "-scale-x-100"
              )}
            />
          ) : (
            <div className="flex flex-col items-center gap-3 py-10">
              <Avatar className="h-20 w-20 sm:h-24 sm:w-24 border-2 border-indigo-500/40">
                <AvatarFallback className="text-2xl sm:text-3xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white font-bold">
                  {userName[0]?.toUpperCase() || "?"}
                </AvatarFallback>
              </Avatar>
              <p className="text-zinc-400 text-sm">Caméra désactivée</p>
            </div>
          )}

          {/* Top overlay */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <Badge className="bg-black/60 backdrop-blur-md text-white border border-white/15 gap-1.5 px-2.5 py-1">
              <MathSophosIcon size={14} />
              <span>NAGCHI MATH ACADEMY</span>
            </Badge>
            {videoEnabled && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setMirrorLocal((m) => !m)}
                className="h-8 text-xs bg-black/60 hover:bg-black/80 text-white border border-white/15 gap-1.5 rounded-xl"
                title="Inverser l'effet miroir"
              >
                <FlipHorizontal className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Miroir</span>
              </Button>
            )}
          </div>

          {/* Bottom live toggles */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="icon"
                onClick={() => setAudioEnabled((a) => !a)}
                className={cn(
                  "h-10 w-10 rounded-full shadow-lg border",
                  audioEnabled
                    ? "bg-zinc-900/90 hover:bg-zinc-800 text-white border-white/20"
                    : "bg-rose-600 hover:bg-rose-700 text-white border-rose-400/50"
                )}
                title={audioEnabled ? "Couper le micro" : "Activer le micro"}
              >
                {audioEnabled ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              </Button>
              <Button
                type="button"
                size="icon"
                onClick={() => setVideoEnabled((v) => !v)}
                className={cn(
                  "h-10 w-10 rounded-full shadow-lg border",
                  videoEnabled
                    ? "bg-zinc-900/90 hover:bg-zinc-800 text-white border-white/20"
                    : "bg-rose-600 hover:bg-rose-700 text-white border-rose-400/50"
                )}
                title={videoEnabled ? "Arrêter la caméra" : "Activer la caméra"}
              >
                {videoEnabled ? <VideoIcon className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
              </Button>
            </div>

            <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  audioEnabled && audioLevel > 5 ? "bg-emerald-400 animate-pulse" : "bg-zinc-500"
                )}
              />
              <div className="w-16 sm:w-24 h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-75"
                  style={{ width: `${audioEnabled ? audioLevel : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Join Configuration */}
        <div className="lg:col-span-2 p-5 sm:p-7 flex flex-col justify-center space-y-5 bg-zinc-950">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Prêt pour le cours ?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              {classroomTitle ? `${classroomTitle} • ` : ""}
              {userName} {isTeacher ? "(Enseignant)" : "(Élève)"}
            </p>
          </div>

          {mediaWarning && (
            <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-xl p-3 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{mediaWarning}</span>
            </div>
          )}

          {/* Device selectors (only rendered when valid non-empty deviceIds exist) */}
          <div className="space-y-3">
            {audioDevices.length > 0 && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
                  Microphone
                </label>
                <Select
                  value={selectedAudioDevice || undefined}
                  onValueChange={setSelectedAudioDevice}
                >
                  <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white text-xs h-10 rounded-xl">
                    <SelectValue placeholder="Microphone par défaut" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                    {audioDevices.map((d, idx) => (
                      <SelectItem key={d.deviceId} value={d.deviceId} className="text-xs">
                        {d.label || `Micro ${idx + 1}`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {videoDevices.length > 0 && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
                  Caméra
                </label>
                <Select
                  value={selectedVideoDevice || undefined}
                  onValueChange={setSelectedVideoDevice}
                >
                  <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white text-xs h-10 rounded-xl">
                    <SelectValue placeholder="Caméra par défaut" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                    {videoDevices.map((d, idx) => (
                      <SelectItem key={d.deviceId} value={d.deviceId} className="text-xs">
                        {d.label || `Caméra ${idx + 1}`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <div className="pt-1 space-y-2.5">
            <Button
              className="w-full h-11 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/25 text-sm"
              onClick={handleJoinClick}
            >
              Rejoindre la session HD
            </Button>
            <p className="text-[11px] text-center text-zinc-500">
              Tableau blanc LaTeX • Partage d'écran HD • Quiz & sondages intégrés
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function LiveConferenceStage({
  roomName,
  joinCode,
  isTeacher,
  userName,
  mirrorLocal: initialMirrorLocal,
  classroomTitle,
}: {
  roomName: string;
  joinCode?: string;
  isTeacher: boolean;
  userName: string;
  mirrorLocal: boolean;
  classroomTitle?: string;
}) {
  const room = useRoomContext();
  const connectionState = useConnectionState(room);
  const participants = useParticipants();
  const { localParticipant, isMicrophoneEnabled, isCameraEnabled, isScreenShareEnabled } =
    useLocalParticipant();

  const [viewMode, setViewMode] = useState<"gallery" | "speaker">("gallery");
  const [sidebarView, setSidebarView] = useState<"none" | "chat" | "participants">("none");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTheater, setIsTheater] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [sessionDuration, setSessionDuration] = useState(0);
  const [mirrorLocal, setMirrorLocal] = useState(initialMirrorLocal);
  const [videoQuality, setVideoQuality] = useState<"auto" | "1080p" | "720p" | "360p">("auto");
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const { devices: videoDevices, activeDeviceId: activeVideoDeviceId, setActiveMediaDevice: setActiveVideoDevice } =
    useMediaDeviceSelect({ kind: "videoinput" });
  const canSwitchCamera = videoDevices.length > 1 || isMobile;

  // Chat state
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showMathBar, setShowMathBar] = useState(false);
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const sidebarViewRef = useRef(sidebarView);
  useEffect(() => {
    sidebarViewRef.current = sidebarView;
    if (sidebarView === "chat") setUnreadCount(0);
  }, [sidebarView]);

  // File sharing with WebRTC chunking
  const [fileAttachments, setFileAttachments] = useState<FileAttachment[]>([]);
  const [previewFile, setPreviewFile] = useState<FileAttachment | null>(null);
  const fileChunksRef = useRef<
    Map<string, { meta: Omit<FileAttachment, "url">; total: number; parts: string[] }>
  >(new Map());

  // Security & Waiting Room
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(DEFAULT_SECURITY);
  const securityRef = useRef(securitySettings);
  useEffect(() => {
    securityRef.current = securitySettings;
  }, [securitySettings]);

  const [waitingParticipants, setWaitingParticipants] = useState<
    Array<{ identity: string; name: string; joinedAt: number }>
  >([]);
  const [waitingStatus, setWaitingStatus] = useState<"inside" | "waiting" | "denied">("inside");

  // Interactions
  const [raisedHands, setRaisedHands] = useState<Set<string>>(new Set());
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [spotlightId, setSpotlightId] = useState<string | null>(null);
  const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);

  // Overlays
  const [showWhiteboard, setShowWhiteboard] = useState(false);
  const [showPolls, setShowPolls] = useState(false);
  const [showBackgroundEffects, setShowBackgroundEffects] = useState(false);
  const [showBreakoutRooms, setShowBreakoutRooms] = useState(false);
  const [showAttendance, setShowAttendance] = useState(false);
  const [showLiveQuiz, setShowLiveQuiz] = useState(false);
  const [showTranscription, setShowTranscription] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [showWordCloud, setShowWordCloud] = useState(false);
  const [showAudioSettings, setShowAudioSettings] = useState(false);
  const [showToolsSheet, setShowToolsSheet] = useState(false);
  const [focusModeActive, setFocusModeActive] = useState(false);
  const [bgEffectConfig, setBgEffectConfig] = useState<BackgroundEffectConfig>(DEFAULT_BG_EFFECT);

  const { aiStatus: bgAiStatus } = useBackgroundEffectProcessor({
    localParticipant,
    isCameraEnabled,
    config: bgEffectConfig,
  });

  // Local Recording
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const recordingStreamsRef = useRef<MediaStream[]>([]);

  // Local speaking highlight
  const [isSpeaking, setIsSpeaking] = useState(false);
  useEffect(() => {
    if (!localParticipant) return;
    const onSpeaking = (speaking: boolean) => setIsSpeaking(speaking);
    localParticipant.on(ParticipantEvent.IsSpeakingChanged, onSpeaking);
    setIsSpeaking(localParticipant.isSpeaking);
    return () => {
      localParticipant.off(ParticipantEvent.IsSpeakingChanged, onSpeaking);
    };
  }, [localParticipant]);

  // Mobile check
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Session & recording timers
  useEffect(() => {
    const interval = setInterval(() => {
      setSessionDuration((prev) => prev + 1);
      if (isRecording) setRecordingSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRecording]);

  // Track fullscreen changes
  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggleFullscreen = useCallback(() => {
    // Support native fullscreen when available, plus CSS theater overlay fallback (iOS Safari / PWA)
    if (!document.fullscreenElement && !isTheater) {
      setIsTheater(true);
      document.documentElement.requestFullscreen?.().catch(() => null);
    } else {
      setIsTheater(false);
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => null);
      }
    }
  }, [isTheater]);

  useEffect(() => {
    const onFsSync = () => {
      if (!document.fullscreenElement) setIsTheater(false);
    };
    document.addEventListener("fullscreenchange", onFsSync);
    return () => document.removeEventListener("fullscreenchange", onFsSync);
  }, []);

  const sendData = useCallback(
    (payload: Record<string, unknown>, reliable = true) => {
      try {
        const bytes = new TextEncoder().encode(JSON.stringify(payload));
        room.localParticipant.publishData(bytes, { reliable });
      } catch (e) {
        console.error("Data publish error:", e);
      }
    },
    [room]
  );

  // Add a floating reaction animation on the live stage
  const spawnReaction = useCallback((emoji: string, senderName: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const leftPercent = 12 + Math.random() * 76;
    setFloatingReactions((prev) => [...prev.slice(-14), { id, emoji, senderName, leftPercent }]);
    setTimeout(() => {
      setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
    }, 2600);
  }, []);

  // Update & broadcast security settings (Teacher)
  const updateSecurity = useCallback(
    (patch: Partial<SecuritySettings>) => {
      setSecuritySettings((prev) => {
        const next = { ...prev, ...patch };
        sendData({ type: "security-settings", settings: next });
        return next;
      });
    },
    [sendData]
  );

  // Copy invite link (works for both guests and signed-in users)
  const copyInviteLink = useCallback(async () => {
    const url = `${window.location.origin}/classrooms/join/${encodeURIComponent(joinCode || roomName)}?next=live`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Lien d'invitation au Direct HD copié !");
    } catch {
      toast.error("Impossible de copier le lien.");
    }
  }, [joinCode, roomName]);

  // Toggle Microphone with security check
  const handleToggleMic = useCallback(async () => {
    if (!isMicrophoneEnabled && !isTeacher && !securitySettings.allowUnmute) {
      toast.warning("L'enseignant a verrouillé la réactivation des micros.");
      return;
    }
    try {
      await localParticipant.setMicrophoneEnabled(!isMicrophoneEnabled);
    } catch {
      toast.error("Impossible de modifier le microphone.");
    }
  }, [localParticipant, isMicrophoneEnabled, isTeacher, securitySettings.allowUnmute]);

  const handleToggleCamera = useCallback(async () => {
    try {
      await localParticipant.setCameraEnabled(!isCameraEnabled);
    } catch {
      toast.error("Impossible de modifier la caméra.");
    }
  }, [localParticipant, isCameraEnabled]);

  const handleToggleMirror = useCallback(() => {
    setMirrorLocal((prev) => {
      const next = !prev;
      toast.info(next ? "Effet miroir activé" : "Effet miroir désactivé");
      return next;
    });
  }, []);

  const handleSwitchCamera = useCallback(async () => {
    try {
      if (videoDevices.length > 1) {
        const curIdx = videoDevices.findIndex((d) => d.deviceId === activeVideoDeviceId);
        const nextDevice = videoDevices[(curIdx + 1) % videoDevices.length];
        if (nextDevice) {
          await setActiveVideoDevice(nextDevice.deviceId);
          toast.success(`Caméra : ${nextDevice.label || "Caméra suivante"}`);
          return;
        }
      }
      // Mobile fallback: toggle facingMode (user <-> environment)
      const nextFacing = facingMode === "user" ? "environment" : "user";
      const pub = localParticipant.getTrackPublication(Track.Source.Camera);
      if (pub?.track && "restartTrack" in pub.track) {
        await (pub.track as LocalVideoTrack).restartTrack({ facingMode: nextFacing });
        setFacingMode(nextFacing);
        if (nextFacing === "environment") setMirrorLocal(false);
        else setMirrorLocal(true);
        toast.success(nextFacing === "environment" ? "Caméra arrière activée" : "Caméra avant activée");
      }
    } catch {
      toast.error("Impossible de changer de caméra sur cet appareil.");
    }
  }, [videoDevices, activeVideoDeviceId, setActiveVideoDevice, facingMode, localParticipant]);

  const handleChangeVideoQuality = useCallback(
    async (quality: "auto" | "1080p" | "720p" | "360p") => {
      setVideoQuality(quality);
      try {
        const pub = localParticipant.getTrackPublication(Track.Source.Camera);
        if (!pub?.track || !("restartTrack" in pub.track)) {
          toast.info(`Qualité ${quality === "auto" ? "Auto" : quality} mémorisée`);
          return;
        }
        const resMap: Record<string, { width: number; height: number; frameRate: number } | undefined> = {
          auto: undefined,
          "1080p": { width: 1920, height: 1080, frameRate: 30 },
          "720p": { width: 1280, height: 720, frameRate: 30 },
          "360p": { width: 640, height: 360, frameRate: 24 },
        };
        const resolution = resMap[quality];
        await (pub.track as LocalVideoTrack).restartTrack(
          resolution ? { resolution, facingMode } : { facingMode }
        );
        toast.success(`Qualité vidéo : ${quality === "auto" ? "Automatique" : quality}`);
      } catch {
        toast.error("Impossible d'appliquer cette résolution sur cette caméra.");
      }
    },
    [localParticipant, facingMode]
  );

  const handleToggleScreenShare = useCallback(async () => {
    if (!isScreenShareEnabled && !isTeacher && !securitySettings.allowShareScreen) {
      toast.warning("Le partage d'écran est réservé à l'enseignant.");
      return;
    }
    try {
      await localParticipant.setScreenShareEnabled(!isScreenShareEnabled);
    } catch {
      toast.error("Partage d'écran annulé ou permission refusée.");
    }
  }, [localParticipant, isScreenShareEnabled, isTeacher, securitySettings.allowShareScreen]);

  // Raise Hand
  const toggleRaiseHand = useCallback(() => {
    const isRaised = raisedHands.has(localParticipant.identity);
    sendData({
      type: "raise-hand",
      identity: localParticipant.identity,
      name: localParticipant.name || userName,
      raised: !isRaised,
    });
    setRaisedHands((prev) => {
      const next = new Set(prev);
      if (isRaised) next.delete(localParticipant.identity);
      else next.add(localParticipant.identity);
      return next;
    });
  }, [raisedHands, localParticipant, userName, sendData]);

  // Teacher Host Controls (Server-enforced + Data channel fallback!)
  const muteParticipant = useCallback(
    async (identity: string) => {
      sendData({ type: "mute-request", targetIdentity: identity });
      try {
        await muteParticipantServer(roomName, identity);
      } catch {
        // Fallback already sent via data channel
      }
      toast.success("Micro du participant coupé.");
    },
    [roomName, sendData]
  );

  const lowerParticipantHand = useCallback(
    (identity: string) => {
      sendData({ type: "raise-hand", identity, raised: false });
      setRaisedHands((prev) => {
        const next = new Set(prev);
        next.delete(identity);
        return next;
      });
    },
    [sendData]
  );

  const removeParticipant = useCallback(
    async (identity: string) => {
      sendData({ type: "remove-request", targetIdentity: identity });
      try {
        await removeParticipantServer(roomName, identity);
      } catch {
        // Fallback already sent
      }
      toast.success("Participant exclu du cours.");
    },
    [roomName, sendData]
  );

  const spotlightParticipant = useCallback(
    (identity: string | null) => {
      sendData({ type: "spotlight", identity });
      setSpotlightId(identity);
    },
    [sendData]
  );

  const muteAll = useCallback(() => {
    sendData({ type: "mute-all" });
    toast.success("Tous les micros des élèves ont été coupés.");
  }, [sendData]);

  // Waiting room handlers
  const admitParticipant = useCallback(
    (identity: string) => {
      sendData({ type: "waiting-decision", targetIdentity: identity, decision: "admit" });
      setWaitingParticipants((prev) => prev.filter((p) => p.identity !== identity));
    },
    [sendData]
  );

  const denyParticipant = useCallback(
    (identity: string) => {
      sendData({ type: "waiting-decision", targetIdentity: identity, decision: "deny" });
      setWaitingParticipants((prev) => prev.filter((p) => p.identity !== identity));
    },
    [sendData]
  );

  const admitAll = useCallback(() => {
    waitingParticipants.forEach((p) => {
      sendData({ type: "waiting-decision", targetIdentity: p.identity, decision: "admit" });
    });
    setWaitingParticipants([]);
  }, [waitingParticipants, sendData]);

  // Chat
  const handleTyping = useCallback(() => {
    if (typingTimeoutRef.current) return;
    sendData({ type: "typing", name: localParticipant.name || userName }, false);
    typingTimeoutRef.current = setTimeout(() => {
      typingTimeoutRef.current = null;
    }, 1800);
  }, [sendData, localParticipant.name, userName]);

  const sendChat = useCallback(
    (message: string) => {
      const trimmed = message.trim();
      if (!trimmed) return;
      if (!isTeacher && !securitySettings.allowChat) {
        toast.warning("La discussion est momentanément désactivée par l'enseignant.");
        return;
      }
      const msg: ChatMessage = {
        id: `${localParticipant.identity}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        timestamp: Date.now(),
        senderIdentity: localParticipant.identity,
        senderName: localParticipant.name || userName,
        message: trimmed,
      };
      sendData({ type: "chat", ...msg });
      setChatMessages((prev) => [...prev, msg]);
      setChatInput("");
    },
    [isTeacher, securitySettings.allowChat, localParticipant, userName, sendData]
  );

  const exportChatTranscript = useCallback(() => {
    if (chatMessages.length === 0) {
      toast.info("Aucun message à exporter.");
      return;
    }
    const content = chatMessages
      .map(
        (m) =>
          `[${new Date(m.timestamp).toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit",
          })}] ${m.senderName}: ${m.message}`
      )
      .join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chat-cours-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Discussion exportée (.txt)");
  }, [chatMessages]);

  // Chunked Peer-to-Peer File Share over LiveKit data channel
  const handleFileSelect = useCallback(
    async (file: FileAttachment) => {
      const total = Math.ceil(file.url.length / FILE_CHUNK_SIZE);
      const { url, ...meta } = file;
      for (let i = 0; i < total; i++) {
        const chunk = url.slice(i * FILE_CHUNK_SIZE, (i + 1) * FILE_CHUNK_SIZE);
        sendData({
          type: "file-chunk",
          meta,
          index: i,
          total,
          chunk,
        });
        if (i < total - 1 && i % 4 === 3) {
          await new Promise((r) => setTimeout(r, 12));
        }
      }
      setFileAttachments((prev) => [...prev, file]);
    },
    [sendData]
  );

  // Local Recording
  const stopLocalRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
  }, []);

  const startLocalRecording = useCallback(async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });
      let micStream: MediaStream | null = null;
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      } catch {
        // Record screen even if mic unavailable
      }

      const tracks = [
        ...screenStream.getVideoTracks(),
        ...screenStream.getAudioTracks(),
        ...(micStream ? micStream.getAudioTracks() : []),
      ];
      const combined = new MediaStream(tracks);
      recordingStreamsRef.current = micStream ? [screenStream, micStream, combined] : [screenStream, combined];

      const recorder = new MediaRecorder(combined);
      mediaRecorderRef.current = recorder;
      recordedChunksRef.current = [];
      setRecordingSeconds(0);

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) recordedChunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `cours-nagchi-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}.webm`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        recordingStreamsRef.current.forEach((s) => s.getTracks().forEach((t) => t.stop()));
        recordingStreamsRef.current = [];
        setIsRecording(false);
        setRecordingSeconds(0);
        toast.success("Enregistrement sauvegardé sur votre ordinateur.");
      };

      screenStream.getVideoTracks()[0].onended = () => stopLocalRecording();
      recorder.start();
      setIsRecording(true);
      toast.success("Enregistrement local démarré.");
    } catch {
      toast.error("Enregistrement annulé ou permission refusée.");
    }
  }, [stopLocalRecording]);

  // Leave / End Meeting
  const handleLeave = useCallback(async () => {
    stopLocalRecording();
    await room.disconnect();
    window.location.href = `/classrooms/${roomName}`;
  }, [room, roomName, stopLocalRecording]);

  const handleEndForAll = useCallback(async () => {
    stopLocalRecording();
    sendData({ type: "end-meeting" });
    try {
      await endLiveRoomServer(roomName);
    } catch {
      // Fallback already broadcast
    }
    await room.disconnect();
    window.location.href = `/classrooms/${roomName}`;
  }, [room, roomName, sendData, stopLocalRecording]);

  // Sync security settings when a new participant connects (Teacher side)
  useEffect(() => {
    if (!isTeacher) return;
    const onConnected = () => {
      sendData({ type: "security-settings", settings: securityRef.current });
    };
    room.on(RoomEvent.ParticipantConnected, onConnected);
    return () => {
      room.off(RoomEvent.ParticipantConnected, onConnected);
    };
  }, [room, isTeacher, sendData]);

  // Ask teacher for security/waiting-room status on join (Student side)
  useEffect(() => {
    if (isTeacher || connectionState !== ConnectionState.Connected) return;
    sendData({
      type: "join-handshake",
      identity: localParticipant.identity,
      name: localParticipant.name || userName,
    });
  }, [isTeacher, connectionState, localParticipant.identity, localParticipant.name, userName, sendData]);

  // Unified Data Channel Handler
  useEffect(() => {
    const onDataReceived = (payload: Uint8Array, participant?: RemoteParticipant) => {
      try {
        const parsed = JSON.parse(new TextDecoder().decode(payload));
        if (typeof parsed?.type !== "string") return;

        switch (parsed.type) {
          case "chat": {
            const incoming: ChatMessage = {
              id: parsed.id || `${Date.now()}-${Math.random()}`,
              timestamp: parsed.timestamp || Date.now(),
              senderIdentity: parsed.senderIdentity || participant?.identity || "unknown",
              senderName: parsed.senderName || participant?.name || "Participant",
              message: String(parsed.message || ""),
            };
            setChatMessages((prev) =>
              prev.some((m) => m.id === incoming.id) ? prev : [...prev, incoming]
            );
            if (sidebarViewRef.current !== "chat") {
              setUnreadCount((c) => c + 1);
            }
            break;
          }
          case "typing": {
            const name = parsed.name || participant?.name || "Quelqu'un";
            setTypingUsers((prev) => new Set(prev).add(name));
            setTimeout(() => {
              setTypingUsers((prev) => {
                const next = new Set(prev);
                next.delete(name);
                return next;
              });
            }, 2600);
            break;
          }
          case "raise-hand": {
            const targetId = parsed.identity || participant?.identity;
            if (!targetId) break;
            setRaisedHands((prev) => {
              const next = new Set(prev);
              if (parsed.raised) {
                next.add(targetId);
                if (isTeacher && targetId !== localParticipant.identity) {
                  toast.info(`✋ ${parsed.name || participant?.name || "Un élève"} lève la main !`);
                }
              } else {
                next.delete(targetId);
              }
              return next;
            });
            break;
          }
          case "reaction": {
            if (parsed.emoji) {
              spawnReaction(
                String(parsed.emoji),
                parsed.senderName || participant?.name || "Participant"
              );
            }
            break;
          }
          case "mute-request": {
            if (parsed.targetIdentity === localParticipant.identity) {
              localParticipant.setMicrophoneEnabled(false).catch(() => null);
              toast.info("L'enseignant a coupé votre microphone.");
            }
            break;
          }
          case "mute-all": {
            if (!isTeacher) {
              localParticipant.setMicrophoneEnabled(false).catch(() => null);
              toast.info("L'enseignant a coupé tous les microphones.");
            }
            break;
          }
          case "remove-request": {
            if (parsed.targetIdentity === localParticipant.identity) {
              toast.error("Vous avez été exclu du cours.");
              setTimeout(() => room.disconnect(), 800);
            }
            break;
          }
          case "end-meeting": {
            toast.info("L'enseignant a terminé la session.");
            setTimeout(() => room.disconnect(), 600);
            break;
          }
          case "spotlight": {
            setSpotlightId(parsed.identity ?? null);
            break;
          }
          case "security-settings": {
            if (parsed.settings && !isTeacher) {
              setSecuritySettings(parsed.settings);
            }
            break;
          }
          case "join-handshake": {
            if (isTeacher && parsed.identity) {
              sendData({ type: "security-settings", settings: securityRef.current });
              if (securityRef.current.enableWaitingRoom) {
                setWaitingParticipants((prev) =>
                  prev.some((w) => w.identity === parsed.identity)
                    ? prev
                    : [...prev, { identity: parsed.identity, name: parsed.name || "Élève", joinedAt: Date.now() }]
                );
                sendData({
                  type: "waiting-decision",
                  targetIdentity: parsed.identity,
                  decision: "wait",
                });
              }
            }
            break;
          }
          case "waiting-decision": {
            if (!isTeacher && parsed.targetIdentity === localParticipant.identity) {
              if (parsed.decision === "wait") {
                setWaitingStatus("waiting");
                localParticipant.setMicrophoneEnabled(false).catch(() => null);
                localParticipant.setCameraEnabled(false).catch(() => null);
              } else if (parsed.decision === "admit") {
                setWaitingStatus("inside");
                toast.success("Vous êtes entré dans le cours !");
              } else if (parsed.decision === "deny") {
                setWaitingStatus("denied");
              }
            }
            break;
          }
          case "file-chunk": {
            const { meta, index, total, chunk } = parsed;
            if (!meta?.id || typeof index !== "number" || typeof total !== "number" || typeof chunk !== "string") {
              break;
            }
            let entry = fileChunksRef.current.get(meta.id);
            if (!entry) {
              entry = { meta, total, parts: new Array(total).fill("") };
              fileChunksRef.current.set(meta.id, entry);
            }
            entry.parts[index] = chunk;
            if (entry.parts.every((p) => p.length > 0)) {
              const complete: FileAttachment = { ...entry.meta, url: entry.parts.join("") };
              fileChunksRef.current.delete(meta.id);
              setFileAttachments((prev) =>
                prev.some((f) => f.id === complete.id) ? prev : [...prev, complete]
              );
              toast.success(`${complete.uploadedBy} a partagé « ${complete.name} »`);
            }
            break;
          }
        }
      } catch {
        // Ignore unrelated data packets from other overlays (whiteboard/polls/quiz)
      }
    };

    room.on(RoomEvent.DataReceived, onDataReceived);
    return () => {
      room.off(RoomEvent.DataReceived, onDataReceived);
    };
  }, [room, localParticipant, isTeacher, sendData, spawnReaction]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, sidebarView]);

  const closeAllOverlays = useCallback(() => {
    setShowWhiteboard(false);
    setShowPolls(false);
    setShowBackgroundEffects(false);
    setShowBreakoutRooms(false);
    setShowAttendance(false);
    setShowLiveQuiz(false);
    setShowTranscription(false);
    setShowNotes(false);
    setShowKeyboardShortcuts(false);
    setShowAIAssistant(false);
    setShowWordCloud(false);
    setShowAudioSettings(false);
    setShowToolsSheet(false);
  }, []);

  // Keyboard shortcuts
  const shortcutHandlers = useMemo(
    () => ({
      "ctrl+d": () => void handleToggleMic(),
      "ctrl+e": () => void handleToggleCamera(),
      "ctrl+shift+w": () => setShowWhiteboard((v) => !v),
      "ctrl+shift+h": () => toggleRaiseHand(),
      "ctrl+shift+c": () => setSidebarView((v) => (v === "chat" ? "none" : "chat")),
      "ctrl+shift+p": () => setSidebarView((v) => (v === "participants" ? "none" : "participants")),
      "ctrl+shift+g": () => setViewMode((v) => (v === "gallery" ? "speaker" : "gallery")),
      "ctrl+shift+k": () => setShowKeyboardShortcuts((v) => !v),
      "ctrl+shift+n": () => setShowNotes((v) => !v),
      "ctrl+shift+t": () => setShowTranscription((v) => !v),
      "ctrl+shift+q": () => setShowLiveQuiz((v) => !v),
      "ctrl+shift+b": () => setShowBreakoutRooms((v) => !v),
      esc: closeAllOverlays,
    }),
    [handleToggleMic, handleToggleCamera, toggleRaiseHand, closeAllOverlays]
  );
  useKeyboardShortcuts(shortcutHandlers);

  // Connecting state
  if (connectionState === ConnectionState.Connecting) {
    return (
      <div className="flex h-full w-full flex-col justify-center items-center bg-zinc-950 gap-3">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
        <p className="text-sm text-zinc-300 font-medium">Connexion à la salle en direct...</p>
      </div>
    );
  }

  // Waiting room gate for students when host enabled waiting room
  if (!isTeacher && waitingStatus !== "inside") {
    return (
      <WaitingRoomScreen
        userName={userName}
        denied={waitingStatus === "denied"}
        onLeave={handleLeave}
      />
    );
  }

  const isMyHandRaised = raisedHands.has(localParticipant.identity);
  const toggleSidebar = (view: "chat" | "participants") =>
    setSidebarView((curr) => (curr === view ? "none" : view));

  const toolsItems = [
    { label: "Tableau blanc LaTeX", icon: Sigma, color: "text-indigo-400", onClick: () => setShowWhiteboard(true) },
    { label: "Sondages rapides", icon: MessageSquarePlus, color: "text-purple-400", onClick: () => setShowPolls(true) },
    { label: "Quiz en direct", icon: NagchiRedEmblemIcon, color: "text-rose-500", onClick: () => setShowLiveQuiz(true) },
    { label: "Nuage de mots", icon: Cloud, color: "text-cyan-400", onClick: () => setShowWordCloud(true) },
    { label: "Sous-groupes (Ateliers)", icon: Layers, color: "text-emerald-400", onClick: () => setShowBreakoutRooms(true) },
    { label: "Notes collaboratives", icon: FileText, color: "text-blue-400", onClick: () => setShowNotes(true) },
    { label: "Transcription en direct", icon: Captions, color: "text-amber-400", onClick: () => setShowTranscription(true) },
    { label: "Synthèse de session", icon: Radio, color: "text-pink-400", onClick: () => setShowAIAssistant(true) },
    { label: "Feuille de présence", icon: ClipboardList, color: "text-teal-400", onClick: () => setShowAttendance(true), teacherOnly: true },
    { label: "Effets d'arrière-plan", icon: Palette, color: "text-violet-400", onClick: () => setShowBackgroundEffects(true) },
    { label: focusModeActive ? "Quitter mode Focus" : "Mode Focus", icon: EyeOff, color: "text-zinc-300", onClick: () => setFocusModeActive((f) => !f) },
    { label: "Paramètres audio", icon: Settings2, color: "text-zinc-300", onClick: () => setShowAudioSettings(true) },
    { label: "Raccourcis clavier", icon: Keyboard, color: "text-zinc-300", onClick: () => setShowKeyboardShortcuts(true) },
  ].filter((t) => !t.teacherOnly || isTeacher);

  const localCameraTrack =
    localParticipant.getTrackPublication(Track.Source.Camera)?.track?.mediaStreamTrack || null;

  return (
    <div
      className={cn(
        "flex flex-col bg-zinc-950 text-white overflow-hidden",
        isTheater ? "fixed inset-0 z-[55] h-[100dvh] w-screen" : "h-full w-full relative"
      )}
    >
      {/* Reconnecting Banner */}
      {connectionState === ConnectionState.Reconnecting && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-[65] bg-amber-500 text-black text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-2">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Reconnexion en cours...
        </div>
      )}

      {/* Overlays */}
      {showWhiteboard && <Whiteboard room={room} isTeacher={isTeacher} onClose={() => setShowWhiteboard(false)} />}
      {showPolls && <Polls room={room} isTeacher={isTeacher} participants={participants} onClose={() => setShowPolls(false)} />}
      {showBackgroundEffects && (
        <BackgroundEffects
          videoTrack={localCameraTrack}
          activeConfig={bgEffectConfig}
          aiStatus={bgAiStatus}
          onApply={setBgEffectConfig}
          onClose={() => setShowBackgroundEffects(false)}
        />
      )}
      {previewFile && <FilePreviewModal attachment={previewFile} onClose={() => setPreviewFile(null)} />}
      {showBreakoutRooms && (
        <BreakoutRooms room={room} isTeacher={isTeacher} participants={participants} onClose={() => setShowBreakoutRooms(false)} />
      )}
      {showAttendance && (
        <AttendanceTracker room={room} isTeacher={isTeacher} participants={participants} onClose={() => setShowAttendance(false)} />
      )}
      {showLiveQuiz && (
        <LiveQuiz room={room} isTeacher={isTeacher} participants={participants} onClose={() => setShowLiveQuiz(false)} />
      )}
      {showTranscription && (
        <LiveTranscription room={room} isTeacher={isTeacher} onClose={() => setShowTranscription(false)} />
      )}
      {showNotes && <CollaborativeNotes room={room} participants={participants} onClose={() => setShowNotes(false)} />}
      {showKeyboardShortcuts && <KeyboardShortcuts onClose={() => setShowKeyboardShortcuts(false)} />}
      {showAIAssistant && (
        <AIAssistant
          room={room}
          participants={participants}
          sessionDuration={sessionDuration}
          chatMessages={chatMessages}
          raisedHandsCount={raisedHands.size}
          onClose={() => setShowAIAssistant(false)}
        />
      )}
      {showWordCloud && (
        <WordCloudPoll
          room={room}
          question="Quel est le concept clé à retenir ?"
          isTeacher={isTeacher}
          onClose={() => setShowWordCloud(false)}
        />
      )}
      {showAudioSettings && <AudioSettings room={room} onClose={() => setShowAudioSettings(false)} />}

      {/* Mobile / All Tools Sheet Modal */}
      {showToolsSheet && (
        <div
          className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
          onClick={() => setShowToolsSheet(false)}
        >
          <div
            className="w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-3xl p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-white">Outils de la classe</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowToolsSheet(false)} className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {toolsItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setShowToolsSheet(false);
                      item.onClick();
                    }}
                    className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-all text-center"
                  >
                    <Icon
                      className={cn("h-5 w-5", item.color)}
                      {...(item.icon === NagchiRedEmblemIcon ? { size: 22 } : {})}
                    />
                    <span className="text-[11px] font-medium text-zinc-200 leading-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Teacher Waiting Room Floating Queue */}
      {isTeacher && waitingParticipants.length > 0 && (
        <WaitingRoom
          room={room}
          waitingParticipants={waitingParticipants}
          onAdmit={admitParticipant}
          onDeny={denyParticipant}
          onAdmitAll={admitAll}
        />
      )}

      {/* Stage + Sidebar */}
      <div className="flex-1 flex overflow-hidden relative min-h-0">
        <div className="flex-1 relative bg-zinc-950 overflow-hidden min-w-0 min-h-0">
          {/* Sleek Compact Top Status Bar (integrates FocusMode cleanly — zero wasted vertical space!) */}
          <div className="absolute top-0 left-0 right-0 z-30 h-11 px-2.5 sm:px-3 flex items-center justify-between gap-2 bg-gradient-to-b from-black/85 via-black/45 to-transparent pointer-events-none">
            <div className="flex items-center gap-2 min-w-0 pointer-events-auto">
              <MathSophosIcon size={20} className="shrink-0" />
              <span className="font-bold text-xs sm:text-sm text-white truncate max-w-[110px] sm:max-w-[220px]">
                {classroomTitle || "NAGCHI MATH ACADEMY"}
              </span>
              <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-bold px-1.5 py-0 shrink-0">
                ● HD
              </Badge>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-zinc-300 bg-black/50 border border-white/10 px-2 py-0.5 rounded-lg">
                <Clock className="h-3 w-3 text-indigo-400" />
                {formatTimer(sessionDuration)}
              </span>
              {securitySettings.lockMeeting && (
                <Badge className="bg-rose-500/20 text-rose-300 border-rose-500/30 text-[10px] gap-1 hidden md:inline-flex">
                  <Lock className="h-3 w-3" /> Verrouillée
                </Badge>
              )}
              {isRecording && (
                <div className="flex items-center gap-1.5 bg-red-950/90 border border-red-500/40 px-2 py-0.5 rounded-full text-[10px] font-mono">
                  <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                  <span className="text-red-200 font-bold">REC {formatTimer(recordingSeconds)}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 pointer-events-auto">
              {raisedHands.size > 0 && (
                <Badge className="bg-amber-500 text-black font-bold text-[10px] px-2 py-0.5 gap-1">
                  <Hand className="h-3 w-3" />
                  {raisedHands.size}
                </Badge>
              )}
              <div className="hidden sm:block">
                <FocusMode
                  isActive={focusModeActive}
                  onToggle={() => setFocusModeActive((f) => !f)}
                  onHideParticipants={(hide) => {
                    if (hide) setSidebarView("none");
                  }}
                  onHideChat={(hide) => {
                    if (hide) setSidebarView("none");
                  }}
                  onMuteNotifications={() => null}
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={copyInviteLink}
                className="h-7 text-[11px] bg-zinc-900/80 hover:bg-zinc-800 text-white border border-zinc-700/80 rounded-lg px-2 gap-1 hidden sm:inline-flex"
                title="Copier le lien d'invitation"
              >
                <Copy className="h-3 w-3" />
                <span>Inviter</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode((v) => (v === "gallery" ? "speaker" : "gallery"))}
                className="h-7 text-[11px] bg-zinc-900/80 hover:bg-zinc-800 text-white border border-zinc-700/80 rounded-lg px-2 gap-1"
                title="Changer de disposition (Mosaïque / Intervenant)"
              >
                {viewMode === "gallery" ? <Maximize2 className="h-3 w-3" /> : <LayoutGrid className="h-3 w-3" />}
                <span className="hidden md:inline">
                  {viewMode === "gallery" ? "Intervenant" : "Mosaïque"}
                </span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleFullscreen}
                className="h-7 w-7 bg-zinc-900/80 hover:bg-zinc-800 text-white border border-zinc-700/80 rounded-lg"
                title={isTheater || isFullscreen ? "Quitter le mode plein écran" : "Plein écran / Studio"}
              >
                {isTheater || isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAudioSettings(true)}
                className="h-7 w-7 bg-zinc-900/80 hover:bg-zinc-800 text-white border border-zinc-700/80 rounded-lg"
                title="Paramètres audio"
              >
                <Settings2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* Floating Emoji Reactions Layer */}
          <div className="pointer-events-none fixed md:absolute inset-0 z-40 overflow-hidden">
            {floatingReactions.map((r) => (
              <div
                key={r.id}
                className="absolute bottom-24 flex flex-col items-center"
                style={{
                  left: `${r.leftPercent}%`,
                  animation: "nagchi-float-up 2.5s ease-out forwards",
                }}
              >
                <span className="text-4xl drop-shadow-lg">{r.emoji}</span>
                <span className="text-[10px] font-bold bg-black/70 text-white px-1.5 py-0.5 rounded-full mt-0.5 whitespace-nowrap">
                  {r.senderName}
                </span>
              </div>
            ))}
          </div>

          {/* Main Video Grid (with smart aspect framing, zoomable screen share & side filmstrip!) */}
          <VideoGrid
            viewMode={viewMode}
            isFullscreen={isTheater || isFullscreen}
            onToggleFullscreen={toggleFullscreen}
            isMobile={isMobile}
            raisedHands={raisedHands}
            pinnedParticipantId={pinnedId}
            spotlightedParticipantId={spotlightId}
            onPinChange={setPinnedId}
            mirrorLocal={mirrorLocal}
            onToggleMirror={handleToggleMirror}
            onSwitchCamera={() => void handleSwitchCamera()}
            canSwitchCamera={canSwitchCamera}
            onStopScreenShare={() => void handleToggleScreenShare()}
          />
        </div>

        {/* Sidebar (Participants & Math-enabled Chat) */}
        {sidebarView !== "none" && (
          <div className="absolute inset-0 z-50 md:static md:z-auto w-full md:w-[340px] lg:w-[370px] bg-zinc-950 border-l border-zinc-800 flex flex-col h-full shadow-2xl">
            <div className="h-14 border-b border-zinc-800 flex items-center justify-between px-4 bg-zinc-900/90 shrink-0">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-white">
                  {sidebarView === "participants"
                    ? `Participants (${participants.length})`
                    : "Discussion"}
                </h3>
                {sidebarView === "chat" && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-zinc-400 hover:text-white"
                    onClick={exportChatTranscript}
                    title="Exporter la discussion (.txt)"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarView("none")}
                className="h-8 w-8 text-zinc-300 hover:bg-zinc-800 rounded-xl"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {sidebarView === "participants" ? (
              <ParticipantsPanel
                isTeacher={isTeacher}
                raisedHands={raisedHands}
                spotlightId={spotlightId}
                onInvite={copyInviteLink}
                onMuteAll={muteAll}
                onMuteOne={muteParticipant}
                onRemoveOne={removeParticipant}
                onLowerHand={lowerParticipantHand}
                onPin={(id) => setPinnedId((prev) => (prev === id ? null : id))}
                onSpotlight={(id) => spotlightParticipant(spotlightId === id ? null : id)}
              />
            ) : (
              <div className="flex flex-col flex-1 min-h-0">
                <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                  {fileAttachments.length > 0 && (
                    <div className="space-y-1.5 pb-2 border-b border-zinc-800/80">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 px-1">
                        Fichiers partagés ({fileAttachments.length})
                      </p>
                      {fileAttachments.map((file) => (
                        <FileAttachmentCard
                          key={file.id}
                          attachment={file}
                          onPreview={() => setPreviewFile(file)}
                          onDownload={() => {
                            const a = document.createElement("a");
                            a.href = file.url;
                            a.download = file.name;
                            a.click();
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {chatMessages.length === 0 && fileAttachments.length === 0 ? (
                    <div className="text-center py-12 space-y-2">
                      <MessageSquare className="h-8 w-8 text-zinc-700 mx-auto" />
                      <p className="text-xs text-zinc-400">Aucun message pour le moment.</p>
                      <p className="text-[11px] text-zinc-500">
                        Astuce : utilisez <code className="bg-zinc-900 px-1 py-0.5 rounded text-indigo-300">$\frac&#123;x&#125;&#123;2&#125;$</code> pour écrire des maths !
                      </p>
                    </div>
                  ) : (
                    chatMessages.map((msg) => {
                      const isMe = msg.senderIdentity === localParticipant.identity;
                      return (
                        <div
                          key={msg.id}
                          className={cn("flex flex-col gap-1", isMe ? "items-end" : "items-start")}
                        >
                          <div className="flex items-center gap-1.5 px-1">
                            <span className="text-[10px] font-semibold text-zinc-400">
                              {isMe ? "Vous" : msg.senderName}
                            </span>
                            <span className="text-[10px] text-zinc-600">
                              {new Date(msg.timestamp).toLocaleTimeString("fr-FR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                          <div
                            className={cn(
                              "px-3 py-2 rounded-2xl text-sm max-w-[88%] break-words leading-relaxed",
                              isMe
                                ? "bg-indigo-600 text-white rounded-tr-sm"
                                : "bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-tl-sm"
                            )}
                          >
                            <MathText text={msg.message} />
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={chatEndRef} />
                </div>

                {typingUsers.size > 0 && (
                  <div className="px-4 py-1 text-[11px] text-zinc-400 italic animate-pulse">
                    {typingUsers.size > 2
                      ? "Plusieurs personnes écrivent..."
                      : `${Array.from(typingUsers).join(", ")} écrit...`}
                  </div>
                )}

                {showMathBar && (
                  <div className="px-3 py-2 border-t border-zinc-800 bg-zinc-900/70 flex flex-wrap gap-1">
                    {CHAT_MATH_SNIPPETS.map((s) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setChatInput((prev) => `${prev}${prev ? " " : ""}${s.value}`)}
                        className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-zinc-800 hover:bg-indigo-600 text-zinc-200 hover:text-white transition-colors"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="p-3 border-t border-zinc-800 bg-zinc-950">
                  {!isTeacher && !securitySettings.allowChat ? (
                    <div className="text-center text-xs text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-xl py-2.5 flex items-center justify-center gap-2">
                      <Lock className="h-3.5 w-3.5" />
                      Discussion suspendue par l'enseignant
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        sendChat(chatInput);
                      }}
                      className="flex items-center gap-1.5"
                    >
                      <FileShare
                        onFileSelect={handleFileSelect}
                        uploaderName={localParticipant.name || userName}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowMathBar((m) => !m)}
                        className={cn(
                          "shrink-0",
                          showMathBar
                            ? "bg-indigo-600/25 text-indigo-300"
                            : "text-zinc-400 hover:text-white"
                        )}
                        title="Insérer une formule mathématique ($...$)"
                      >
                        <Sigma className="h-4 w-4" />
                      </Button>
                      <Input
                        value={chatInput}
                        onChange={(e) => {
                          setChatInput(e.target.value);
                          handleTyping();
                        }}
                        placeholder="Message ou formule $...$"
                        className="bg-zinc-900 border-zinc-800 text-zinc-100 text-sm rounded-xl"
                      />
                      <Button
                        type="submit"
                        size="icon"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white shrink-0 rounded-xl"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile In-Flow Controls Bar (never covers video tiles or chat input!) */}
      {isMobile && sidebarView === "none" && (
        <MobileControls
          isAudioEnabled={isMicrophoneEnabled}
          isVideoEnabled={isCameraEnabled}
          isHandRaised={isMyHandRaised}
          isScreenShareEnabled={isScreenShareEnabled}
          canSwitchCamera={canSwitchCamera}
          unreadCount={unreadCount}
          participantCount={participants.length}
          onToggleAudio={() => void handleToggleMic()}
          onToggleVideo={() => void handleToggleCamera()}
          onToggleHand={toggleRaiseHand}
          onSwitchCamera={() => void handleSwitchCamera()}
          onToggleScreenShare={() => void handleToggleScreenShare()}
          onOpenWhiteboard={() => setShowWhiteboard(true)}
          onLeave={() => void handleLeave()}
          onOpenChat={() => toggleSidebar("chat")}
          onOpenParticipants={() => toggleSidebar("participants")}
          onOpenMore={() => setShowToolsSheet(true)}
        />
      )}

      {/* Desktop Bottom Control Bar (compact 64px height so cameras get maximum room!) */}
      <div className="hidden md:flex items-center justify-between gap-2 px-3 lg:px-4 h-[64px] bg-zinc-900/95 backdrop-blur-xl border-t border-zinc-800 shrink-0 z-30">
        {/* Left: Audio & Video */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center bg-zinc-800/90 rounded-xl p-0.5 border border-zinc-700/70">
            <button
              type="button"
              onClick={() => void handleToggleMic()}
              className={cn(
                "px-3 h-9 rounded-lg flex items-center gap-1.5 text-xs font-semibold transition-all",
                isMicrophoneEnabled
                  ? isSpeaking
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "text-white hover:bg-zinc-700/70"
                  : "bg-rose-600/20 text-rose-400 hover:bg-rose-600/30"
              )}
              title="Activer / couper le micro (Ctrl+D)"
            >
              {isMicrophoneEnabled ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              <span className="hidden xl:inline">{isMicrophoneEnabled ? "Micro" : "Muet"}</span>
            </button>
            <MediaDeviceMenu kind="audioinput" />
          </div>

          <div className="flex items-center bg-zinc-800/90 rounded-xl p-0.5 border border-zinc-700/70">
            <button
              type="button"
              onClick={() => void handleToggleCamera()}
              className={cn(
                "px-3 h-9 rounded-lg flex items-center gap-1.5 text-xs font-semibold transition-all",
                isCameraEnabled
                  ? "text-white hover:bg-zinc-700/70"
                  : "bg-rose-600/20 text-rose-400 hover:bg-rose-600/30"
              )}
              title="Activer / arrêter la caméra (Ctrl+E)"
            >
              {isCameraEnabled ? <VideoIcon className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
              <span className="hidden xl:inline">{isCameraEnabled ? "Caméra" : "Arrêtée"}</span>
            </button>
            <MediaDeviceMenu
              kind="videoinput"
              mirrorLocal={mirrorLocal}
              onToggleMirror={handleToggleMirror}
              onOpenEffects={() => setShowBackgroundEffects(true)}
              onSwitchCamera={canSwitchCamera ? () => void handleSwitchCamera() : undefined}
              videoQuality={videoQuality}
              onChangeQuality={(q) => void handleChangeVideoQuality(q)}
            />
          </div>
        </div>

        {/* Center: Core Collaboration Controls */}
        <div className="flex items-center gap-1">
          {isTeacher && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex flex-col items-center gap-1 min-w-[60px] py-1.5 px-2 rounded-xl hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
                >
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-[10px] font-medium">Sécurité</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-950 border-zinc-800 text-zinc-200 w-64 mb-2" side="top">
                <DropdownMenuLabel className="text-xs text-zinc-400 uppercase tracking-wider">
                  Contrôles de sécurité
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-zinc-800" />
                <DropdownMenuCheckboxItem
                  checked={securitySettings.lockMeeting}
                  onCheckedChange={(c) => updateSecurity({ lockMeeting: !!c })}
                >
                  Verrouiller la réunion
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={securitySettings.enableWaitingRoom}
                  onCheckedChange={(c) => updateSecurity({ enableWaitingRoom: !!c })}
                >
                  Activer la salle d'attente
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator className="bg-zinc-800" />
                <DropdownMenuLabel className="text-[11px] text-zinc-400">
                  Autoriser les élèves à :
                </DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={securitySettings.allowShareScreen}
                  onCheckedChange={(c) => updateSecurity({ allowShareScreen: !!c })}
                >
                  Partager l'écran
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={securitySettings.allowChat}
                  onCheckedChange={(c) => updateSecurity({ allowChat: !!c })}
                >
                  Écrire dans la discussion
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={securitySettings.allowUnmute}
                  onCheckedChange={(c) => updateSecurity({ allowUnmute: !!c })}
                >
                  Réactiver leur micro
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          <ControlButton
            icon={Users}
            label="Membres"
            badge={participants.length}
            active={sidebarView === "participants"}
            onClick={() => toggleSidebar("participants")}
          />

          <ControlButton
            icon={MessageSquare}
            label="Discussion"
            badge={unreadCount > 0 ? unreadCount : undefined}
            badgeTone="danger"
            active={sidebarView === "chat"}
            onClick={() => toggleSidebar("chat")}
          />

          <div className="w-px h-7 bg-zinc-800 mx-1" />

          <ControlButton
            icon={MonitorUp}
            label={isScreenShareEnabled ? "Arrêter" : "Partager"}
            variant={isScreenShareEnabled ? "danger" : "success"}
            active={isScreenShareEnabled}
            onClick={() => void handleToggleScreenShare()}
          />

          <ControlButton
            icon={Sigma}
            label="Tableau"
            active={showWhiteboard}
            onClick={() => setShowWhiteboard((v) => !v)}
          />

          <ControlButton
            icon={Hand}
            label={isMyHandRaised ? "Baissée" : "Main"}
            active={isMyHandRaised}
            variant={isMyHandRaised ? "amber" : "default"}
            onClick={toggleRaiseHand}
          />

          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="flex flex-col items-center gap-1 min-w-[58px] py-1.5 px-2 rounded-xl hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 transition-colors"
              >
                <Smile className="h-5 w-5" />
                <span className="text-[10px] font-medium">Réagir</span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-2 bg-zinc-950 border-zinc-800 rounded-2xl shadow-2xl" side="top">
              <div className="flex gap-1">
                {QUICK_REACTIONS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    className="text-2xl hover:bg-zinc-800 p-2 rounded-xl transition-transform hover:scale-125"
                    onClick={() => {
                      sendData({ type: "reaction", emoji, senderName: localParticipant.name || userName });
                      spawnReaction(emoji, "Vous");
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <ControlButton
            icon={isRecording ? StopCircle : Disc}
            label={isRecording ? "Stop REC" : "Enreg."}
            variant={isRecording ? "danger" : "default"}
            active={isRecording}
            onClick={() => (isRecording ? stopLocalRecording() : void startLocalRecording())}
          />

          <ControlButton
            icon={MoreHorizontal}
            label="Outils"
            onClick={() => setShowToolsSheet(true)}
          />
        </div>

        {/* Right: Leave / End */}
        <div className="flex items-center shrink-0">
          {isTeacher ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl px-5 h-10 text-xs shadow-lg shadow-red-600/20">
                  Terminer
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-950 border-zinc-800 text-white w-56 mb-2" side="top" align="end">
                <DropdownMenuItem
                  onClick={() => void handleEndForAll()}
                  className="text-rose-400 focus:text-rose-300 focus:bg-rose-950/50 cursor-pointer font-semibold"
                >
                  Terminer le cours pour tous
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => void handleLeave()} className="cursor-pointer">
                  Quitter seulement
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              className="bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl px-5 h-10 text-xs shadow-lg shadow-red-600/20"
              onClick={() => void handleLeave()}
            >
              Quitter
            </Button>
          )}
        </div>
      </div>

      <RoomAudioRenderer />
    </div>
  );
}

function ControlButton({
  icon: Icon,
  label,
  onClick,
  badge,
  badgeTone = "neutral",
  active,
  variant = "default",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
  badge?: number;
  badgeTone?: "neutral" | "danger";
  active?: boolean;
  variant?: "default" | "danger" | "success" | "amber";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 min-w-[58px] py-1.5 px-2 rounded-xl transition-all relative active:scale-95",
        active ? "bg-zinc-800" : "hover:bg-zinc-800/80"
      )}
    >
      <div className="relative">
        <Icon
          className={cn(
            "h-5 w-5 transition-colors",
            variant === "danger"
              ? "text-rose-400"
              : variant === "success"
                ? "text-emerald-400"
                : variant === "amber"
                  ? "text-amber-400 animate-pulse"
                  : active
                    ? "text-indigo-400"
                    : "text-zinc-300"
          )}
        />
        {badge !== undefined && badge > 0 && (
          <span
            className={cn(
              "absolute -top-2 -right-3 h-4 min-w-[16px] flex items-center justify-center text-[9px] font-bold px-1 rounded-full border-2 border-zinc-900",
              badgeTone === "danger" ? "bg-rose-500 text-white" : "bg-zinc-700 text-white"
            )}
          >
            {badge}
          </span>
        )}
      </div>
      <span
        className={cn(
          "text-[10px] font-medium",
          variant === "danger"
            ? "text-rose-400"
            : variant === "success"
              ? "text-emerald-400"
              : variant === "amber"
                ? "text-amber-400"
                : active
                  ? "text-indigo-400"
                  : "text-zinc-400"
        )}
      >
        {label}
      </span>
    </button>
  );
}

function ParticipantsPanel({
  isTeacher,
  raisedHands,
  spotlightId,
  onInvite,
  onMuteAll,
  onMuteOne,
  onRemoveOne,
  onLowerHand,
  onPin,
  onSpotlight,
}: {
  isTeacher: boolean;
  raisedHands: Set<string>;
  spotlightId: string | null;
  onInvite: () => void;
  onMuteAll: () => void;
  onMuteOne: (id: string) => void;
  onRemoveOne: (id: string) => void;
  onLowerHand: (id: string) => void;
  onPin: (id: string) => void;
  onSpotlight: (id: string) => void;
}) {
  const participants = useParticipants();
  const { localParticipant } = useLocalParticipant();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...participants]
      .filter((p) => {
        if (!q) return true;
        return (p.name || p.identity).toLowerCase().includes(q);
      })
      .sort((a, b) => {
        const aHand = raisedHands.has(a.identity) ? 1 : 0;
        const bHand = raisedHands.has(b.identity) ? 1 : 0;
        if (aHand !== bHand) return bHand - aHand;
        const aHost = parseMeta(a.metadata).role === "TEACHER" ? 1 : 0;
        const bHost = parseMeta(b.metadata).role === "TEACHER" ? 1 : 0;
        if (aHost !== bHost) return bHost - aHost;
        return (a.name || a.identity).localeCompare(b.name || b.identity);
      });
  }, [participants, query, raisedHands]);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="p-2.5 border-b border-zinc-800/80">
        <div className="relative">
          <Search className="h-3.5 w-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un participant..."
            className="h-8 pl-8 text-xs bg-zinc-900 border-zinc-800 text-zinc-200 rounded-lg"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filtered.map((p) => {
          const isLocal = p.identity === localParticipant.identity;
          const isHandRaised = raisedHands.has(p.identity);
          const meta = parseMeta(p.metadata);
          const isHost = meta.role === "TEACHER";
          const displayName = p.name || p.identity;
          return (
            <ParticipantRow
              key={p.identity}
              participant={p}
              displayName={displayName}
              image={meta.image || ""}
              isLocal={isLocal}
              isHost={isHost}
              isTeacher={isTeacher}
              isHandRaised={isHandRaised}
              isSpotlighted={spotlightId === p.identity}
              onMute={() => onMuteOne(p.identity)}
              onRemove={() => onRemoveOne(p.identity)}
              onLowerHand={() => onLowerHand(p.identity)}
              onPin={() => onPin(p.identity)}
              onSpotlight={() => onSpotlight(p.identity)}
            />
          );
        })}
      </div>

      <div className={cn("p-3 border-t border-zinc-800 bg-zinc-900/70 grid gap-2", isTeacher ? "grid-cols-2" : "grid-cols-1")}>
        <Button
          variant="outline"
          size="sm"
          className="h-9 text-xs border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 gap-1.5"
          onClick={onInvite}
        >
          <Copy className="h-3.5 w-3.5" />
          Inviter
        </Button>
        {isTeacher && (
          <Button
            variant="destructive"
            size="sm"
            className="h-9 text-xs bg-rose-600/15 text-rose-400 hover:bg-rose-600/25 border border-rose-500/30 gap-1.5"
            onClick={onMuteAll}
          >
            <MicOff className="h-3.5 w-3.5" />
            Tout couper
          </Button>
        )}
      </div>
    </div>
  );
}

function ParticipantRow({
  participant,
  displayName,
  image,
  isLocal,
  isHost,
  isTeacher,
  isHandRaised,
  isSpotlighted,
  onMute,
  onRemove,
  onLowerHand,
  onPin,
  onSpotlight,
}: {
  participant: Participant;
  displayName: string;
  image: string;
  isLocal: boolean;
  isHost: boolean;
  isTeacher: boolean;
  isHandRaised: boolean;
  isSpotlighted: boolean;
  onMute: () => void;
  onRemove: () => void;
  onLowerHand: () => void;
  onPin: () => void;
  onSpotlight: () => void;
}) {
  const [micOn, setMicOn] = useState(participant.isMicrophoneEnabled);
  const [camOn, setCamOn] = useState(participant.isCameraEnabled);

  useEffect(() => {
    setMicOn(participant.isMicrophoneEnabled);
    setCamOn(participant.isCameraEnabled);
    const update = () => {
      setMicOn(participant.isMicrophoneEnabled);
      setCamOn(participant.isCameraEnabled);
    };
    participant.on(ParticipantEvent.TrackMuted, update);
    participant.on(ParticipantEvent.TrackUnmuted, update);
    participant.on(ParticipantEvent.TrackPublished, update);
    participant.on(ParticipantEvent.TrackUnpublished, update);
    return () => {
      participant.off(ParticipantEvent.TrackMuted, update);
      participant.off(ParticipantEvent.TrackUnmuted, update);
      participant.off(ParticipantEvent.TrackPublished, update);
      participant.off(ParticipantEvent.TrackUnpublished, update);
    };
  }, [participant]);

  return (
    <div className="flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-zinc-900 transition-colors">
      <div className="flex items-center gap-2.5 min-w-0">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarImage src={image} />
          <AvatarFallback className="bg-indigo-600/80 text-white text-xs font-bold">
            {displayName[0]?.toUpperCase() || "?"}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-zinc-100 truncate">{displayName}</span>
            {isLocal && <span className="text-[10px] text-zinc-500">(Vous)</span>}
            {isHost && (
              <GraduationCap className="h-3 w-3 text-indigo-400 shrink-0" />
            )}
          </div>
          {isHandRaised && (
            <span className="text-[10px] text-amber-400 font-semibold flex items-center gap-1">
              <Hand className="h-2.5 w-2.5" /> Main levée
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {camOn ? (
          <VideoIcon className="h-3.5 w-3.5 text-zinc-400" />
        ) : (
          <VideoOff className="h-3.5 w-3.5 text-rose-500" />
        )}
        {micOn ? (
          <Mic className="h-3.5 w-3.5 text-emerald-400" />
        ) : (
          <MicOff className="h-3.5 w-3.5 text-rose-500" />
        )}
        {isTeacher && !isLocal && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7 text-zinc-400 hover:text-white">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-zinc-950 border-zinc-800 text-zinc-200 w-48" align="end">
              <DropdownMenuItem onClick={onMute} className="cursor-pointer text-xs gap-2">
                <MicOff className="h-3.5 w-3.5 text-amber-400" /> Couper le micro
              </DropdownMenuItem>
              {isHandRaised && (
                <DropdownMenuItem onClick={onLowerHand} className="cursor-pointer text-xs gap-2">
                  <Hand className="h-3.5 w-3.5 text-amber-400" /> Baisser la main
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={onPin} className="cursor-pointer text-xs gap-2">
                <NagchiRedEmblemIcon size={14} className="bg-emerald-400" /> Épingler
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onSpotlight} className="cursor-pointer text-xs gap-2">
                <NagchiRedEmblemIcon size={14} />
                {isSpotlighted ? "Retirer projecteur" : "Mettre en projecteur"}
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-zinc-800" />
              <DropdownMenuItem
                onClick={onRemove}
                className="cursor-pointer text-xs gap-2 text-rose-400 focus:text-rose-300 focus:bg-rose-950/40"
              >
                <UserX className="h-3.5 w-3.5" /> Exclure du cours
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  );
}

function MediaDeviceMenu({
  kind,
  mirrorLocal,
  onToggleMirror,
  onOpenEffects,
  onSwitchCamera,
  videoQuality = "auto",
  onChangeQuality,
}: {
  kind: "audioinput" | "videoinput";
  mirrorLocal?: boolean;
  onToggleMirror?: () => void;
  onOpenEffects?: () => void;
  onSwitchCamera?: () => void;
  videoQuality?: "auto" | "1080p" | "720p" | "360p";
  onChangeQuality?: (q: "auto" | "1080p" | "720p" | "360p") => void;
}) {
  const { devices, activeDeviceId, setActiveMediaDevice } = useMediaDeviceSelect({ kind });
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="h-9 w-6 hover:bg-zinc-700/70 rounded-r-lg flex items-center justify-center text-zinc-400 border-l border-zinc-700/70"
          title={kind === "audioinput" ? "Changer de micro" : "Paramètres caméra"}
        >
          <ChevronUp className="h-3 w-3" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="bg-zinc-950 text-zinc-200 border-zinc-800 mb-2 min-w-[240px]" side="top" align="start">
        <DropdownMenuLabel className="text-[11px] text-zinc-400 uppercase tracking-wider">
          {kind === "audioinput" ? "Microphone" : "Caméra"}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-zinc-800" />
        {devices.map((device) => (
          <DropdownMenuItem
            key={device.deviceId}
            className={cn(
              "cursor-pointer text-xs flex items-center justify-between gap-2",
              activeDeviceId === device.deviceId && "text-indigo-400 font-semibold"
            )}
            onClick={() => {
              setActiveMediaDevice(device.deviceId);
              setOpen(false);
            }}
          >
            <span className="truncate">{device.label || `Périphérique ${device.deviceId.slice(0, 5)}`}</span>
            {activeDeviceId === device.deviceId && <Check className="h-3.5 w-3.5 shrink-0" />}
          </DropdownMenuItem>
        ))}
        {devices.length === 0 && (
          <div className="p-2 text-xs text-zinc-500 italic">Aucun périphérique détecté</div>
        )}

        {kind === "videoinput" && (
          <>
            <DropdownMenuSeparator className="bg-zinc-800" />
            <DropdownMenuLabel className="text-[11px] text-zinc-400 uppercase tracking-wider">
              Apparence &amp; Qualité
            </DropdownMenuLabel>
            {onToggleMirror && (
              <DropdownMenuCheckboxItem
                checked={!!mirrorLocal}
                onCheckedChange={() => {
                  onToggleMirror();
                }}
                className="text-xs cursor-pointer"
              >
                <FlipHorizontal className="h-3.5 w-3.5 mr-2 text-indigo-400" />
                Miroir vidéo
              </DropdownMenuCheckboxItem>
            )}
            {onSwitchCamera && (
              <DropdownMenuItem
                onClick={() => {
                  onSwitchCamera();
                  setOpen(false);
                }}
                className="text-xs cursor-pointer gap-2"
              >
                <SwitchCamera className="h-3.5 w-3.5 text-emerald-400" />
                Basculer la caméra
              </DropdownMenuItem>
            )}
            {onOpenEffects && (
              <DropdownMenuItem
                onClick={() => {
                  onOpenEffects();
                  setOpen(false);
                }}
                className="text-xs cursor-pointer gap-2"
              >
                <Palette className="h-3.5 w-3.5 text-violet-400" />
                Effets d&apos;arrière-plan
              </DropdownMenuItem>
            )}
            {onChangeQuality && (
              <>
                <DropdownMenuSeparator className="bg-zinc-800" />
                <div className="px-2 py-1.5 flex items-center gap-1">
                  {(["auto", "1080p", "720p", "360p"] as const).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => {
                        onChangeQuality(q);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex-1 text-[10px] font-bold py-1 rounded-md border transition-colors",
                        videoQuality === q
                          ? "bg-indigo-600 border-indigo-400 text-white"
                          : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                      )}
                    >
                      {q === "auto" ? "Auto" : q}
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
