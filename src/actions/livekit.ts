"use server";

import { randomBytes } from "crypto";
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

async function resolveClassroom(idOrCode: string) {
  const clean = idOrCode.trim();
  if (!clean) return null;
  return db.classroom.findFirst({
    where: {
      OR: [
        { id: clean },
        { code: { equals: clean, mode: "insensitive" } },
      ],
    },
    select: {
      id: true,
      ownerId: true,
      name: true,
      isActive: true,
    },
  });
}

async function verifyTeacherAccess(roomName: string, userId: string) {
  const classroom = await resolveClassroom(roomName);
  if (!classroom) return null;
  if (classroom.ownerId === userId) {
    return classroom;
  }
  const membership = await db.classroomMember.findUnique({
    where: {
      userId_classroomId: {
        userId,
        classroomId: classroom.id,
      },
    },
    select: { role: true },
  });
  if (membership?.role === "TEACHER") {
    return classroom;
  }
  return null;
}

/**
 * Generates a LiveKit token for a classroom live session.
 * Registration is optional: signed-in members get their DB role,
 * signed-in non-members and guest visitors join cleanly as STUDENT.
 */
export async function getParticipantToken(
  roomName: string,
  participantName: string
) {
  const classroom = await resolveClassroom(roomName);
  if (!classroom) {
    throw new Error("Classe introuvable. Vérifiez le lien d'invitation.");
  }

  const session = await auth();
  const { apiKey, apiSecret } = getLiveKitConfig();

  let identity: string;
  let role: "TEACHER" | "STUDENT" = "STUDENT";
  let image: string | null = null;
  let isGuest = false;

  if (session?.user?.id) {
    identity = session.user.id;
    image = session.user.image ?? null;
    if (classroom.ownerId === session.user.id) {
      role = "TEACHER";
    } else {
      const membership = await db.classroomMember.findUnique({
        where: {
          userId_classroomId: {
            userId: session.user.id,
            classroomId: classroom.id,
          },
        },
        select: { role: true },
      });
      if (membership?.role === "TEACHER") {
        role = "TEACHER";
      }
    }
  } else {
    isGuest = true;
    identity = `guest-${randomBytes(6).toString("hex")}`;
  }

  const displayName = (participantName || session?.user?.name || "Invité").trim().slice(0, 64);

  const at = new AccessToken(apiKey, apiSecret, {
    identity,
    name: displayName,
    ttl: "4h",
    metadata: JSON.stringify({
      role,
      image,
      guest: isGuest,
    }),
  });

  at.addGrant({
    roomJoin: true,
    room: classroom.id,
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

  const classroom = await verifyTeacherAccess(roomName, session.user.id);
  if (!classroom) {
    throw new Error("Action réservée à l'enseignant.");
  }

  const { apiKey, apiSecret, httpUrl } = getLiveKitConfig();
  const svc = new RoomServiceClient(httpUrl, apiKey, apiSecret);

  if (trackSid) {
    await svc.mutePublishedTrack(classroom.id, targetIdentity, trackSid, true);
    return { success: true };
  }

  const participant = await svc.getParticipant(classroom.id, targetIdentity);
  const audioTracks = participant.tracks.filter((t) => t.type === 0);
  await Promise.all(
    audioTracks.map((t) =>
      svc.mutePublishedTrack(classroom.id, targetIdentity, t.sid, true).catch(() => null)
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

  const classroom = await verifyTeacherAccess(roomName, session.user.id);
  if (!classroom) {
    throw new Error("Action réservée à l'enseignant.");
  }

  if (targetIdentity === session.user.id) {
    throw new Error("Vous ne pouvez pas vous exclure vous-même.");
  }

  const { apiKey, apiSecret, httpUrl } = getLiveKitConfig();
  const svc = new RoomServiceClient(httpUrl, apiKey, apiSecret);
  await svc.removeParticipant(classroom.id, targetIdentity);
  return { success: true };
}

export async function endLiveRoomServer(roomName: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non authentifié.");
  }

  const classroom = await verifyTeacherAccess(roomName, session.user.id);
  if (!classroom) {
    throw new Error("Action réservée à l'enseignant.");
  }

  const { apiKey, apiSecret, httpUrl } = getLiveKitConfig();
  const svc = new RoomServiceClient(httpUrl, apiKey, apiSecret);
  await svc.deleteRoom(classroom.id);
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
