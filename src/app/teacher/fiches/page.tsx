import { getUserFiches } from "@/actions/fiches";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { FichesList } from "@/components/fiches/fiches-list";
import { FicheSearchFilters } from "@/components/fiches/fiche-search-filters";

export default async function TeacherFichesPage() {
  const session = await auth();

  // Require authentication
  if (!session) redirect("/auth/login");

  // Only TEACHER, EDITOR, and ADMIN can access
  if (!["TEACHER", "EDITOR", "ADMIN"].includes(session.user.role)) {
    redirect("/");
  }

  const fiches = await getUserFiches();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <FicheSearchFilters basePath="/teacher/fiches" />

      <div className="container pb-20">
        <FichesList
          initialFiches={fiches}
          isAdmin={session.user.role === "ADMIN"}
          basePath="/teacher/fiches"
          showCreateButton={session.user.role === "ADMIN"}
        />
      </div>
    </div>
  );
}
