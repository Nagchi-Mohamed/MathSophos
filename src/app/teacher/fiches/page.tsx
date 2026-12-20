import { getPublicFiches, getUserFiches } from "@/actions/fiches";
import { auth } from "@/auth";
import { FichesList } from "@/components/fiches/fiches-list";
import { FicheSearchFilters } from "@/components/fiches/fiche-search-filters";

export const dynamic = "force-dynamic";

export default async function TeacherFichesPage() {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN";
  const fiches = session?.user?.id ? await getUserFiches() : await getPublicFiches();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <FicheSearchFilters basePath="/teacher/fiches" />

      <div className="container pb-20">
        <FichesList
          initialFiches={fiches}
          isAdmin={isAdmin}
          isPublicView={!isAdmin}
          basePath="/teacher/fiches"
          showCreateButton={isAdmin}
        />
      </div>
    </div>
  );
}
