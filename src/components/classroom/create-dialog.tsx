"use client";

import { useTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createClassroom } from "@/actions/classroom";
import { Plus } from "lucide-react";
import { toast } from "sonner";

export function CreateClassroomDialog() {
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function onSubmit(formData: FormData) {
    if (!session?.user?.id) {
      toast.info("Connectez-vous pour créer et gérer votre propre classe.");
      router.push("/login?callbackUrl=/classrooms");
      return;
    }

    const name = formData.get("name") as string;
    const section = formData.get("section") as string;
    const subject = formData.get("subject") as string;
    const description = formData.get("description") as string;

    startTransition(async () => {
      try {
        const created = await createClassroom({
          name,
          section,
          subject,
          description,
        });
        toast.success("Classe créée avec succès !");
        setOpen(false);
        router.push(`/classrooms/${created.id}`);
        router.refresh();
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Une erreur est survenue");
        console.error(error);
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Créer une classe
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Créer une classe</DialogTitle>
          <DialogDescription>
            {session?.user?.id
              ? "Créez une nouvelle classe pour interagir avec vos élèves."
              : "La création d'une classe nécessite un compte gratuit. Rejoindre un cours par lien ou code reste possible sans inscription."}
          </DialogDescription>
        </DialogHeader>
        {!session?.user?.id ? (
          <DialogFooter className="gap-2 sm:justify-end pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Annuler
            </Button>
            <Button
              onClick={() => {
                setOpen(false);
                router.push("/login?callbackUrl=/classrooms");
              }}
            >
              Se connecter
            </Button>
          </DialogFooter>
        ) : (
        <form action={onSubmit}>
          <div className="grid gap-3 sm:gap-4 py-3 sm:py-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 sm:items-center gap-1.5 sm:gap-4">
              <Label htmlFor="name" className="sm:text-right">
                Nom
              </Label>
              <Input
                id="name"
                name="name"
                required
                className="sm:col-span-3"
                placeholder="Maths 1er Bac"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 sm:items-center gap-1.5 sm:gap-4">
              <Label htmlFor="section" className="sm:text-right">
                Section
              </Label>
              <Input
                id="section"
                name="section"
                className="sm:col-span-3"
                placeholder="Groupe 2"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 sm:items-center gap-1.5 sm:gap-4">
              <Label htmlFor="subject" className="sm:text-right">
                Matière
              </Label>
              <Input
                id="subject"
                name="subject"
                className="sm:col-span-3"
                placeholder="Mathématiques"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 sm:items-center gap-1.5 sm:gap-4">
              <Label htmlFor="description" className="sm:text-right">
                Description
              </Label>
              <Input
                id="description"
                name="description"
                className="sm:col-span-3"
                placeholder="Description optionnelle"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Création..." : "Créer"}
            </Button>
          </DialogFooter>
        </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
