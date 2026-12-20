import { getPublicFiches } from "@/actions/fiches";
import { FichesList } from "@/components/fiches/fiches-list";
import { FicheSearchFilters } from "@/components/fiches/fiche-search-filters";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function PublicFichesPage() {
  const session = await auth();

  if (!session) {
    redirect("/auth/login?callbackUrl=/fiches");
  }

  // Only TEACHER, EDITOR, and ADMIN can access Fiches Pédagogiques
  if (
    !session.user?.role ||
    !["TEACHER", "EDITOR", "ADMIN"].includes(session.user.role)
  ) {
    redirect("/");
  }

  const fiches = await getPublicFiches();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <FicheSearchFilters basePath="/fiches" />

      <div className="container pb-20">
        <FichesList
          initialFiches={fiches}
          isPublicView={true}
          basePath="/fiches"
          showCreateButton={session.user?.role === "ADMIN"}
        />
      </div>
    </div>
  );
}
