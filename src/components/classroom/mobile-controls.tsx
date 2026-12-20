"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  LayoutGrid,
  Hand,
  MessageSquare,
  Users,
  Sigma,
} from "lucide-react";

interface MobileControlsProps {
  isAudioEnabled: boolean;
  isVideoEnabled: boolean;
  isHandRaised: boolean;
  unreadCount?: number;
  hasUnreadMessages?: boolean;
  onToggleAudio: () => void;
  onToggleVideo: () => void;
  onToggleHand: () => void;
  onOpenWhiteboard?: () => void;
  onLeave: () => void;
  onOpenChat: () => void;
  onOpenParticipants: () => void;
  onOpenMore: () => void;
  participantCount?: number;
}

export function MobileControls({
  isAudioEnabled,
  isVideoEnabled,
  isHandRaised,
  unreadCount = 0,
  hasUnreadMessages = false,
  onToggleAudio,
  onToggleVideo,
  onToggleHand,
  onOpenWhiteboard,
  onLeave,
  onOpenChat,
  onOpenParticipants,
  onOpenMore,
  participantCount,
}: MobileControlsProps) {
  const showUnread = hasUnreadMessages || unreadCount > 0;

  return (
    <div className="w-full shrink-0 bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-800 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden z-30">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <Button
            size="icon"
            variant={isAudioEnabled ? "secondary" : "destructive"}
            onClick={onToggleAudio}
            className="h-11 w-11 rounded-full"
            title={isAudioEnabled ? "Couper le micro" : "Activer le micro"}
          >
            {isAudioEnabled ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
          </Button>

          <Button
            size="icon"
            variant={isVideoEnabled ? "secondary" : "destructive"}
            onClick={onToggleVideo}
            className="h-11 w-11 rounded-full"
            title={isVideoEnabled ? "Couper la caméra" : "Activer la caméra"}
          >
            {isVideoEnabled ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
          </Button>

          {onOpenWhiteboard && (
            <Button
              size="icon"
              variant="secondary"
              onClick={onOpenWhiteboard}
              className="h-11 w-11 rounded-full bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30"
              title="Tableau blanc"
            >
              <Sigma className="h-5 w-5" />
            </Button>
          )}

          <Button
            size="icon"
            variant={isHandRaised ? "default" : "secondary"}
            onClick={onToggleHand}
            className={cn(
              "h-11 w-11 rounded-full",
              isHandRaised && "bg-amber-500 hover:bg-amber-600 text-black"
            )}
            title={isHandRaised ? "Baisser la main" : "Lever la main"}
          >
            <Hand className="h-5 w-5" />
          </Button>

          <Button
            size="icon"
            variant="destructive"
            onClick={onLeave}
            className="h-11 w-11 rounded-full bg-red-600 hover:bg-red-700"
            title="Quitter"
          >
            <PhoneOff className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex items-center justify-around pt-1.5 border-t border-zinc-800/80">
          <button
            type="button"
            onClick={onOpenParticipants}
            className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-300 hover:text-white py-1 px-2"
          >
            <Users className="h-4 w-4" />
            <span>{participantCount !== undefined ? `Membres (${participantCount})` : "Membres"}</span>
          </button>

          <button
            type="button"
            onClick={onOpenChat}
            className="relative flex items-center gap-1.5 text-[11px] font-medium text-zinc-300 hover:text-white py-1 px-2"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Discussion</span>
            {showUnread && (
              <span className="h-4 min-w-[16px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount > 0 ? unreadCount : ""}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenMore}
            className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-300 hover:text-white py-1 px-2"
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Outils</span>
          </button>
        </div>
      </div>
    </div>
  );
}
