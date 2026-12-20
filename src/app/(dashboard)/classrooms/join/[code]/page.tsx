import { redirect } from "next/navigation";
import Link from "next/link";
import { getClassroomPublicPreview } from "@/actions/classroom";
import { JoinClassroomCard } from "@/components/classroom/join-classroom-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

interface JoinByCodePageProps {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ next?: string }>;
}

export default async function JoinClassroomByCodePage(props: JoinByCodePageProps) {
  const { code } = await props.params;
  const { next } = await props.searchParams;
  const target = next === "live" ? "live" : "stream";

  const preview = await getClassroomPublicPreview(decodeURIComponent(code));

  if (!preview) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center rounded-3xl shadow-xl">
          <CardContent className="p-8 space-y-4">
            <AlertCircle className="h-12 w-12 text-amber-500 mx-auto" />
            <h1 className="text-xl font-bold">Classe introuvable</h1>
            <p className="text-sm text-muted-foreground">
              Le lien ou le code <strong className="font-mono">{code}</strong> ne correspond à aucune classe active.
            </p>
            <Link href="/classrooms">
              <Button className="rounded-xl mt-2">Retour à l&apos;espace Classes</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (preview.isMember) {
    redirect(
      target === "live"
        ? `/classrooms/${preview.id}/live`
        : `/classrooms/${preview.id}`
    );
  }

  return (
    <JoinClassroomCard
      classroom={preview}
      isAuthenticated={preview.isAuthenticated}
      target={target}
    />
  );
}
