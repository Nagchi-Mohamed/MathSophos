import { notFound } from "next/navigation";
import { getSeriesById } from "@/actions/series";
import { auth } from "@/auth";
import { canAccessAdmin } from "@/lib/roles";
import { SeriesExercisesView } from "@/components/exercises/series-exercises-view";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SeriesDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const session = await auth();
  const { data: series } = await getSeriesById(id);

  if (!series) {
    notFound();
  }

  const isAdmin = !!(session?.user?.role && canAccessAdmin(session.user.role));

  return <SeriesExercisesView series={series as any} isAdmin={isAdmin} />;
}
