"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { PedagogicalSheet } from "@prisma/client";
import { EducationalLevel, Stream } from "@/lib/enums";
import { EDUCATION_SYSTEM, SEMESTERS } from "@/lib/education-system";
import { deleteFiche, toggleFichePublish } from "@/actions/fiches";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  Calendar,
  School,
  Trash2,
  Edit,
  BookOpen,
  Calculator,
  ArrowRight,
  Globe,
  Lock,
  Code,
  ZoomIn,
  ZoomOut,
  Download,
  Printer,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { InlineLatex } from "@/components/inline-latex";
import { generateLatexForFiche } from "@/lib/latex-generator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatLevel, formatStream } from "@/utils/formatters";
import { getOfficialLessonSpec } from "@/lib/moroccan-curriculum-op";
import { useRouter, useSearchParams } from "next/navigation";
import {
  clearTeacherPdfProfile,
  getDefaultSchoolYear,
  loadTeacherPdfProfile,
  saveTeacherPdfProfile,
} from "@/lib/teacher-pdf-profile";
import { CheckCircle2, RotateCcw, SlidersHorizontal, ChevronDown, ChevronUp } from "lucide-react";

import { useSession } from "next-auth/react";

type FicheCycle = "COLLEGE" | "LYCEE";

interface FichesListProps {
  initialFiches: PedagogicalSheet[];
  isAdmin?: boolean;
  isPublicView?: boolean;
  basePath?: string;
  showCreateButton?: boolean;
}

const LEVEL_ORDER: Record<string, number> = {
  COLLEGE_1AC: 1,
  COLLEGE_2AC: 2,
  COLLEGE_3AC: 3,
  LYCEE_TC: 4,
  LYCEE_1BAC: 5,
  LYCEE_2BAC: 6,
};

function normalizeStreamForOP(raw?: string | null): Stream | null {
  if (!raw || raw === "NONE") return null;
  const upper = raw.toUpperCase();
  if (upper in Stream) return upper as Stream;
  if (/TC\s*SCIENTIFIQUE|TCSF|SCIENCES/i.test(raw)) return Stream.TC_SCIENCES;
  if (/TC\s*TECH/i.test(raw)) return Stream.TC_TECHNOLOGIE;
  if (/TC\s*LETTRES/i.test(raw)) return Stream.TC_LETTRES;
  if (/MATHS?\s*B/i.test(raw)) return Stream.SC_MATH_B;
  if (/MATHS?\s*A/i.test(raw)) return Stream.SC_MATH_A;
  if (/SC.*MATH/i.test(raw)) return Stream.SC_MATH_A;
  if (/PHYSIQUE|PC/i.test(raw)) return Stream.SC_PHYSIQUE;
  if (/SVT/i.test(raw)) return Stream.SC_VIE_TERRE;
  if (/EXP/i.test(raw)) return Stream.SC_EXPERIMENTAL;
  if (/ÉCO|ECO|GESTION/i.test(raw)) return Stream.SC_ECONOMIE;
  if (/LETTRES/i.test(raw)) return Stream.LETTRES_HUMAINES;
  return null;
}

// Moroccan program shared-stream families so TC_TECHNOLOGIE, SC_MATH_B, and SC_VIE_TERRE
// always display their corresponding official PedagogicalSheet entries.
const SHARED_STREAM_FALLBACK: Record<string, string[]> = {
  [`${EducationalLevel.LYCEE_TC}|${Stream.TC_TECHNOLOGIE}`]: [Stream.TC_SCIENCES],
  [`${EducationalLevel.LYCEE_1BAC}|${Stream.SC_MATH_B}`]: [Stream.SC_MATH_A],
  [`${EducationalLevel.LYCEE_2BAC}|${Stream.SC_MATH_B}`]: [Stream.SC_MATH_A],
  [`${EducationalLevel.LYCEE_2BAC}|${Stream.SC_VIE_TERRE}`]: [Stream.SC_PHYSIQUE],
};

function matchesFicheStream(fiche: PedagogicalSheet, targetStream: string): boolean {
  const normalized = normalizeStreamForOP(fiche.stream);
  if (fiche.stream === targetStream || normalized === targetStream) return true;
  const spec = getOfficialLessonSpec(
    fiche.gradeLevel,
    normalized,
    fiche.lessonTitle || "",
  );
  if (spec?.streams?.includes(targetStream as Stream)) return true;
  const shared = SHARED_STREAM_FALLBACK[`${fiche.gradeLevel}|${targetStream}`];
  if (shared && normalized && shared.includes(normalized)) return true;
  return false;
}

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function buildFicheHref(
  basePath: string,
  params: Record<string, string | number | undefined | null>,
): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") {
      sp.set(k, String(v));
    }
  });
  const qs = sp.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function FichesList(props: FichesListProps) {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-muted-foreground">
          Chargement des fiches pédagogiques...
        </div>
      }
    >
      <FichesListInner {...props} />
    </Suspense>
  );
}

function FichesListInner({
  initialFiches,
  isAdmin = false,
  isPublicView = false,
  basePath = "/fiches",
  showCreateButton = false,
}: FichesListProps) {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [fiches, setFiches] = useState<PedagogicalSheet[]>(initialFiches);
  const [isDeleting, setIsDeleting] = useState(false);
  const [previewPdfFiche, setPreviewPdfFiche] =
    useState<PedagogicalSheet | null>(null);
  const [selectedPdfFiche, setSelectedPdfFiche] =
    useState<PedagogicalSheet | null>(null);
  const [previewZoom, setPreviewZoom] = useState(75);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showMobilePdfForm, setShowMobilePdfForm] = useState(false);
  const [downloadFields, setDownloadFields] = useState({
    teacherName: "",
    schoolName: "",
    schoolYear: "",
    subject: "",
    textbook: "",
    gradeLevel: "",
    stream: "",
    semester: "",
    lessonTitle: "",
    duration: "",
  });

  useEffect(() => {
    if (!selectedPdfFiche) return;
    const saved = loadTeacherPdfProfile(session?.user?.id, session?.user?.name);
    setDownloadFields({
      teacherName: saved.teacherName || session?.user?.name || selectedPdfFiche.teacherName || "",
      schoolName: saved.schoolName || selectedPdfFiche.schoolName || "",
      schoolYear: saved.schoolYear || selectedPdfFiche.schoolYear || getDefaultSchoolYear(),
      subject: saved.subject || selectedPdfFiche.subject || "Mathématiques",
      textbook: saved.textbook || selectedPdfFiche.textbook || "",
      gradeLevel: selectedPdfFiche.gradeLevel || "",
      stream: selectedPdfFiche.stream || "",
      semester: String(selectedPdfFiche.semester || 1),
      lessonTitle: selectedPdfFiche.lessonTitle || "",
      duration: selectedPdfFiche.duration || "",
    });
  }, [selectedPdfFiche, session?.user?.id, session?.user?.name]);

  const updateDownloadField = (
    field: keyof typeof downloadFields,
    value: string,
  ) => {
    setDownloadFields((current) => ({ ...current, [field]: value }));
    if (
      field === "teacherName" ||
      field === "schoolName" ||
      field === "schoolYear" ||
      field === "subject" ||
      field === "textbook"
    ) {
      saveTeacherPdfProfile({ [field]: value }, session?.user?.id);
    }
  };

  const getCustomizationParams = () => {
    const params = new URLSearchParams();
    Object.entries(downloadFields).forEach(([key, value]) => {
      params.set(key, value);
    });
    return params.toString();
  };

  const previewUrl = previewPdfFiche
    ? `/print/fiche/${previewPdfFiche.id}`
    : "";

  const customizedPreviewUrl = selectedPdfFiche
    ? `/print/fiche/${selectedPdfFiche.id}?${getCustomizationParams()}`
    : "";

  const handlePrintIframe = () => {
    const iframe = document.getElementById(
      "pdf-preview-iframe",
    ) as HTMLIFrameElement | null;
    if (iframe?.contentWindow) {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      return true;
    }
    return false;
  };

  const handleDownloadPdf = async () => {
    if (!selectedPdfFiche) return;

    setIsDownloading(true);
    saveTeacherPdfProfile(
      {
        teacherName: downloadFields.teacherName,
        schoolName: downloadFields.schoolName,
        schoolYear: downloadFields.schoolYear,
        subject: downloadFields.subject,
        textbook: downloadFields.textbook,
      },
      session?.user?.id,
    );
    try {
      const params = getCustomizationParams();
      const response = await fetch(
        `/api/generate-fiche-pdf?id=${selectedPdfFiche.id}${params ? `&${params}` : ""}`,
      );
      if (!response.ok) {
        const errBody = await response.json().catch(() => null);
        console.error("PDF endpoint failed:", response.status, errBody);
        if (handlePrintIframe()) {
          toast.info(
            "Ouverture de la boîte d'impression : choisissez « Enregistrer au format PDF ».",
          );
          return;
        }
        throw new Error("Impossible de générer le PDF.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `fiche-${selectedPdfFiche.id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      // Delay revoke so iOS Safari / Android PWA standalone apps finish reading the PDF blob
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast.success("PDF téléchargé avec succès");
    } catch (error) {
      if (handlePrintIframe()) {
        toast.info(
          "Ouverture de la boîte d'impression : choisissez « Enregistrer au format PDF ».",
        );
        return;
      }
      toast.error(
        error instanceof Error
          ? error.message
          : "Erreur lors du téléchargement",
      );
    } finally {
      setIsDownloading(false);
    }
  };

  // Helper to check if user can edit a fiche
  const canEdit = (fiche: PedagogicalSheet) => {
    if (isAdmin) return true; // Admin can edit everything
    if (isPublicView) return false; // Public view is read-only
    return session?.user?.id === fiche.userId; // Access ownership via userId
  };

  // Helper to check if user can delete
  const canDelete = (fiche: PedagogicalSheet) => {
    if (isPublicView) return false;
    if (isAdmin) return true;
    return session?.user?.id === fiche.userId;
  };

  // URL-driven browse hierarchy matching /lessons and /exercises (Collège & Lycée ONLY — NO Supérieur)
  const rawCycle = searchParams.get("cycle");
  const cycle: FicheCycle | null =
    rawCycle === "COLLEGE" || rawCycle === "LYCEE" ? rawCycle : null;
  const rawLevel = searchParams.get("level");
  const level =
    rawLevel && rawLevel !== EducationalLevel.UNIVERSITY ? rawLevel : null;
  const stream = searchParams.get("stream") || null;
  const semester = searchParams.get("semester") || null;
  const search = (searchParams.get("search") || "").trim();

  // Fiches pédagogiques strictly exclude UNIVERSITY (Supérieur)
  const nonUniversityFiches = useMemo(
    () => fiches.filter((f) => f.gradeLevel !== EducationalLevel.UNIVERSITY),
    [fiches],
  );

  // Determine whether to display the browse navigation cards or the fiches list
  let showList = false;
  if (search) {
    showList = true;
  } else if (cycle === "COLLEGE" && level && semester) {
    showList = true;
  } else if (cycle === "LYCEE" && level && stream && semester) {
    showList = true;
  } else if (!cycle && (level || stream || semester)) {
    showList = true;
  }

  const normalizedSearch = normalizeSearchText(search);

  const filteredFiches = useMemo(
    () =>
      nonUniversityFiches.filter((fiche) => {
        if (cycle === "COLLEGE" && !fiche.gradeLevel.startsWith("COLLEGE"))
          return false;
        if (cycle === "LYCEE" && !fiche.gradeLevel.startsWith("LYCEE"))
          return false;
        if (level && fiche.gradeLevel !== level) return false;
        if (stream && !matchesFicheStream(fiche, stream)) return false;
        if (semester && fiche.semester.toString() !== semester) return false;
        if (normalizedSearch) {
          const hay = normalizeSearchText(
            `${fiche.lessonTitle || ""} ${fiche.stream || ""} ${fiche.gradeLevel} ${fiche.teacherName || ""} ${fiche.textbook || ""}`,
          );
          if (!hay.includes(normalizedSearch)) return false;
        }
        return true;
      }),
    [nonUniversityFiches, cycle, level, stream, semester, normalizedSearch],
  );

  // Sort strictly by Cycle -> Niveau -> Semestre -> OP chronological order
  const sortedFiches = useMemo(
    () =>
      [...filteredFiches].sort((a, b) => {
        const la = LEVEL_ORDER[a.gradeLevel] ?? 99;
        const lb = LEVEL_ORDER[b.gradeLevel] ?? 99;
        if (la !== lb) return la - lb;
        if (a.semester !== b.semester) return a.semester - b.semester;
        const specA = getOfficialLessonSpec(
          a.gradeLevel,
          normalizeStreamForOP(a.stream),
          a.lessonTitle || "",
        );
        const specB = getOfficialLessonSpec(
          b.gradeLevel,
          normalizeStreamForOP(b.stream),
          b.lessonTitle || "",
        );
        const oa = specA?.order ?? 999;
        const ob = specB?.order ?? 999;
        if (oa !== ob) return oa - ob;
        return (a.lessonTitle || "").localeCompare(b.lessonTitle || "", "fr");
      }),
    [filteredFiches],
  );

  // Group organized by Niveau & Semestre
  const ficheGroups = useMemo(() => {
    const grouped = sortedFiches.reduce(
      (acc, fiche) => {
        const key = `${fiche.gradeLevel}__S${fiche.semester}`;
        if (!acc[key]) {
          acc[key] = {
            key,
            gradeLevel: fiche.gradeLevel,
            semester: fiche.semester,
            items: [] as PedagogicalSheet[],
          };
        }
        acc[key].items.push(fiche);
        return acc;
      },
      {} as Record<
        string,
        {
          key: string;
          gradeLevel: string;
          semester: number;
          items: PedagogicalSheet[];
        }
      >,
    );
    return Object.values(grouped);
  }, [sortedFiches]);

  // Formatters
  const fmtLevel = (l: string) => (formatLevel ? formatLevel(l) : l);
  const fmtStream = (s: string | null) =>
    s && formatStream ? formatStream(s) : s || "";

  // Count helpers for browse cards
  const countByCycle = (c: FicheCycle) =>
    nonUniversityFiches.filter((f) => f.gradeLevel.startsWith(c)).length;
  const countByLevel = (lvl: string) =>
    nonUniversityFiches.filter((f) => f.gradeLevel === lvl).length;
  const countByLevelStream = (lvl: string, st: string) =>
    nonUniversityFiches.filter(
      (f) => f.gradeLevel === lvl && matchesFicheStream(f, st),
    ).length;
  const countByTrackSemester = (lvl: string, st: string | null, sem: number) =>
    nonUniversityFiches.filter(
      (f) =>
        f.gradeLevel === lvl &&
        f.semester === sem &&
        (!st || matchesFicheStream(f, st)),
    ).length;

  const currentLevelObj = cycle
    ? EDUCATION_SYSTEM[cycle].levels.find((l) => l.value === level)
    : undefined;
  const currentStreamObj =
    cycle === "LYCEE" && level && stream
      ? EDUCATION_SYSTEM.LYCEE.levels
          .find((l) => l.value === level)
          ?.streams?.find((s) => s.value === stream)
      : undefined;

  const handleDelete = async (id: string) => {
    setIsDeleting(true);
    try {
      const res = await deleteFiche(id);
      if (res && !res.success) {
        toast.error(res.error || "Erreur lors de la suppression");
        return;
      }
      setFiches(fiches.filter((f) => f.id !== id));
      toast.success("Fiche supprimée");
    } catch (error) {
      toast.error("Erreur lors de la suppression");
      console.error(error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleTogglePublish = async (id: string) => {
    try {
      await toggleFichePublish(id);
      setFiches(
        fiches.map((f) => (f.id === id ? { ...f, isPublic: !f.isPublic } : f)),
      );
      toast.success("Statut mis à jour");
      router.refresh();
    } catch (e) {
      toast.error("Erreur lors de la mise à jour");
    }
  };

  const renderFicheCard = (fiche: PedagogicalSheet) => (
    <Card
      key={fiche.id}
      className="flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-muted overflow-hidden group relative"
    >
      <div className="h-2 bg-gradient-to-r from-blue-500 to-green-500" />

      <CardHeader className="pb-4">
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge
            variant="secondary"
            className="bg-primary/10 text-primary hover:bg-primary/20"
          >
            {fmtLevel(fiche.gradeLevel)}
          </Badge>
          <Badge
            variant="outline"
            className="border-purple-500/30 text-purple-600 dark:text-purple-400"
          >
            S{fiche.semester}
          </Badge>

          {session?.user?.id === fiche.userId ? (
            <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20">
              Ma Fiche
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="bg-muted/50 text-muted-foreground"
            >
              Public
            </Badge>
          )}

          {isAdmin && (
            <Badge
              className={`${fiche.isPublic ? "bg-green-500/10 text-green-600 dark:text-green-400" : "bg-amber-500/10 text-amber-600 dark:text-amber-400"}`}
            >
              {fiche.isPublic ? "Publié" : "Brouillon"}
            </Badge>
          )}
        </div>
        <CardTitle className="line-clamp-2 text-xl group-hover:text-primary transition-colors pr-8">
          <InlineLatex content={fiche.lessonTitle || "Fiche sans titre"} />
        </CardTitle>
        <CardDescription className="flex flex-col gap-1 mt-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {new Date(fiche.createdAt).toLocaleDateString()}
            {fiche.stream && (
              <span className="ml-auto font-medium text-foreground/80">
                {fmtStream(fiche.stream)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <School className="w-3 h-3" /> {fiche.schoolName}
          </div>
          <div className="font-semibold text-xs text-foreground/70">
            {fiche.teacherName}
          </div>
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-auto pt-0 flex gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => {
            setPreviewZoom(75);
            setPreviewPdfFiche(fiche);
          }}
        >
          <FileText className="w-4 h-4 mr-2" /> PDF
        </Button>

        {isAdmin && (
          <Button
            variant={fiche.isPublic ? "default" : "secondary"}
            size="icon"
            onClick={() => handleTogglePublish(fiche.id)}
            className={
              fiche.isPublic ? "bg-green-600 hover:bg-green-700" : ""
            }
            title={
              fiche.isPublic
                ? "Publié (Cliquer pour dépublier)"
                : "Privé (Cliquer pour publier)"
            }
          >
            {fiche.isPublic ? (
              <Globe className="h-4 w-4" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
          </Button>
        )}

        {canEdit(fiche) ? (
          <Link href={`/teacher/fiches/${fiche.id}/edit`} className="flex-1">
            <Button variant="secondary" className="w-full">
              <Edit className="w-4 h-4 mr-2" /> Editer
            </Button>
          </Link>
        ) : null}

        {canDelete(fiche) && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="icon">
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Supprimer la fiche ?</AlertDialogTitle>
                <AlertDialogDescription>
                  Cette action est irréversible.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Annuler</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => handleDelete(fiche.id)}
                  className="bg-destructive"
                  disabled={isDeleting}
                >
                  Supprimer
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Browse Navigation Flow (Matches /lessons and /exercises — Collège & Lycée only, no Supérieur) */}
      {!showList && (
        <>
          {/* 1. Root: Select Cycle */}
          {!cycle && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                  Bibliothèque de Fiches Pédagogiques
                </h1>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                  Sélectionnez votre cycle d&apos;études pour accéder aux fiches
                  pédagogiques conformes aux Orientations Pédagogiques (Collège
                  et Lycée).
                </p>
                {showCreateButton && (
                  <div className="mt-6">
                    <Link href="/teacher/fiches/create">
                      <Button size="lg" className="shadow-lg hover:shadow-xl transition-all">
                        <Plus className="mr-2 h-5 w-5" />
                        Nouvelle Fiche
                      </Button>
                    </Link>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <FicheCycleCard
                  title="Collège"
                  description="1ère à 3ème année (Semestres 1 et 2)"
                  icon={<BookOpen className="w-10 h-10 text-green-500" />}
                  href={buildFicheHref(basePath, { cycle: "COLLEGE" })}
                  badgeText={`${countByCycle("COLLEGE")} fiches`}
                />
                <FicheCycleCard
                  title="Lycée"
                  description="Tronc commun, 1ère Bac et 2ème Bac (Semestres 1 et 2)"
                  icon={<Calculator className="w-10 h-10 text-orange-500" />}
                  href={buildFicheHref(basePath, { cycle: "LYCEE" })}
                  badgeText={`${countByCycle("LYCEE")} fiches`}
                />
              </div>
            </div>
          )}

          {/* 2. Select Level */}
          {cycle && !level && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <FicheBreadcrumbs
                items={[
                  { label: "Fiches", href: basePath },
                  { label: EDUCATION_SYSTEM[cycle].label },
                ]}
              />
              <h1 className="text-3xl font-bold mb-8">
                Choisissez votre niveau
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {EDUCATION_SYSTEM[cycle].levels.map((lvl) => (
                  <FicheSelectionCard
                    key={lvl.value}
                    label={lvl.label}
                    count={countByLevel(lvl.value)}
                    href={buildFicheHref(basePath, { cycle, level: lvl.value })}
                  />
                ))}
              </div>
            </div>
          )}

          {/* 3. Select Stream (Lycée only) */}
          {cycle === "LYCEE" && level && !stream && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <FicheBreadcrumbs
                items={[
                  { label: "Fiches", href: basePath },
                  {
                    label: "Lycée",
                    href: buildFicheHref(basePath, { cycle: "LYCEE" }),
                  },
                  { label: currentLevelObj?.label || fmtLevel(level) },
                ]}
              />
              <h1 className="text-3xl font-bold mb-8">
                Choisissez votre filière
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {EDUCATION_SYSTEM.LYCEE.levels
                  .find((l) => l.value === level)
                  ?.streams?.map((st) => (
                    <FicheSelectionCard
                      key={st.value}
                      label={st.label}
                      count={countByLevelStream(level, st.value)}
                      href={buildFicheHref(basePath, {
                        cycle,
                        level,
                        stream: st.value,
                      })}
                    />
                  ))}
              </div>
            </div>
          )}

          {/* 4. Select Semester */}
          {cycle &&
            level &&
            !semester &&
            !(cycle === "LYCEE" && !stream) && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <FicheBreadcrumbs
                  items={[
                    { label: "Fiches", href: basePath },
                    {
                      label: EDUCATION_SYSTEM[cycle].label,
                      href: buildFicheHref(basePath, { cycle }),
                    },
                    {
                      label: currentLevelObj?.label || fmtLevel(level),
                      href: buildFicheHref(basePath, { cycle, level }),
                    },
                    ...(stream
                      ? [
                          {
                            label: currentStreamObj?.label || fmtStream(stream),
                            href: buildFicheHref(basePath, {
                              cycle,
                              level,
                              stream,
                            }),
                          },
                        ]
                      : []),
                  ]}
                />
                <h1 className="text-3xl font-bold mb-8">
                  Choisissez le semestre
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                  {SEMESTERS.map((sem) => (
                    <FicheSelectionCard
                      key={sem.value}
                      label={sem.label}
                      count={countByTrackSemester(level, stream, sem.value)}
                      href={buildFicheHref(basePath, {
                        cycle,
                        level,
                        stream: stream || undefined,
                        semester: sem.value,
                      })}
                    />
                  ))}
                </div>
              </div>
            )}
        </>
      )}

      {/* List View */}
      {showList && (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <FicheBreadcrumbs
                items={[
                  { label: "Fiches", href: basePath },
                  {
                    label: cycle ? EDUCATION_SYSTEM[cycle].label : "Recherche",
                    href: cycle
                      ? buildFicheHref(basePath, { cycle })
                      : undefined,
                  },
                  ...(level
                    ? [
                        {
                          label: currentLevelObj?.label || fmtLevel(level),
                          href: cycle
                            ? buildFicheHref(basePath, { cycle, level })
                            : undefined,
                        },
                      ]
                    : []),
                  ...(stream
                    ? [
                        {
                          label: currentStreamObj?.label || fmtStream(stream),
                          href:
                            cycle && level
                              ? buildFicheHref(basePath, {
                                  cycle,
                                  level,
                                  stream,
                                })
                              : undefined,
                        },
                      ]
                    : []),
                  ...(semester
                    ? [{ label: `Semestre ${semester}` }]
                    : []),
                ]}
              />
              <h1 className="text-3xl font-bold mt-2">Fiches disponibles</h1>
              <p className="text-muted-foreground">
                {sortedFiches.length} fiche
                {sortedFiches.length > 1 ? "s" : ""} trouvée
                {sortedFiches.length > 1 ? "s" : ""} (ordre OP)
              </p>
            </div>
            {showCreateButton && (
              <Link href="/teacher/fiches/create">
                <Button className="shadow-md">
                  <Plus className="mr-2 h-4 w-4" />
                  Nouvelle Fiche
                </Button>
              </Link>
            )}
          </div>

          {sortedFiches.length === 0 ? (
            <div className="col-span-full text-center py-20 bg-muted/30 rounded-lg border border-dashed">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground text-lg">
                Aucune fiche trouvée pour ces critères.
              </p>
              <Link href={basePath}>
                <Button variant="link" className="mt-2">
                  Essayez d&apos;autres filtres
                </Button>
              </Link>
            </div>
          ) : ficheGroups.length === 1 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ficheGroups[0].items.map(renderFicheCard)}
            </div>
          ) : (
            <div className="space-y-10">
              {ficheGroups.map((group) => (
                <section key={group.key} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border/70">
                    <div className="flex items-center gap-3">
                      <Badge
                        className={
                          group.gradeLevel.startsWith("COLLEGE")
                            ? "bg-teal-600 text-white"
                            : "bg-blue-600 text-white"
                        }
                      >
                        {group.gradeLevel.startsWith("COLLEGE")
                          ? "Collège"
                          : "Lycée"}
                      </Badge>
                      <h2 className="text-xl font-bold tracking-tight text-foreground">
                        {fmtLevel(group.gradeLevel)} — Semestre {group.semester}
                      </h2>
                    </div>
                    <span className="text-xs font-semibold text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                      {group.items.length} fiche
                      {group.items.length > 1 ? "s" : ""} (ordre OP)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {group.items.map(renderFicheCard)}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Read-only fiche preview */}
      <Dialog
        open={!!previewPdfFiche}
        onOpenChange={(open) => !open && setPreviewPdfFiche(null)}
      >
        <DialogContent className="w-[calc(100vw-0.75rem)] max-w-[96vw] h-[92dvh] max-h-[92dvh] flex flex-col gap-0 p-0 overflow-hidden">
          <div className="p-3 sm:p-4 pr-11 sm:pr-12 border-b flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 bg-muted/30 shrink-0">
            <DialogTitle className="font-semibold text-sm sm:text-lg flex items-center gap-2 m-0 min-w-0">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0" />
              <span className="truncate">
                <InlineLatex content={previewPdfFiche?.lessonTitle || ""} />
              </span>
            </DialogTitle>
            <div className="flex gap-1.5 sm:gap-2 items-center flex-wrap">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 sm:h-9 sm:w-9"
                onClick={() =>
                  setPreviewZoom((zoom) => Math.max(40, zoom - 10))
                }
                title="Réduire"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-xs font-medium w-10 text-center">
                {previewZoom}%
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 sm:h-9 sm:w-9"
                onClick={() =>
                  setPreviewZoom((zoom) => Math.min(150, zoom + 10))
                }
                title="Agrandir"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                className="h-8 sm:h-9 text-xs sm:text-sm"
                onClick={() => {
                  if (previewPdfFiche) {
                    setSelectedPdfFiche(previewPdfFiche);
                    setPreviewPdfFiche(null);
                  }
                }}
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" /> Télécharger
              </Button>
            </div>
          </div>
          <div className="flex-1 bg-slate-200 overflow-auto relative min-h-0">
            {previewPdfFiche && (
              <div className="min-w-full min-h-full p-2 sm:p-4 flex items-start justify-start sm:justify-center">
                <iframe
                  id="fiche-read-preview"
                  src={previewUrl}
                  className="border-0 bg-white block shadow-lg shrink-0"
                  title="Fiche Preview"
                  style={{
                    width: "297mm",
                    height: "297mm",
                    zoom: previewZoom / 100,
                  }}
                />
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Download customization modal */}
      <Dialog
        open={!!selectedPdfFiche}
        onOpenChange={(open) => !open && setSelectedPdfFiche(null)}
      >
        <DialogContent className="w-[calc(100vw-0.75rem)] sm:w-[calc(100vw-2rem)] max-w-4xl h-[92dvh] max-h-[92dvh] flex flex-col gap-0 p-0 overflow-hidden">
          <div className="p-3 sm:p-4 pr-11 sm:pr-12 border-b flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 bg-muted/30 shrink-0">
            <DialogTitle className="font-semibold text-sm sm:text-lg flex items-center gap-2 m-0">
              <Download className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0" />
              Personnaliser et télécharger
            </DialogTitle>
            <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center">
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs sm:text-sm"
                onClick={() => {
                  if (selectedPdfFiche) {
                    const texContent = generateLatexForFiche(selectedPdfFiche);
                    const blob = new Blob([texContent], {
                      type: "text/x-tex;charset=utf-8",
                    });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = `fiche-${selectedPdfFiche.id}.tex`;
                    link.click();
                    URL.revokeObjectURL(url);
                    toast.success("Fichier LaTeX (.tex) téléchargé");
                  }
                }}
              >
                <Code className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" /> LaTeX
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs sm:text-sm"
                onClick={() => handlePrintIframe()}
              >
                <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" /> Imprimer
              </Button>
              <Button size="sm" className="h-8 text-xs sm:text-sm" onClick={handleDownloadPdf} disabled={isDownloading}>
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5" />
                {isDownloading ? "Génération..." : "Télécharger PDF"}
              </Button>
            </div>
          </div>
          <div className="border-b bg-background p-2.5 sm:p-3 shrink-0 max-h-[48dvh] md:max-h-none overflow-y-auto">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold">
                  Personnaliser avant téléchargement
                </p>
                <p className="hidden sm:flex text-xs text-muted-foreground items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  Vos informations (professeur, établissement, année, matière, manuel) sont mémorisées automatiquement pour tous vos téléchargements.
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="md:hidden text-xs h-7 gap-1"
                  onClick={() => setShowMobilePdfForm((v) => !v)}
                >
                  <SlidersHorizontal className="w-3 h-3" />
                  {showMobilePdfForm ? "Masquer" : "Modifier"}
                  {showMobilePdfForm ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-xs h-7 gap-1 text-muted-foreground"
                  onClick={() => {
                    clearTeacherPdfProfile(session?.user?.id);
                    if (selectedPdfFiche) {
                      setDownloadFields((prev) => ({
                        ...prev,
                        teacherName: session?.user?.name || selectedPdfFiche.teacherName || "",
                        schoolName: selectedPdfFiche.schoolName || "",
                        schoolYear: selectedPdfFiche.schoolYear || getDefaultSchoolYear(),
                        subject: selectedPdfFiche.subject || "Mathématiques",
                        textbook: selectedPdfFiche.textbook || "",
                      }));
                    }
                    toast.info("Informations mémorisées réinitialisées.");
                  }}
                >
                  <RotateCcw className="w-3 h-3" /> Réinitialiser
                </Button>
              </div>
            </div>
            <div className={`${showMobilePdfForm ? "grid" : "hidden"} md:grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-5 gap-2.5 sm:gap-3`}>
              <div className="space-y-1">
                <Label className="text-xs">Nom du professeur</Label>
                <Input
                  value={downloadFields.teacherName}
                  onChange={(event) =>
                    updateDownloadField("teacherName", event.target.value)
                  }
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Établissement</Label>
                <Input
                  value={downloadFields.schoolName}
                  onChange={(event) =>
                    updateDownloadField("schoolName", event.target.value)
                  }
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Année scolaire</Label>
                <Input
                  value={downloadFields.schoolYear}
                  onChange={(event) =>
                    updateDownloadField("schoolYear", event.target.value)
                  }
                  placeholder="2026/2027"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Matière</Label>
                <Input
                  value={downloadFields.subject}
                  onChange={(event) =>
                    updateDownloadField("subject", event.target.value)
                  }
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Manuel</Label>
                <Input
                  value={downloadFields.textbook}
                  onChange={(event) =>
                    updateDownloadField("textbook", event.target.value)
                  }
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Niveau</Label>
                <Input
                  value={downloadFields.gradeLevel}
                  onChange={(event) =>
                    updateDownloadField("gradeLevel", event.target.value)
                  }
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Filière</Label>
                <Input
                  value={downloadFields.stream}
                  onChange={(event) =>
                    updateDownloadField("stream", event.target.value)
                  }
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Semestre</Label>
                <Input
                  value={downloadFields.semester}
                  onChange={(event) =>
                    updateDownloadField("semester", event.target.value)
                  }
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <Label className="text-xs">Titre du chapitre / leçon</Label>
                <Input
                  value={downloadFields.lessonTitle}
                  onChange={(event) =>
                    updateDownloadField("lessonTitle", event.target.value)
                  }
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Durée globale</Label>
                <Input
                  value={downloadFields.duration}
                  onChange={(event) =>
                    updateDownloadField("duration", event.target.value)
                  }
                />
              </div>
            </div>
          </div>
          <div className="flex-1 bg-muted relative">
            {selectedPdfFiche && (
              <iframe
                id="pdf-preview-iframe"
                src={customizedPreviewUrl}
                className="w-full h-full border-0"
                title="PDF Preview"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function FicheCycleCard({
  title,
  description,
  icon,
  href,
  badgeText,
}: {
  title: React.ReactNode;
  description: React.ReactNode;
  icon: React.ReactNode;
  href: string;
  badgeText?: string;
}) {
  return (
    <Link href={href} className="group block h-full">
      <div className="relative h-full p-7 rounded-2xl border border-border/60 bg-gradient-to-b from-card/90 to-card/50 backdrop-blur-xl shadow-md transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1.5 hover:border-primary/50 overflow-hidden flex flex-col justify-between">
        <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all duration-500 pointer-events-none" />

        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 text-primary shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
              {icon}
            </div>
            {badgeText && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                {badgeText}
              </span>
            )}
          </div>

          <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors tracking-tight">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {description}
          </p>
        </div>

        <div className="flex items-center text-sm font-semibold text-primary pt-4 border-t border-border/40 group-hover:border-primary/30 transition-colors">
          <span>Explorer les fiches</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1.5 transition-transform duration-300" />
        </div>
      </div>
    </Link>
  );
}

function FicheSelectionCard({
  label,
  count,
  href,
}: {
  label: React.ReactNode;
  count?: number;
  href: string;
}) {
  return (
    <Link href={href} className="group block h-full">
      <div className="p-6 h-full flex items-center justify-between gap-3 bg-card/80 hover:bg-card border border-border/60 hover:border-primary/50 rounded-2xl transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
        <div className="flex flex-col gap-1">
          <span className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
            {label}
          </span>
          {typeof count === "number" && (
            <span className="text-xs text-muted-foreground">
              {count} fiche{count > 1 ? "s" : ""}
            </span>
          )}
        </div>
        <div className="w-8 h-8 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </Link>
  );
}

function FicheBreadcrumbs({
  items,
}: {
  items: { label: React.ReactNode; href?: string }[];
}) {
  return (
    <nav className="flex items-center text-sm text-muted-foreground mb-6 overflow-x-auto whitespace-nowrap pb-2">
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && <span className="mx-2">/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-foreground">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
