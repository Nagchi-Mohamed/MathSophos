"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { PedagogicalSheet } from "@prisma/client";
import { EducationalLevel, Stream, LessonStatus } from "@/lib/enums";
import { deleteFiche, updateFiche, toggleFichePublish } from "@/actions/fiches";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FileText,
  Calendar,
  School,
  Trash2,
  Filter,
  Eye,
  Edit,
  BookOpen,
  Globe,
  Lock,
  Code,
  ZoomIn,
  ZoomOut,
  Download,
  RefreshCw,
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
import { useRouter } from "next/navigation";

import { useSession } from "next-auth/react";

interface FichesListProps {
  initialFiches: PedagogicalSheet[];
  isAdmin?: boolean;
  isPublicView?: boolean;
}

export function FichesList({
  initialFiches,
  isAdmin = false,
  isPublicView = false,
}: FichesListProps) {
  const { data: session } = useSession();
  const [fiches, setFiches] = useState<PedagogicalSheet[]>(initialFiches);
  const [isDeleting, setIsDeleting] = useState(false);
  const [previewPdfFiche, setPreviewPdfFiche] =
    useState<PedagogicalSheet | null>(null);
  const [selectedPdfFiche, setSelectedPdfFiche] =
    useState<PedagogicalSheet | null>(null);
  const [previewZoom, setPreviewZoom] = useState(75);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isRewriting, setIsRewriting] = useState(false);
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
    setDownloadFields({
      teacherName: session?.user?.name || selectedPdfFiche.teacherName || "",
      schoolName: selectedPdfFiche.schoolName || "",
      schoolYear: selectedPdfFiche.schoolYear || "",
      subject: selectedPdfFiche.subject || "Mathématiques",
      textbook: selectedPdfFiche.textbook || "",
      gradeLevel: selectedPdfFiche.gradeLevel || "",
      stream: selectedPdfFiche.stream || "",
      semester: String(selectedPdfFiche.semester || 1),
      lessonTitle: selectedPdfFiche.lessonTitle || "",
      duration: selectedPdfFiche.duration || "",
    });
  }, [selectedPdfFiche, session?.user?.name]);

  const updateDownloadField = (
    field: keyof typeof downloadFields,
    value: string,
  ) => {
    setDownloadFields((current) => ({ ...current, [field]: value }));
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

  const handleDownloadPdf = async () => {
    if (!selectedPdfFiche) return;

    setIsDownloading(true);
    try {
      const params = getCustomizationParams();
      const response = await fetch(
        `/api/generate-fiche-pdf?id=${selectedPdfFiche.id}${params ? `&${params}` : ""}`,
      );
      if (!response.ok) throw new Error("Impossible de générer le PDF.");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `fiche-${selectedPdfFiche.id}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success("PDF téléchargé avec succès");
    } catch (error) {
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

  // Filters

  // Filters
  const [cycle, setCycle] = useState<string>("ALL");
  const [level, setLevel] = useState<string>("ALL");
  const [stream, setStream] = useState<string>("ALL");
  const [semester, setSemester] = useState<string>("ALL");
  const router = useRouter();

  const LEVEL_ORDER: Record<string, number> = {
    COLLEGE_1AC: 1,
    COLLEGE_2AC: 2,
    COLLEGE_3AC: 3,
    LYCEE_TC: 4,
    LYCEE_1BAC: 5,
    LYCEE_2BAC: 6,
  };

  const normalizeStreamForOP = (raw?: string | null): Stream | null => {
    if (!raw || raw === "NONE") return null;
    const upper = raw.toUpperCase();
    if (upper in Stream) return upper as Stream;
    if (/TC\s*SCIENTIFIQUE|TCSF|SCIENCES/i.test(raw)) return Stream.TC_SCIENCES;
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
  };

  // Fiches pédagogiques strictly exclude UNIVERSITY (Supérieur)
  const nonUniversityFiches = fiches.filter(
    (f) => f.gradeLevel !== EducationalLevel.UNIVERSITY,
  );

  const filteredFiches = nonUniversityFiches.filter((fiche) => {
    if (cycle === "COLLEGE" && !fiche.gradeLevel.startsWith("COLLEGE"))
      return false;
    if (cycle === "LYCEE" && !fiche.gradeLevel.startsWith("LYCEE"))
      return false;
    if (level !== "ALL" && fiche.gradeLevel !== level) return false;
    if (stream !== "ALL" && fiche.stream !== stream) return false;
    if (semester !== "ALL" && fiche.semester.toString() !== semester)
      return false;
    return true;
  });

  // Sort strictly by Cycle -> Niveau -> Semestre -> OP chronological order
  const sortedFiches = [...filteredFiches].sort((a, b) => {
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
  });

  // Group organized by Niveau & Semestre
  const groupedFiches = sortedFiches.reduce(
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
  const ficheGroups = Object.values(groupedFiches);

  // Formatters if utils not imported correctly
  const fmtLevel = (l: string) => (formatLevel ? formatLevel(l) : l);
  const fmtStream = (s: string | null) =>
    s && formatStream ? formatStream(s) : s || "";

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

  const handleRewriteAllFiches = async () => {
    if (
      !window.confirm(
        "Réécrire toutes les fiches Collège/Lycée avec le nouveau format officiel et les figures GeoGebra ?",
      )
    ) {
      return;
    }

    setIsRewriting(true);
    try {
      let totalRewritten = 0;
      let totalFailed = 0;

      for (;;) {
        const response = await fetch("/api/admin/fiches/rewrite-all?limit=5", {
          method: "POST",
        });
        const responseText = await response.text();
        let result: any;
        try {
          result = JSON.parse(responseText);
        } catch {
          throw new Error(
            responseText.includes("<!DOCTYPE")
              ? "Le serveur a retourné une erreur 500. Consultez les logs Vercel."
              : "Réponse serveur invalide.",
          );
        }
        if (!response.ok)
          throw new Error(result.error || "Impossible de réécrire les fiches.");

        totalRewritten += result.rewritten || 0;
        totalFailed += result.failed || 0;

        if (!result.remaining || result.remaining <= 0) break;
        await new Promise((resolve) => window.setTimeout(resolve, 500));
      }

      toast.success(`${totalRewritten} fiche(s) réécrite(s)`);
      if (totalFailed > 0) {
        toast.warning(`${totalFailed} fiche(s) n'ont pas pu être réécrites`);
      }
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Erreur lors de la réécriture",
      );
    } finally {
      setIsRewriting(false);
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

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-card p-4 rounded-lg border shadow-sm flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2 text-muted-foreground mr-2">
          <Filter className="h-4 w-4" />
          <span className="text-sm font-medium">Filtrer par :</span>
        </div>

        <Select
          value={cycle}
          onValueChange={(v) => {
            setCycle(v);
            setLevel("ALL");
          }}
        >
          <SelectTrigger className="w-[170px]">
            <SelectValue placeholder="Cycle" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Tous les cycles</SelectItem>
            <SelectItem value="COLLEGE">Collège</SelectItem>
            <SelectItem value="LYCEE">Lycée</SelectItem>
          </SelectContent>
        </Select>

        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Niveau" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Tous les niveaux</SelectItem>
            {Object.values(EducationalLevel)
              .filter((l) => l !== EducationalLevel.UNIVERSITY)
              .filter((l) => cycle === "ALL" || l.startsWith(cycle))
              .map((l) => (
                <SelectItem key={l} value={l}>
                  {fmtLevel(l)}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>

        <Select value={stream} onValueChange={setStream}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filière" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Toutes les filières</SelectItem>
            {Object.values(Stream).map((s) => (
              <SelectItem key={s} value={s}>
                {fmtStream(s)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={semester} onValueChange={setSemester}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Semestre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Tous</SelectItem>
            <SelectItem value="1">Semestre 1</SelectItem>
            <SelectItem value="2">Semestre 2</SelectItem>
          </SelectContent>
        </Select>

        {isAdmin && (
          <Button
            variant="default"
            size="sm"
            onClick={handleRewriteAllFiches}
            disabled={isRewriting}
            className="ml-auto"
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isRewriting ? "animate-spin" : ""}`}
            />
            {isRewriting
              ? "Réécriture en cours..."
              : "Réécrire toutes les fiches"}
          </Button>
        )}

        {(cycle !== "ALL" ||
          level !== "ALL" ||
          stream !== "ALL" ||
          semester !== "ALL") && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setCycle("ALL");
              setLevel("ALL");
              setStream("ALL");
              setSemester("ALL");
            }}
            className="ml-auto"
          >
            Réinitialiser
          </Button>
        )}
      </div>

      {/* Organized by Cycle -> Niveau -> Semestre (OP Order) */}
      <div className="space-y-10">
        {ficheGroups.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed rounded-lg bg-muted/20">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
            <h3 className="text-lg font-medium">Aucune fiche trouvée</h3>
            <p className="text-muted-foreground mb-4">
              Essayez de modifier les filtres ou créez une nouvelle fiche.
            </p>
          </div>
        ) : (
          ficheGroups.map((group) => (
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
                  {group.items.length} fiche{group.items.length > 1 ? "s" : ""}{" "}
                  (ordre OP)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.items.map((fiche) => (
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

                        {/* Ownership/Status Badges */}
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
                        <InlineLatex
                          content={fiche.lessonTitle || "Fiche sans titre"}
                        />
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

                      {/* Admin Publish Toggle */}
                      {isAdmin && (
                        <Button
                          variant={fiche.isPublic ? "default" : "secondary"}
                          size="icon"
                          onClick={() => handleTogglePublish(fiche.id)}
                          className={
                            fiche.isPublic
                              ? "bg-green-600 hover:bg-green-700"
                              : ""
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

                      {/* Edit Button - Checks Ownership */}
                      {canEdit(fiche) ? (
                        <Link
                          href={`/teacher/fiches/${fiche.id}/edit`}
                          className="flex-1"
                        >
                          <Button variant="secondary" className="w-full">
                            <Edit className="w-4 h-4 mr-2" /> Editer
                          </Button>
                        </Link>
                      ) : null}

                      {/* Delete Button - Checks Ownership */}
                      {canDelete(fiche) && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="icon">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Supprimer la fiche ?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                Cette action est irréversible.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Annuler</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(fiche.id)}
                                className="bg-destructive"
                              >
                                Supprimer
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Read-only fiche preview */}
      <Dialog
        open={!!previewPdfFiche}
        onOpenChange={(open) => !open && setPreviewPdfFiche(null)}
      >
        <DialogContent className="max-w-[95vw] h-[92vh] flex flex-col p-0">
          <div className="p-4 pr-12 border-b flex justify-between items-center bg-muted/30">
            <DialogTitle className="font-semibold text-lg flex items-center gap-2 m-0">
              <FileText className="w-5 h-5 text-primary" />
              <InlineLatex content={previewPdfFiche?.lessonTitle || ""} />
            </DialogTitle>
            <div className="flex gap-2 items-center">
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setPreviewZoom((zoom) => Math.max(50, zoom - 10))
                }
                title="Réduire"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-xs font-medium w-12 text-center">
                {previewZoom}%
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setPreviewZoom((zoom) => Math.min(150, zoom + 10))
                }
                title="Agrandir"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button
                onClick={() => {
                  if (previewPdfFiche) {
                    setSelectedPdfFiche(previewPdfFiche);
                    setPreviewPdfFiche(null);
                  }
                }}
              >
                <Download className="w-4 h-4 mr-2" /> Télécharger
              </Button>
            </div>
          </div>
          <div className="flex-1 bg-slate-200 overflow-auto relative">
            {previewPdfFiche && (
              <div className="min-w-full min-h-full p-4 flex items-start justify-center">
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
        <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0">
          <div className="p-4 pr-12 border-b flex justify-between items-center bg-muted/30">
            <DialogTitle className="font-semibold text-lg flex items-center gap-2 m-0">
              <Download className="w-5 h-5 text-primary" />
              Personnaliser et télécharger
            </DialogTitle>
            <div className="flex gap-2 items-center">
              <Button
                variant="outline"
                size="sm"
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
                <Code className="w-4 h-4 mr-2" /> LaTeX
              </Button>
              <Button onClick={handleDownloadPdf} disabled={isDownloading}>
                <Download className="w-4 h-4 mr-2" />
                {isDownloading ? "Génération..." : "Télécharger le PDF"}
              </Button>
            </div>
          </div>
          <div className="border-b bg-background p-3">
            <div className="mb-2">
              <p className="text-sm font-semibold">
                Personnaliser avant téléchargement
              </p>
              <p className="text-xs text-muted-foreground">
                Ces modifications ne changent pas la fiche enregistrée.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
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
