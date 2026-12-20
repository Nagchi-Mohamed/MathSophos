"use server";

import { AccessToken, RoomServiceClient } from "livekit-server-sdk";
import { auth } from "@/auth";
import { db } from "@/lib/db";

function getLiveKitConfig() {
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  const wsUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL;

  if (!apiKey || !apiSecret || !wsUrl) {
    throw new Error("Configuration LiveKit manquante sur le serveur.");
  }

  const httpUrl = wsUrl.replace(/^wss:\/\//i, "https://").replace(/^ws:\/\//i, "http://");
  return { apiKey, apiSecret, wsUrl, httpUrl };
}

async function verifyClassroomMembership(roomName: string, userId: string) {
  const membership = await db.classroomMember.findUnique({
    where: {
      userId_classroomId: {
        userId,
        classroomId: roomName,
      },
    },
    include: {
      classroom: {
        select: {
          id: true,
          ownerId: true,
          name: true,
        },
      },
    },
  });

  if (membership) {
    return {
      role: membership.role === "TEACHER" || membership.classroom.ownerId === userId ? "TEACHER" : "STUDENT",
      classroomName: membership.classroom.name,
    };
  }

  const owned = await db.classroom.findFirst({
    where: { id: roomName, ownerId: userId },
    select: { id: true, name: true },
  });

  if (owned) {
    return { role: "TEACHER" as const, classroomName: owned.name };
  }

  return null;
}

export async function getParticipantToken(
  roomName: string,
  participantName: string
) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Vous devez être connecté pour rejoindre ce cours en direct.");
  }

  const membership = await verifyClassroomMembership(roomName, session.user.id);
  if (!membership) {
    throw new Error("Accès refusé : vous n'êtes pas membre de cette classe.");
  }

  const { apiKey, apiSecret } = getLiveKitConfig();
  const displayName = (participantName || session.user.name || "Participant").trim().slice(0, 64);

  const at = new AccessToken(apiKey, apiSecret, {
    identity: session.user.id,
    name: displayName,
    ttl: "4h",
    metadata: JSON.stringify({
      role: membership.role,
      image: session.user.image ?? null,
    }),
  });

  at.addGrant({
    roomJoin: true,
    room: roomName,
    canPublish: true,
    canSubscribe: true,
    canPublishData: true,
    canUpdateOwnMetadata: true,
  });

  return at.toJwt();
}

export async function muteParticipantServer(
  roomName: string,
  targetIdentity: string,
  trackSid?: string
) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non authentifié.");
  }

  const membership = await verifyClassroomMembership(roomName, session.user.id);
  if (!membership || membership.role !== "TEACHER") {
    throw new Error("Action réservée à l'enseignant.");
  }

  const { apiKey, apiSecret, httpUrl } = getLiveKitConfig();
  const svc = new RoomServiceClient(httpUrl, apiKey, apiSecret);

  if (trackSid) {
    await svc.mutePublishedTrack(roomName, targetIdentity, trackSid, true);
    return { success: true };
  }

  const participant = await svc.getParticipant(roomName, targetIdentity);
  const audioTracks = participant.tracks.filter((t) => t.type === 0); // TrackType.AUDIO === 0
  await Promise.all(
    audioTracks.map((t) =>
      svc.mutePublishedTrack(roomName, targetIdentity, t.sid, true).catch(() => null)
    )
  );
  return { success: true };
}

export async function removeParticipantServer(
  roomName: string,
  targetIdentity: string
) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non authentifié.");
  }

  const membership = await verifyClassroomMembership(roomName, session.user.id);
  if (!membership || membership.role !== "TEACHER") {
    throw new Error("Action réservée à l'enseignant.");
  }

  if (targetIdentity === session.user.id) {
    throw new Error("Vous ne pouvez pas vous exclure vous-même.");
  }

  const { apiKey, apiSecret, httpUrl } = getLiveKitConfig();
  const svc = new RoomServiceClient(httpUrl, apiKey, apiSecret);
  await svc.removeParticipant(roomName, targetIdentity);
  return { success: true };
}

export async function endLiveRoomServer(roomName: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non authentifié.");
  }

  const membership = await verifyClassroomMembership(roomName, session.user.id);
  if (!membership || membership.role !== "TEACHER") {
    throw new Error("Action réservée à l'enseignant.");
  }

  const { apiKey, apiSecret, httpUrl } = getLiveKitConfig();
  const svc = new RoomServiceClient(httpUrl, apiKey, apiSecret);
  await svc.deleteRoom(roomName);
  return { success: true };
}

export async function checkLiveKitConnection() {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "Non authentifié", timestamp: Date.now() };
  }

  try {
    const { apiKey, apiSecret, httpUrl } = getLiveKitConfig();
    const svc = new RoomServiceClient(httpUrl, apiKey, apiSecret);
    await svc.listRooms();
    return { success: true, message: "Serveur LiveKit opérationnel", timestamp: Date.now() };
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Erreur inconnue";
    console.error("LiveKit Server Check Failed:", e);
    return { success: false, error: message, timestamp: Date.now() };
  }
}
