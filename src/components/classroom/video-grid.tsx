"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Participant, RoomEvent, Track } from "livekit-client";
import {
  useParticipants,
  useLocalParticipant,
  useRoomContext,
  VideoTrack,
  ConnectionQualityIndicator,
} from "@livekit/components-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { NagchiRedEmblemIcon } from "@/components/ui/math-sophos-logo";
import {
  Mic,
  MicOff,
  Pin,
  PinOff,
  Maximize,
  Minimize,
  Hand,
  MonitorUp,
  MonitorOff,
  GraduationCap,
  FlipHorizontal,
  SwitchCamera,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Expand,
  Shrink,
  VideoOff,
} from "lucide-react";

interface VideoGridProps {
  viewMode: "gallery" | "speaker";
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  isMobile?: boolean;
  raisedHands?: Set<string>;
  pinnedParticipantId?: string | null;
  spotlightedParticipantId?: string | null;
  onPinChange?: (identity: string | null) => void;
  mirrorLocal?: boolean;
  onToggleMirror?: () => void;
  onSwitchCamera?: () => void;
  canSwitchCamera?: boolean;
  onStopScreenShare?: () => void;
}

function parseParticipantMeta(metadata?: string): { role?: string; image?: string | null } {
  if (!metadata) return {};
  try {
    return JSON.parse(metadata);
  } catch {
    return {};
  }
}

function SpeakingBars() {
  return (
    <span className="inline-flex items-end gap-[2px] h-3 w-3 shrink-0" aria-hidden="true">
      <span className="w-[2.5px] bg-emerald-400 rounded-full animate-[nagchi-eq_0.7s_ease-in-out_infinite] h-[45%]" />
      <span className="w-[2.5px] bg-emerald-400 rounded-full animate-[nagchi-eq_0.55s_ease-in-out_0.15s_infinite] h-full" />
      <span className="w-[2.5px] bg-emerald-400 rounded-full animate-[nagchi-eq_0.65s_ease-in-out_0.3s_infinite] h-[65%]" />
    </span>
  );
}

interface ParticipantTileProps {
  participant: Participant;
  isLocal: boolean;
  isPinned: boolean;
  isSpotlighted: boolean;
  isSpeaking: boolean;
  isHandRaised: boolean;
  isFullscreen: boolean;
  fitMode: "auto" | "cover" | "contain";
  mirrorLocal: boolean;
  compact?: boolean;
  onTogglePin: () => void;
  onToggleFit: () => void;
  onToggleFullscreen: () => void;
  onToggleMirror?: () => void;
  onSwitchCamera?: () => void;
  canSwitchCamera?: boolean;
}

function ParticipantTile({
  participant,
  isLocal,
  isPinned,
  isSpotlighted,
  isSpeaking,
  isHandRaised,
  isFullscreen,
  fitMode,
  mirrorLocal,
  compact = false,
  onTogglePin,
  onToggleFit,
  onToggleFullscreen,
  onToggleMirror,
  onSwitchCamera,
  canSwitchCamera,
}: ParticipantTileProps) {
  const tileRef = useRef<HTMLDivElement>(null);
  const cameraPub = participant.getTrackPublication(Track.Source.Camera);
  const micPub = participant.getTrackPublication(Track.Source.Microphone);

  const isVideoReady =
    !!cameraPub && !!cameraPub.track && !cameraPub.isMuted && (isLocal || cameraPub.isSubscribed);
  const isAudioEnabled =
    !!micPub && !micPub.isMuted && (isLocal || micPub.isSubscribed || participant.isMicrophoneEnabled);

  const meta = parseParticipantMeta(participant.metadata);
  const isHost = meta.role === "TEACHER";
  const displayName = participant.name || participant.identity;

  // Detect portrait phone cameras dynamically so they are never awkwardly sliced into narrow strips
  const [isPortraitVideo, setIsPortraitVideo] = useState(() => {
    const dims = cameraPub?.dimensions;
    return !!(dims && dims.height > dims.width * 1.05);
  });

  useEffect(() => {
    const el = tileRef.current;
    if (!el || !isVideoReady) return;

    const updateOrientation = () => {
      const videoEl = el.querySelector("video");
      if (videoEl && videoEl.videoWidth > 0 && videoEl.videoHeight > 0) {
        setIsPortraitVideo(videoEl.videoHeight > videoEl.videoWidth * 1.05);
        return;
      }
      const dims = cameraPub?.dimensions;
      if (dims && dims.width > 0 && dims.height > 0) {
        setIsPortraitVideo(dims.height > dims.width * 1.05);
      }
    };

    updateOrientation();
    el.addEventListener("loadedmetadata", updateOrientation, true);
    el.addEventListener("resize", updateOrientation, true);
    const interval = setTimeout(updateOrientation, 800);
    return () => {
      el.removeEventListener("loadedmetadata", updateOrientation, true);
      el.removeEventListener("resize", updateOrientation, true);
      clearTimeout(interval);
    };
  }, [isVideoReady, cameraPub?.trackSid, cameraPub?.dimensions]);

  // Smart default: portrait feeds use `contain` over ambient studio background; landscape feeds use `cover` biased upward toward faces
  const effectiveFit: "cover" | "contain" =
    fitMode === "auto" ? (isPortraitVideo ? "contain" : "cover") : fitMode;

  return (
    <div
      ref={tileRef}
      onDoubleClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        onTogglePin();
      }}
      className={cn(
        "relative w-full h-full min-h-0 rounded-2xl overflow-hidden border transition-all duration-200 group/tile shadow-xl select-none",
        "bg-[radial-gradient(ellipse_at_center,_#18181b_0%,_#09090b_100%)]",
        compact ? "cursor-pointer hover:border-indigo-400/70" : "",
        isSpotlighted
          ? "border-amber-400 ring-2 ring-amber-400/40"
          : isPinned
            ? "border-emerald-400/90 ring-2 ring-emerald-500/30"
            : isSpeaking
              ? "border-emerald-400/80 ring-2 ring-emerald-400/25"
              : "border-zinc-800/90 hover:border-zinc-600/80"
      )}
      title={compact ? "Cliquer ou double-cliquer pour épingler" : "Double-cliquer pour épingler / détacher"}
      onClick={compact ? onTogglePin : undefined}
    >
      {/* Subtle Ambient Aura Behind Portrait Videos */}
      {isVideoReady && effectiveFit === "contain" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_rgba(99,102,241,0.16),_rgba(9,9,11,0.92)_72%)] pointer-events-none"
        />
      )}

      {/* Camera Feed or Studio Avatar */}
      {isVideoReady && cameraPub ? (
        <VideoTrack
          trackRef={{
            participant,
            source: Track.Source.Camera,
            publication: cameraPub,
          }}
          className={cn(
            "relative z-[1] w-full h-full transition-all duration-200",
            effectiveFit === "contain" ? "object-contain" : "object-cover object-[center_22%]",
            isLocal && mirrorLocal && "-scale-x-100"
          )}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,_#1e1b4b_0%,_#0f172a_55%,_#09090b_100%)] gap-2.5">
          <div className="relative">
            {isSpeaking && (
              <span className="absolute -inset-2 rounded-full border-2 border-emerald-400/60 animate-ping pointer-events-none" />
            )}
            <Avatar
              className={cn(
                "border-2 shadow-2xl transition-transform duration-200",
                compact ? "h-11 w-11" : "h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28",
                isSpeaking ? "border-emerald-400 scale-105" : "border-zinc-700/80"
              )}
            >
              <AvatarImage src={meta.image || ""} />
              <AvatarFallback
                className={cn(
                  "bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-700 text-white font-bold",
                  compact ? "text-sm" : "text-2xl sm:text-3xl lg:text-4xl"
                )}
              >
                {displayName[0]?.toUpperCase() || "?"}
              </AvatarFallback>
            </Avatar>
          </div>
          {!compact && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 bg-black/40 border border-white/10 px-2.5 py-0.5 rounded-full">
              <VideoOff className="h-3 w-3 text-zinc-500" />
              Caméra désactivée
            </span>
          )}
        </div>
      )}

      {/* Top Overlay Badges */}
      <div className="absolute top-0 left-0 right-0 z-10 p-2 bg-gradient-to-b from-black/70 via-black/25 to-transparent flex items-start justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5 flex-wrap">
          {isHandRaised && (
            <Badge className="bg-amber-400 text-black font-bold text-[10px] px-1.5 py-0.5 gap-1 animate-bounce shadow-md">
              <Hand className="h-3 w-3" />
              {!compact && "Main levée"}
            </Badge>
          )}
          {isHost && (
            <Badge className="bg-indigo-600/90 text-white border border-indigo-400/40 text-[10px] font-bold px-1.5 py-0.5 gap-1 backdrop-blur-sm shadow">
              <GraduationCap className="h-3 w-3" />
              {!compact && "Prof"}
            </Badge>
          )}
          {isSpotlighted && (
            <Badge className="bg-rose-500/20 text-rose-200 border border-rose-400/40 text-[10px] font-bold px-1.5 py-0.5 gap-1 backdrop-blur-sm">
              <NagchiRedEmblemIcon size={11} />
              {!compact && "Projecteur"}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {isPinned && (
            <span className="h-6 w-6 rounded-full bg-emerald-600/95 text-white flex items-center justify-center shadow-lg border border-emerald-300/40">
              <Pin className="h-3 w-3" />
            </span>
          )}
          <div className="bg-black/50 rounded-lg p-1 backdrop-blur-md border border-white/10">
            <ConnectionQualityIndicator participant={participant} />
          </div>
        </div>
      </div>

      {/* Bottom Name Pill + Camera Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-2 sm:p-2.5 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-end justify-between gap-2">
        <div
          className={cn(
            "flex items-center gap-1.5 backdrop-blur-md px-2.5 py-1 rounded-xl border max-w-[72%] shadow-lg",
            isSpeaking
              ? "bg-emerald-950/75 border-emerald-400/40"
              : "bg-black/55 border-white/10"
          )}
        >
          {isAudioEnabled ? (
            isSpeaking ? (
              <SpeakingBars />
            ) : (
              <Mic className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            )
          ) : (
            <MicOff className="h-3.5 w-3.5 shrink-0 text-rose-400" />
          )}
          <span className={cn("font-semibold text-white truncate", compact ? "text-[10px]" : "text-xs")}>
            {displayName}
            {isLocal && !compact && (
              <span className="text-zinc-300/90 font-normal ml-1">(Vous)</span>
            )}
          </span>
        </div>

        {!compact && (
          <div
            className={cn(
              "flex items-center gap-1 bg-black/55 backdrop-blur-md p-1 rounded-xl border border-white/10 shadow-lg transition-opacity duration-150",
              "opacity-100 sm:opacity-0 sm:group-hover/tile:opacity-100 focus-within:opacity-100"
            )}
          >
            {isVideoReady && isLocal && onToggleMirror && (
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "h-7 w-7 rounded-lg hover:bg-white/15 text-white",
                  mirrorLocal && "text-indigo-300 bg-indigo-500/20"
                )}
                onClick={onToggleMirror}
                title={mirrorLocal ? "Désactiver le miroir" : "Activer le miroir"}
              >
                <FlipHorizontal className="h-3.5 w-3.5" />
              </Button>
            )}
            {isVideoReady && isLocal && canSwitchCamera && onSwitchCamera && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-lg hover:bg-white/15 text-white"
                onClick={onSwitchCamera}
                title="Changer de caméra (avant / arrière)"
              >
                <SwitchCamera className="h-3.5 w-3.5" />
              </Button>
            )}
            {isVideoReady && (
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "h-7 w-7 rounded-lg hover:bg-white/15 text-white",
                  effectiveFit === "contain" && "text-amber-300 bg-amber-500/15"
                )}
                onClick={onToggleFit}
                title={
                  effectiveFit === "contain"
                    ? "Remplir le cadre (zoomer)"
                    : "Adapter l'image entière (sans couper)"
                }
              >
                {effectiveFit === "contain" ? (
                  <Expand className="h-3.5 w-3.5" />
                ) : (
                  <Shrink className="h-3.5 w-3.5" />
                )}
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg hover:bg-white/15 text-white"
              onClick={onTogglePin}
              title={isPinned ? "Détacher" : "Épingler"}
            >
              {isPinned ? (
                <PinOff className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Pin className="h-3.5 w-3.5" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-lg hover:bg-white/15 text-white"
              onClick={() => {
                if (!isPinned) onTogglePin();
                onToggleFullscreen();
              }}
              title={isFullscreen ? "Quitter le plein écran" : "Plein écran"}
            >
              {isFullscreen ? (
                <Minimize className="h-3.5 w-3.5" />
              ) : (
                <Maximize className="h-3.5 w-3.5" />
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function VideoGrid({
  viewMode,
  isFullscreen,
  onToggleFullscreen,
  isMobile = false,
  raisedHands,
  pinnedParticipantId,
  spotlightedParticipantId,
  onPinChange,
  mirrorLocal = true,
  onToggleMirror,
  onSwitchCamera,
  canSwitchCamera = false,
  onStopScreenShare,
}: VideoGridProps) {
  const room = useRoomContext();
  const allParticipants = useParticipants();
  const { localParticipant } = useLocalParticipant();
  const [internalPin, setInternalPin] = useState<string | null>(null);
  const [activeSpeakerId, setActiveSpeakerId] = useState<string | null>(null);
  const [fitOverrides, setFitOverrides] = useState<Record<string, "cover" | "contain">>({});
  const [screenFit, setScreenFit] = useState<"contain" | "cover">("contain");
  const [screenZoom, setScreenZoom] = useState<number>(1);
  const gridRef = useRef<HTMLDivElement>(null);

  const effectivePin = pinnedParticipantId !== undefined ? pinnedParticipantId : internalPin;
  const setPin = (identity: string | null) => {
    if (onPinChange) onPinChange(identity);
    else setInternalPin(identity);
  };

  const toggleParticipantFit = (identity: string) => {
    setFitOverrides((prev) => {
      const current = prev[identity];
      const next: "cover" | "contain" = current === "contain" ? "cover" : "contain";
      return { ...prev, [identity]: next };
    });
  };

  // Track active speakers properly with cleanup (no listener leaks!)
  useEffect(() => {
    const onActiveSpeakers = (speakers: Participant[]) => {
      if (speakers.length > 0) {
        setActiveSpeakerId(speakers[0].identity);
      }
    };
    room.on(RoomEvent.ActiveSpeakersChanged, onActiveSpeakers);
    return () => {
      room.off(RoomEvent.ActiveSpeakersChanged, onActiveSpeakers);
    };
  }, [room]);

  // Detect any active screen share publication across ALL participants
  const screenShareEntry = useMemo(() => {
    for (const p of allParticipants) {
      const pub = p.getTrackPublication(Track.Source.ScreenShare);
      if (pub && pub.track && !pub.isMuted && (p.isLocal || pub.isSubscribed)) {
        return { participant: p, publication: pub };
      }
    }
    return null;
  }, [allParticipants]);

  // Reset zoom when screen share stops/changes
  useEffect(() => {
    setScreenZoom(1);
    setScreenFit("contain");
  }, [screenShareEntry?.publication?.trackSid]);

  const sortedParticipants = useMemo(() => {
    return [...allParticipants].sort((a, b) => {
      const aHand = raisedHands?.has(a.identity) ? 1 : 0;
      const bHand = raisedHands?.has(b.identity) ? 1 : 0;
      if (aHand !== bHand) return bHand - aHand;
      const aRole = parseParticipantMeta(a.metadata).role === "TEACHER" ? 1 : 0;
      const bRole = parseParticipantMeta(b.metadata).role === "TEACHER" ? 1 : 0;
      if (aRole !== bRole) return bRole - aRole;
      if (a.isLocal !== b.isLocal) return a.isLocal ? -1 : 1;
      return 0;
    });
  }, [allParticipants, raisedHands]);

  const buildTile = (participant: Participant, compact = false) => {
    const isLocal = participant.identity === localParticipant?.identity;
    const isPinned = effectivePin === participant.identity;
    const isSpotlighted = spotlightedParticipantId === participant.identity;
    const isSpeaking = participant.isSpeaking || activeSpeakerId === participant.identity;
    const isHandRaised = raisedHands?.has(participant.identity) ?? false;

    return (
      <ParticipantTile
        key={participant.identity}
        participant={participant}
        isLocal={isLocal}
        isPinned={isPinned}
        isSpotlighted={isSpotlighted}
        isSpeaking={isSpeaking}
        isHandRaised={isHandRaised}
        isFullscreen={isFullscreen}
        fitMode={fitOverrides[participant.identity] || "auto"}
        mirrorLocal={mirrorLocal}
        compact={compact}
        onTogglePin={() => setPin(isPinned ? null : participant.identity)}
        onToggleFit={() => toggleParticipantFit(participant.identity)}
        onToggleFullscreen={onToggleFullscreen}
        onToggleMirror={onToggleMirror}
        onSwitchCamera={onSwitchCamera}
        canSwitchCamera={canSwitchCamera}
      />
    );
  };

  // Priority 1: Active Screen Share stage (full-height main canvas + side filmstrip on desktop)
  if (screenShareEntry) {
    const isMyShare = screenShareEntry.participant.isLocal;
    return (
      <div className="h-full w-full min-h-0 flex flex-col lg:flex-row gap-2 p-2 pt-12">
        {/* Main Screen Share Stage */}
        <div
          onDoubleClick={(e) => {
            if ((e.target as HTMLElement).closest("button")) return;
            onToggleFullscreen();
          }}
          className="flex-1 min-w-0 min-h-0 relative rounded-2xl overflow-hidden bg-zinc-950 border border-emerald-500/50 shadow-2xl flex flex-col"
        >
          {/* Floating Screen Share Control Bar */}
          <div className="absolute top-2.5 left-2.5 right-2.5 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="pointer-events-auto inline-flex items-center gap-2 bg-emerald-600/90 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg backdrop-blur-md border border-emerald-300/30 max-w-[65%]">
              <span className="h-2 w-2 rounded-full bg-white animate-pulse shrink-0" />
              <MonitorUp className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                Écran de {screenShareEntry.participant.name || screenShareEntry.participant.identity}
                {isMyShare ? " (Vous)" : ""}
              </span>
            </div>

            <div className="pointer-events-auto inline-flex items-center gap-1 bg-black/70 backdrop-blur-md p-1 rounded-xl border border-white/15 shadow-xl">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-lg text-white hover:bg-white/15"
                onClick={() => setScreenZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                disabled={screenZoom <= 1}
                title="Zoom arrière"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </Button>
              <span className="text-[11px] font-mono font-semibold text-zinc-200 px-1 min-w-[38px] text-center">
                {Math.round(screenZoom * 100)}%
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-lg text-white hover:bg-white/15"
                onClick={() => setScreenZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                disabled={screenZoom >= 2.5}
                title="Zoom avant (pour lire les formules)"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </Button>
              {screenZoom > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 rounded-lg text-amber-300 hover:bg-white/15"
                  onClick={() => setScreenZoom(1)}
                  title="Réinitialiser le zoom"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </Button>
              )}
              <span className="w-px h-4 bg-white/15 mx-0.5" />
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "h-7 w-7 rounded-lg text-white hover:bg-white/15",
                  screenFit === "cover" && "text-amber-300 bg-amber-500/15"
                )}
                onClick={() => setScreenFit((f) => (f === "contain" ? "cover" : "contain"))}
                title={screenFit === "contain" ? "Remplir l'écran" : "Adapter (tout voir)"}
              >
                {screenFit === "contain" ? <Expand className="h-3.5 w-3.5" /> : <Shrink className="h-3.5 w-3.5" />}
              </Button>
              {isMyShare && onStopScreenShare && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={onStopScreenShare}
                  className="h-7 px-2.5 rounded-lg text-[11px] font-semibold gap-1 bg-rose-600 hover:bg-rose-700"
                >
                  <MonitorOff className="h-3 w-3" />
                  <span className="hidden sm:inline">Arrêter</span>
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleFullscreen}
                className="h-7 w-7 rounded-lg text-white hover:bg-white/15"
                title={isFullscreen ? "Quitter le plein écran" : "Plein écran"}
              >
                {isFullscreen ? <Minimize className="h-3.5 w-3.5" /> : <Maximize className="h-3.5 w-3.5" />}
              </Button>
            </div>
          </div>

          {/* Zoomable & Pannable Screen Canvas */}
          <div className={cn("w-full h-full min-h-0 flex items-center justify-center", screenZoom > 1 ? "overflow-auto" : "overflow-hidden")}>
            <div
              className="transition-transform duration-150 origin-top-left w-full h-full flex items-center justify-center"
              style={
                screenZoom > 1
                  ? { width: `${screenZoom * 100}%`, height: `${screenZoom * 100}%`, flexShrink: 0 }
                  : undefined
              }
            >
              <VideoTrack
                trackRef={{
                  participant: screenShareEntry.participant,
                  source: Track.Source.ScreenShare,
                  publication: screenShareEntry.publication,
                }}
                className={cn(
                  "w-full h-full bg-zinc-950",
                  screenFit === "cover" ? "object-cover" : "object-contain"
                )}
              />
            </div>
          </div>
        </div>

        {/* Adaptive Filmstrip: Right Vertical Rail on Desktop, Compact Bottom Strip on Mobile/Tablet */}
        {sortedParticipants.length > 0 && (
          <div className="flex lg:flex-col gap-2 shrink-0 h-24 sm:h-28 lg:h-full lg:w-52 xl:w-64 overflow-x-auto lg:overflow-x-hidden lg:overflow-y-auto pb-0.5 lg:pb-0 lg:pr-0.5">
            {sortedParticipants.map((p) => (
              <div
                key={p.identity}
                className="shrink-0 h-full aspect-[4/3] sm:aspect-video lg:h-auto lg:w-full lg:aspect-video"
              >
                {buildTile(p, true)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Priority 2: Speaker / Spotlight / Pinned View (side vertical filmstrip on desktop so faces are NEVER squished!)
  const pinnedObj = effectivePin ? allParticipants.find((p) => p.identity === effectivePin) : null;
  const spotlightObj = spotlightedParticipantId
    ? allParticipants.find((p) => p.identity === spotlightedParticipantId)
    : null;
  const activeObj = activeSpeakerId ? allParticipants.find((p) => p.identity === activeSpeakerId) : null;
  const remoteFallback = allParticipants.find((p) => !p.isLocal) || allParticipants[0];

  if (viewMode === "speaker" || spotlightObj || pinnedObj) {
    const mainParticipant = pinnedObj || spotlightObj || activeObj || remoteFallback;
    const others = mainParticipant
      ? sortedParticipants.filter((p) => p.identity !== mainParticipant.identity)
      : [];

    if (!mainParticipant) {
      return (
        <div className="h-full w-full flex items-center justify-center text-zinc-400 text-sm">
          En attente de participants...
        </div>
      );
    }

    return (
      <div className="h-full w-full min-h-0 flex flex-col lg:flex-row gap-2.5 p-2 sm:p-3 pt-12">
        {/* Main Spotlight Stage — gets full vertical height! */}
        <div className="flex-1 min-w-0 min-h-0 flex items-center justify-center">
          <div className="w-full h-full max-w-[1400px] min-h-0">
            {buildTile(mainParticipant, false)}
          </div>
        </div>

        {/* Right Side Filmstrip on Desktop, Horizontal Strip on Mobile */}
        {others.length > 0 && (
          <div className="flex lg:flex-col gap-2 shrink-0 h-24 sm:h-28 lg:h-full lg:w-52 xl:w-64 overflow-x-auto lg:overflow-x-hidden lg:overflow-y-auto justify-start lg:justify-center">
            {others.map((p) => (
              <div
                key={p.identity}
                className="shrink-0 h-full aspect-[4/3] sm:aspect-video lg:h-auto lg:w-full lg:aspect-video"
              >
                {buildTile(p, true)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Priority 3: Adaptive Gallery View (balanced proportions on phone, laptop & desktop)
  const count = sortedParticipants.length;
  const getGridLayout = (n: number) => {
    if (isMobile) {
      if (n <= 1) return "grid-cols-1 grid-rows-1";
      if (n === 2) return "grid-cols-1 grid-rows-2";
      return "grid-cols-2 auto-rows-fr";
    }
    if (n <= 1) return "grid-cols-1 max-w-5xl mx-auto";
    if (n === 2) return "grid-cols-1 sm:grid-cols-2";
    if (n <= 4) return "grid-cols-2 grid-rows-2";
    if (n <= 6) return "grid-cols-2 lg:grid-cols-3 auto-rows-fr";
    if (n <= 9) return "grid-cols-3 auto-rows-fr";
    if (n <= 16) return "grid-cols-4 auto-rows-fr";
    return "grid-cols-5 auto-rows-fr";
  };

  return (
    <div
      ref={gridRef}
      className={cn(
        "h-full w-full min-h-0 p-2 sm:p-3 pt-12 grid gap-2 sm:gap-3 items-stretch",
        count <= 4 ? "overflow-hidden" : "overflow-y-auto",
        getGridLayout(count)
      )}
    >
      {sortedParticipants.map((p) => (
        <div key={p.identity} className="min-h-0 min-w-0 h-full w-full flex items-center justify-center">
          {buildTile(p, false)}
        </div>
      ))}
    </div>
  );
}
