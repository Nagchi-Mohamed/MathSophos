"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Participant, ParticipantEvent, RoomEvent, Track } from "livekit-client";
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
import {
  Mic,
  MicOff,
  Pin,
  PinOff,
  Maximize,
  Minimize,
  Hand,
  MonitorUp,
  GraduationCap,
  Sparkles,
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
}

function parseParticipantMeta(metadata?: string): { role?: string; image?: string | null } {
  if (!metadata) return {};
  try {
    return JSON.parse(metadata);
  } catch {
    return {};
  }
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
}: VideoGridProps) {
  const room = useRoomContext();
  const allParticipants = useParticipants();
  const { localParticipant } = useLocalParticipant();
  const [internalPin, setInternalPin] = useState<string | null>(null);
  const [activeSpeakerId, setActiveSpeakerId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const effectivePin = pinnedParticipantId !== undefined ? pinnedParticipantId : internalPin;
  const setPin = (identity: string | null) => {
    if (onPinChange) onPinChange(identity);
    else setInternalPin(identity);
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

  // Calculate optimal gallery grid classes
  const getGridLayout = (count: number) => {
    if (isMobile) {
      if (count <= 2) return "grid-cols-1";
      return "grid-cols-2";
    }
    if (count <= 1) return "grid-cols-1";
    if (count <= 2) return "grid-cols-2";
    if (count <= 4) return "grid-cols-2";
    if (count <= 9) return "grid-cols-3";
    if (count <= 16) return "grid-cols-4";
    return "grid-cols-5";
  };

  const renderTile = (
    participant: Participant,
    options?: { fitContainer?: boolean; compact?: boolean }
  ) => {
    const isLocal = participant.identity === localParticipant?.identity;
    const cameraPub = participant.getTrackPublication(Track.Source.Camera);
    const micPub = participant.getTrackPublication(Track.Source.Microphone);
    const isVideoReady =
      !!cameraPub && !!cameraPub.track && !cameraPub.isMuted && (isLocal || cameraPub.isSubscribed);
    const isAudioEnabled =
      !!micPub && !micPub.isMuted && (isLocal || micPub.isSubscribed || participant.isMicrophoneEnabled);

    const isPinned = effectivePin === participant.identity;
    const isSpotlighted = spotlightedParticipantId === participant.identity;
    const isSpeaking = participant.isSpeaking || activeSpeakerId === participant.identity;
    const isHandRaised = raisedHands?.has(participant.identity) ?? false;
    const meta = parseParticipantMeta(participant.metadata);
    const isHost = meta.role === "TEACHER";
    const displayName = participant.name || participant.identity;

    return (
      <div
        key={participant.identity}
        className={cn(
          "relative rounded-2xl overflow-hidden bg-zinc-900 border-2 transition-all duration-200 group/tile shadow-lg",
          options?.fitContainer ? "w-full h-full" : options?.compact ? "h-full aspect-video" : "aspect-video w-full h-full",
          isSpotlighted
            ? "border-amber-400 ring-2 ring-amber-400/40"
            : isPinned
              ? "border-emerald-500 ring-2 ring-emerald-500/35"
              : isSpeaking
                ? "border-blue-500 ring-2 ring-blue-500/35"
                : "border-zinc-800/90 hover:border-zinc-600"
        )}
      >
        {/* Camera Feed or Avatar */}
        {isVideoReady && cameraPub ? (
          <VideoTrack
            trackRef={{
              participant,
              source: Track.Source.Camera,
              publication: cameraPub,
            }}
            className={cn(
              "w-full h-full object-cover",
              isLocal && mirrorLocal && "-scale-x-100"
            )}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-900 to-indigo-950/60 gap-2">
            <Avatar
              className={cn(
                "border-2 shadow-xl",
                options?.compact ? "h-10 w-10" : "h-20 w-20 sm:h-24 sm:w-24",
                isSpeaking ? "border-blue-500 scale-105 transition-transform" : "border-zinc-700"
              )}
            >
              <AvatarImage src={meta.image || ""} />
              <AvatarFallback
                className={cn(
                  "bg-gradient-to-br from-indigo-600 to-blue-700 text-white font-bold",
                  options?.compact ? "text-sm" : "text-2xl sm:text-3xl"
                )}
              >
                {displayName[0]?.toUpperCase() || "?"}
              </AvatarFallback>
            </Avatar>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-0 left-0 right-0 p-2 bg-gradient-to-b from-black/65 to-transparent flex items-start justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            {isHandRaised && (
              <Badge className="bg-amber-500 text-black font-bold text-[10px] px-1.5 py-0.5 gap-1 animate-bounce shadow-md">
                <Hand className="h-3 w-3" />
                {!options?.compact && "Main levée"}
              </Badge>
            )}
            {isHost && (
              <Badge className="bg-indigo-600/90 text-white border border-indigo-400/40 text-[10px] font-bold px-1.5 py-0.5 gap-1 backdrop-blur-sm">
                <GraduationCap className="h-3 w-3" />
                {!options?.compact && "Prof"}
              </Badge>
            )}
            {isSpotlighted && (
              <Badge className="bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[10px] font-bold px-1.5 py-0.5 gap-1 backdrop-blur-sm">
                <Sparkles className="h-3 w-3" />
                {!options?.compact && "Projecteur"}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {isPinned && (
              <span className="h-6 w-6 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow">
                <Pin className="h-3 w-3" />
              </span>
            )}
            <div className="bg-black/45 rounded-lg p-1 backdrop-blur-sm">
              <ConnectionQualityIndicator participant={participant} />
            </div>
          </div>
        </div>

        {/* Bottom Info & Hover Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 max-w-[80%]">
            {isAudioEnabled ? (
              <Mic className={cn("h-3 w-3 shrink-0", isSpeaking ? "text-emerald-400" : "text-white")} />
            ) : (
              <MicOff className="h-3 w-3 shrink-0 text-rose-400" />
            )}
            <span className={cn("font-semibold text-white truncate", options?.compact ? "text-[10px]" : "text-xs")}>
              {displayName}
              {isLocal && <span className="text-zinc-300 font-normal ml-1">(Vous)</span>}
            </span>
          </div>

          {!options?.compact && (
            <div className="flex items-center gap-1 opacity-0 group-hover/tile:opacity-100 focus-within:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-lg bg-black/55 hover:bg-black/80 text-white border border-white/15"
                onClick={() => setPin(isPinned ? null : participant.identity)}
                title={isPinned ? "Détacher" : "Épingler"}
              >
                {isPinned ? <PinOff className="h-3.5 w-3.5 text-emerald-400" /> : <Pin className="h-3.5 w-3.5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-lg bg-black/55 hover:bg-black/80 text-white border border-white/15"
                onClick={() => {
                  setPin(participant.identity);
                  onToggleFullscreen();
                }}
                title={isFullscreen ? "Quitter le plein écran" : "Plein écran"}
              >
                {isFullscreen ? <Minimize className="h-3.5 w-3.5" /> : <Maximize className="h-3.5 w-3.5" />}
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Priority 1: Active Screen Share stage (auto-promoted so formulas/slides are NEVER hidden or cropped!)
  if (screenShareEntry) {
    return (
      <div className="h-full w-full flex flex-col gap-2 p-2 pt-16 pb-2">
        <div className="flex-1 min-h-0 relative rounded-2xl overflow-hidden bg-zinc-950 border-2 border-emerald-500/60 shadow-2xl">
          <div className="absolute top-3 left-3 z-20 flex items-center gap-2 bg-emerald-600/90 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg backdrop-blur-md">
            <MonitorUp className="h-3.5 w-3.5" />
            <span>
              Écran partagé par {screenShareEntry.participant.name || screenShareEntry.participant.identity}
              {screenShareEntry.participant.isLocal ? " (Vous)" : ""}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleFullscreen}
            className="absolute top-3 right-3 z-20 h-8 w-8 rounded-xl bg-black/60 hover:bg-black/85 text-white border border-white/15"
            title={isFullscreen ? "Quitter le plein écran" : "Plein écran"}
          >
            {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
          </Button>
          <VideoTrack
            trackRef={{
              participant: screenShareEntry.participant,
              source: Track.Source.ScreenShare,
              publication: screenShareEntry.publication,
            }}
            className="w-full h-full object-contain bg-zinc-950"
          />
        </div>

        {/* Participant Filmstrip */}
        {allParticipants.length > 0 && (
          <div className="h-24 sm:h-28 flex gap-2 overflow-x-auto pb-1 shrink-0">
            {allParticipants.map((p) => (
              <div key={p.identity} className="shrink-0 h-full">
                {renderTile(p, { compact: true })}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Priority 2: Speaker / Spotlight / Pinned View
  const pinnedObj = effectivePin ? allParticipants.find((p) => p.identity === effectivePin) : null;
  const spotlightObj = spotlightedParticipantId
    ? allParticipants.find((p) => p.identity === spotlightedParticipantId)
    : null;
  const activeObj = activeSpeakerId ? allParticipants.find((p) => p.identity === activeSpeakerId) : null;
  const remoteFallback = allParticipants.find((p) => !p.isLocal) || allParticipants[0];

  if (viewMode === "speaker" || spotlightObj || pinnedObj) {
    const mainParticipant = pinnedObj || spotlightObj || activeObj || remoteFallback;
    const others = mainParticipant
      ? allParticipants.filter((p) => p.identity !== mainParticipant.identity)
      : [];

    if (!mainParticipant) {
      return (
        <div className="h-full w-full flex items-center justify-center text-zinc-400 text-sm">
          En attente de participants...
        </div>
      );
    }

    return (
      <div className="h-full w-full flex flex-col gap-2 p-2 pt-16 pb-2">
        <div className="flex-1 min-h-0">
          {renderTile(mainParticipant, { fitContainer: true })}
        </div>

        {others.length > 0 && (
          <div className="h-24 sm:h-28 flex gap-2 overflow-x-auto pb-1 shrink-0">
            {others.map((p) => (
              <div key={p.identity} className="shrink-0 h-full">
                {renderTile(p, { compact: true })}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Priority 3: Adaptive Gallery View
  const sortedParticipants = [...allParticipants].sort((a, b) => {
    const aHand = raisedHands?.has(a.identity) ? 1 : 0;
    const bHand = raisedHands?.has(b.identity) ? 1 : 0;
    if (aHand !== bHand) return bHand - aHand;
    const aRole = parseParticipantMeta(a.metadata).role === "TEACHER" ? 1 : 0;
    const bRole = parseParticipantMeta(b.metadata).role === "TEACHER" ? 1 : 0;
    if (aRole !== bRole) return bRole - aRole;
    if (a.isLocal !== b.isLocal) return a.isLocal ? -1 : 1;
    return 0;
  });

  const count = sortedParticipants.length;

  return (
    <div
      ref={gridRef}
      className={cn(
        "h-full w-full p-2 sm:p-3 pt-16 pb-2 grid gap-2 sm:gap-3 auto-rows-fr items-center",
        count <= 1 ? "overflow-hidden" : "overflow-y-auto",
        getGridLayout(count)
      )}
    >
      {sortedParticipants.map((p) => renderTile(p, { fitContainer: count <= 4 }))}
    </div>
  );
}
