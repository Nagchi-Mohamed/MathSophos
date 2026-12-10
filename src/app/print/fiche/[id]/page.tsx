import { getFiche } from "@/actions/fiches";
import { notFound } from "next/navigation";
import { FichePrintContent } from "@/components/fiches/fiche-print-content";

export default async function FichePrintPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const overrides = await searchParams;
  const fiche = await getFiche(id);

  if (!fiche) {
    notFound();
  }

  const customizedFiche = {
    ...fiche,
    teacherName:
      typeof overrides.teacherName === "string"
        ? overrides.teacherName
        : fiche.teacherName,
    schoolName:
      typeof overrides.schoolName === "string"
        ? overrides.schoolName
        : fiche.schoolName,
    schoolYear:
      typeof overrides.schoolYear === "string"
        ? overrides.schoolYear
        : fiche.schoolYear,
    subject:
      typeof overrides.subject === "string" ? overrides.subject : fiche.subject,
    textbook:
      typeof overrides.textbook === "string"
        ? overrides.textbook
        : fiche.textbook,
    gradeLevel:
      typeof overrides.gradeLevel === "string"
        ? overrides.gradeLevel
        : fiche.gradeLevel,
    stream:
      typeof overrides.stream === "string" ? overrides.stream : fiche.stream,
    semester:
      typeof overrides.semester === "string"
        ? Number(overrides.semester) || fiche.semester
        : fiche.semester,
    lessonTitle:
      typeof overrides.lessonTitle === "string"
        ? overrides.lessonTitle
        : fiche.lessonTitle,
    duration:
      typeof overrides.duration === "string"
        ? overrides.duration
        : fiche.duration,
  };

  return <FichePrintContent fiche={customizedFiche} isPrintView={true} />;
}
