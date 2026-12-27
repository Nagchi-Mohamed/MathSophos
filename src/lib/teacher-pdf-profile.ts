"use client";

export interface TeacherPdfProfile {
  teacherName: string;
  schoolName: string;
  schoolYear: string;
  subject: string;
  textbook: string;
}

const STORAGE_KEY_BASE = "mathsophos_teacher_pdf_profile_v1";

function getStorageKey(userId?: string | null): string {
  return userId ? `${STORAGE_KEY_BASE}_${userId}` : STORAGE_KEY_BASE;
}

export function getDefaultSchoolYear(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // 1..12
  return month >= 9 ? `${year}/${year + 1}` : `${year - 1}/${year}`;
}

export function loadTeacherPdfProfile(
  userId?: string | null,
  fallbackName?: string | null,
): TeacherPdfProfile {
  const defaults: TeacherPdfProfile = {
    teacherName: fallbackName || "",
    schoolName: "",
    schoolYear: getDefaultSchoolYear(),
    subject: "Mathématiques",
    textbook: "",
  };
  if (typeof window === "undefined") return defaults;

  try {
    const raw =
      window.localStorage.getItem(getStorageKey(userId)) ||
      window.localStorage.getItem(STORAGE_KEY_BASE);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<TeacherPdfProfile>;
    const rawSchool = typeof parsed.schoolName === "string" ? parsed.schoolName.trim() : "";
    const normalizedSchool =
      /^nagchi(?:\s+math)?\s+academy(?:\s*[—–-]\s*r[ée]f[ée]rentiel\s+national)?$/i.test(rawSchool) ||
      /^plateforme\s+mathsophos\s*[—–-]\s*r[ée]f[ée]rentiel\s+national$/i.test(rawSchool)
        ? "NAGCHI ACADEMY"
        : typeof parsed.schoolName === "string"
          ? parsed.schoolName
          : "";
    return {
      teacherName:
        typeof parsed.teacherName === "string" && parsed.teacherName.trim()
          ? parsed.teacherName
          : defaults.teacherName,
      schoolName: normalizedSchool,
      schoolYear:
        typeof parsed.schoolYear === "string" && parsed.schoolYear.trim()
          ? parsed.schoolYear
          : defaults.schoolYear,
      subject:
        typeof parsed.subject === "string" && parsed.subject.trim()
          ? parsed.subject
          : defaults.subject,
      textbook: typeof parsed.textbook === "string" ? parsed.textbook : "",
    };
  } catch {
    return defaults;
  }
}

export function saveTeacherPdfProfile(
  profile: Partial<TeacherPdfProfile>,
  userId?: string | null,
): void {
  if (typeof window === "undefined") return;
  try {
    const current = loadTeacherPdfProfile(userId);
    const merged: TeacherPdfProfile = {
      teacherName:
        profile.teacherName !== undefined
          ? profile.teacherName
          : current.teacherName,
      schoolName:
        profile.schoolName !== undefined
          ? profile.schoolName
          : current.schoolName,
      schoolYear:
        profile.schoolYear !== undefined
          ? profile.schoolYear
          : current.schoolYear,
      subject:
        profile.subject !== undefined ? profile.subject : current.subject,
      textbook:
        profile.textbook !== undefined ? profile.textbook : current.textbook,
    };
    const serialized = JSON.stringify(merged);
    window.localStorage.setItem(getStorageKey(userId), serialized);
    // Keep a shared fallback copy so guest/first-load tabs still benefit
    window.localStorage.setItem(STORAGE_KEY_BASE, serialized);
  } catch {
    // Ignore storage quota/privacy mode errors
  }
}

export function hasSavedTeacherPdfProfile(userId?: string | null): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw =
      window.localStorage.getItem(getStorageKey(userId)) ||
      window.localStorage.getItem(STORAGE_KEY_BASE);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Partial<TeacherPdfProfile>;
    return Boolean(
      parsed.teacherName?.trim() ||
        parsed.schoolName?.trim() ||
        parsed.textbook?.trim(),
    );
  } catch {
    return false;
  }
}

export function clearTeacherPdfProfile(userId?: string | null): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(getStorageKey(userId));
    window.localStorage.removeItem(STORAGE_KEY_BASE);
  } catch {
    // Ignore
  }
}
