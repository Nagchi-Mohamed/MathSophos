import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ExamPdfDownloadButton } from "@/components/exams/exam-pdf-download-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Clock,
  Eye,
  Calendar,
  Award,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

interface ExamCardProps {
  exam: {
    id: string;
    title: string;
    subtitle: string | null;
    type: string;
    examType: string | null;
    controlNumber: number | null;
    cycle: string;
    level: string;
    stream?: string | null;
    semester: number;
    createdAt: Date;
    content?: any;
  };
  showAdminActions?: boolean;
}

export function ExamCard({ exam, showAdminActions = false }: ExamCardProps) {
  const getTypeLabel = () => {
    if (exam.type === "EXAM") {
      if (exam.examType === "NATIONAL") return "Examen National";
      if (exam.examType === "REGIONAL") return "Examen Régional";
      if (exam.examType === "LOCAL") return "Examen Local";
      return "Examen";
    }
    const modelNum =
      Number(exam.content?.metadata?.modelNumber) ||
      Number(String(exam.title || "").match(/Mod[èe]le\s*(\d+)/i)?.[1]) ||
      null;
    const modelSuffix = modelNum ? ` · M${modelNum}` : "";
    if (exam.examType === "HOMEWORK") {
      return `Devoir Maison N°${exam.controlNumber || 1}${modelSuffix}`;
    }
    return `Devoir Surveillé N°${exam.controlNumber || 1}${modelSuffix}`;
  };

  const getTypeStyles = () => {
    if (exam.examType === "HOMEWORK") {
      return {
        bar: "from-cyan-500 to-teal-500",
        badge:
          "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
        icon: "text-cyan-600 dark:text-cyan-400",
      };
    }
    if (exam.type === "EXAM") {
      if (exam.examType === "NATIONAL") {
        return {
          bar: "from-blue-600 to-indigo-600",
          badge:
            "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
          icon: "text-blue-600 dark:text-blue-400",
        };
      }
      if (exam.examType === "REGIONAL") {
        return {
          bar: "from-purple-600 to-fuchsia-600",
          badge:
            "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30",
          icon: "text-purple-600 dark:text-purple-400",
        };
      }
      return {
        bar: "from-emerald-600 to-teal-500",
        badge:
          "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
        icon: "text-emerald-600 dark:text-emerald-400",
      };
    }
    return {
      bar: "from-amber-500 to-orange-500",
      badge:
        "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
      icon: "text-amber-600 dark:text-amber-400",
    };
  };

  const styles = getTypeStyles();
  const exerciseCount = exam.content?.exercises?.length || 0;
  const totalPoints = exam.content?.totalPoints || 20;
  const duration = exam.content?.duration || "2h";
  const lessonWeights: Array<{ titleFr: string; percentage: number }> =
    Array.isArray(exam.content?.metadata?.lessonWeights)
      ? exam.content.metadata.lessonWeights
      : [];

  const viewLink = showAdminActions
    ? `/admin/exams/${exam.id}/edit`
    : `/exams-controls/${exam.id}`;

  return (
    <Card className="group flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/80 hover:border-primary/40 overflow-hidden bg-card">
      <div
        className={`h-1.5 bg-gradient-to-r ${styles.bar} group-hover:h-2 transition-all duration-300`}
      />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <Badge
            variant="outline"
            className={`font-semibold text-[11px] ${styles.badge}`}
          >
            {getTypeLabel()}
          </Badge>
          {exam.level !== "UNIVERSITY" && exam.cycle !== "SUPERIEUR" && (
            <Badge variant="outline" className="text-[11px] font-medium">
              Semestre {exam.semester}
            </Badge>
          )}
        </div>

        <CardTitle className="text-base md:text-lg font-serif font-bold line-clamp-2 leading-snug group-hover:text-primary transition-colors">
          {exam.title}
        </CardTitle>
        {exam.subtitle && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
            {exam.subtitle}
          </p>
        )}
      </CardHeader>

      <CardContent className="flex-1 pb-3 space-y-3">
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-3 text-xs bg-muted/40 p-3 rounded-xl border border-border/50">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <BookOpen className={`h-3.5 w-3.5 shrink-0 ${styles.icon}`} />
            <span className="truncate font-medium text-foreground/85">
              {exerciseCount} exercice{exerciseCount > 1 ? "s" : ""}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Award className={`h-3.5 w-3.5 shrink-0 ${styles.icon}`} />
            <span className="truncate font-medium text-foreground/85">
              {totalPoints} pts
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className={`h-3.5 w-3.5 shrink-0 ${styles.icon}`} />
            <span className="truncate font-medium text-foreground/85">
              {duration}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className={`h-3.5 w-3.5 shrink-0 ${styles.icon}`} />
            <span className="truncate text-[11px]">
              {formatDistanceToNow(new Date(exam.createdAt), {
                addSuffix: true,
                locale: fr,
              })}
            </span>
          </div>
        </div>

        {lessonWeights.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {lessonWeights.slice(0, 3).map((lw, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-md bg-muted/70 px-2 py-0.5 text-[10px] font-medium text-muted-foreground border border-border/50 max-w-full"
              >
                <span className="truncate max-w-[130px]">{lw.titleFr}</span>
                <span className="font-mono text-primary font-semibold">
                  {lw.percentage}%
                </span>
              </span>
            ))}
            {lessonWeights.length > 3 && (
              <span className="text-[10px] text-muted-foreground px-1">
                +{lessonWeights.length - 3} leçons
              </span>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-3 border-t border-border/60 bg-muted/20">
        <div className="flex gap-2 w-full">
          {showAdminActions ? (
            <>
              <Link href={`/admin/exams/${exam.id}`} className="flex-1">
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full gap-1.5"
                >
                  <Eye className={`h-3.5 w-3.5 ${styles.icon}`} />
                  Voir
                </Button>
              </Link>
              <Link href={`/admin/exams/${exam.id}/edit`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full gap-1.5">
                  <FileText className={`h-3.5 w-3.5 ${styles.icon}`} />
                  Modifier
                </Button>
              </Link>
            </>
          ) : (
            <Link href={viewLink} className="flex-1">
              <Button
                size="sm"
                className="w-full gap-2 group/btn font-semibold"
              >
                <span>Consulter le sujet & corrigé</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </Link>
          )}
          {showAdminActions && (
            <ExamPdfDownloadButton
              examId={exam.id}
              examTitle={exam.title}
              type={exam.type}
              examType={exam.examType}
              controlNumber={exam.controlNumber}
              level={exam.level}
              stream={exam.stream}
              semester={exam.semester}
              duration={duration}
            />
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
