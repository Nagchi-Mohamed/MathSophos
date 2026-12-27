import { notFound } from "next/navigation";
import { getExamById } from "@/actions/exams";
import { DevoirPrintDocument } from "@/components/print/devoir-print-document";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PrintExamPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const sp = await searchParams;
  const str = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);

  const examResult = await getExamById(id);
  if (!examResult.success || !examResult.data) {
    notFound();
  }

  const exam = examResult.data;
  let content: any = exam.content || {};
  if (typeof content === "string") {
    try {
      content = JSON.parse(content);
    } catch {
      content = {};
    }
  }

  const include = str("include");
  const options = include ? include.split(",").map((s) => s.trim()) : ["exercises"];
  const showExercises = options.includes("exercises");
  const showSolutions = options.includes("solutions");

  const rawLayout = str("columns") || "auto";
  const layoutMode: "auto" | "1" | "2" =
    rawLayout === "2" ? "2" : rawLayout === "1" ? "1" : "auto";

  const rawDensity = str("density") || "auto";
  const densityOverride: "auto" | "compact" | "normal" | "comfortable" =
    rawDensity === "compact"
      ? "compact"
      : rawDensity === "normal"
        ? "normal"
        : rawDensity === "comfortable"
          ? "comfortable"
          : "auto";

  return (
    <DevoirPrintDocument
      exam={{
        id: exam.id,
        title: exam.title,
        type: exam.type,
        examType: exam.examType,
        controlNumber: exam.controlNumber,
        level: exam.level,
        stream: exam.stream,
        semester: exam.semester,
        content,
      }}
      teacherName={str("teacherName")}
      schoolName={str("schoolName")}
      schoolYear={str("schoolYear")}
      className={str("className")}
      customTitle={str("title")}
      levelOverride={str("level")}
      streamOverride={str("stream")}
      semesterOverride={str("semester")}
      durationOverride={str("duration")}
      showExercises={showExercises}
      showSolutions={showSolutions}
      layoutMode={layoutMode}
      densityOverride={densityOverride}
    />
  );
}
