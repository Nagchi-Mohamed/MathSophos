import { getExamById, getRelatedExams } from "@/actions/exams";
import { notFound } from "next/navigation";
import { ExamDetailView } from "@/components/exams/exam-detail-view";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ExamDetailPage({ params }: PageProps) {
  const { id } = await params;
  const examResult = await getExamById(id);

  if (!examResult.success || !examResult.data) {
    notFound();
  }

  const exam = examResult.data;
  const relatedResult = await getRelatedExams(id);
  const relatedExams = relatedResult.success ? relatedResult.data || [] : [];

  return <ExamDetailView exam={exam as any} relatedExams={relatedExams} />;
}
