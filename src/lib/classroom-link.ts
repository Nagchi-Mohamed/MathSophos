/**
 * Extracts a classroom code or ID from either a raw code/ID or a full invite URL.
 * Supports:
 * - "K7P4M9X"
 * - "https://nagchimath.vercel.app/classrooms/join/K7P4M9X?next=live"
 * - "https://nagchimath.vercel.app/classrooms/cm123abc/live"
 * - "https://nagchimath.vercel.app/classrooms/cm123abc"
 */
export function extractClassroomToken(input: string): {
  token: string;
  wantsLive: boolean;
} {
  const raw = input.trim();
  if (!raw) return { token: "", wantsLive: false };

  let wantsLive = false;
  let candidate = raw;

  try {
    if (/^https?:\/\//i.test(raw) || raw.startsWith("/")) {
      const url = new URL(raw, "https://nagchimath.vercel.app");
      wantsLive =
        url.searchParams.get("next") === "live" ||
        /\/live\/?$/i.test(url.pathname);

      const joinMatch = url.pathname.match(/\/classrooms\/join\/([^/?#]+)/i);
      if (joinMatch?.[1]) {
        candidate = decodeURIComponent(joinMatch[1]);
      } else {
        const idMatch = url.pathname.match(/\/classrooms\/([^/?#]+)/i);
        if (idMatch?.[1] && idMatch[1].toLowerCase() !== "join") {
          candidate = decodeURIComponent(idMatch[1]);
        }
      }
    }
  } catch {
    // Not a URL — treat as raw code or ID
  }

  return { token: candidate.trim(), wantsLive };
}
