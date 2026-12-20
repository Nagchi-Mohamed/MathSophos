import { getPublicFiches } from "@/actions/fiches";
import { FichesList } from "@/components/fiches/fiches-list";
import { FicheSearchFilters } from "@/components/fiches/fiche-search-filters";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

export default async function PublicFichesPage() {
  const session = await auth();
  const fiches = await getPublicFiches();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <FicheSearchFilters basePath="/fiches" />

      <div className="container pb-20">
        <FichesList
          initialFiches={fiches}
          isPublicView={true}
          isAdmin={session?.user?.role === "ADMIN"}
          basePath="/fiches"
          showCreateButton={session?.user?.role === "ADMIN"}
        />
      </div>
    </div>
  );
}
