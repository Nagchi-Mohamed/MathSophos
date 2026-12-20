"use client";

import { useTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { joinClassroom } from "@/actions/classroom";
import { extractClassroomToken } from "@/lib/classroom-link";
import { LogIn } from "lucide-react";
import { toast } from "sonner";

export function JoinClassroomDialog() {
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [isPending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { token, wantsLive } = extractClassroomToken(value);
    if (!token) {
      toast.error("Veuillez saisir un code ou un lien d'invitation valide.");
      return;
    }

    // Visitors without an account jump straight to the join preview / live room
    if (!session?.user?.id) {
      setOpen(false);
      setValue("");
      router.push(
        `/classrooms/join/${encodeURIComponent(token)}${wantsLive ? "?next=live" : ""}`
      );
      return;
    }

    startTransition(async () => {
      try {
        const result = await joinClassroom(token);
        toast.success(result.message);
        setOpen(false);
        setValue("");
        router.push(
          wantsLive
            ? `/classrooms/${result.classroomId}/live`
            : `/classrooms/${result.classroomId}`
        );
        router.refresh();
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error("Impossible de rejoindre la classe. Vérifiez le code ou le lien.");
        }
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <LogIn className="mr-2 h-4 w-4" />
          Rejoindre une classe
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Rejoindre une classe</DialogTitle>
          <DialogDescription>
            Saisissez le code de la classe ou collez directement le lien d&apos;invitation (inscription optionnelle pour le Direct HD).
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <div className="grid gap-4 py-4">
            <div className="flex flex-col gap-3">
              <Label htmlFor="code" className="text-left text-base font-medium">
                Code ou lien d&apos;invitation
              </Label>
              <Input
                id="code"
                name="code"
                required
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="h-11 text-base font-mono"
                placeholder="ex: K7P4M9X ou https://nagchimath.vercel.app/classrooms/join/..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Connexion..." : "Rejoindre"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
