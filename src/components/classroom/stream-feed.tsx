"use client";

import { useTransition } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { MoreVertical, Trash2, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteAnnouncement } from "@/actions/classroom";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { MathText } from "@/components/classroom/math-text";

interface Announcement {
  id: string;
  content: string;
  createdAt: Date;
  author: {
    id?: string;
    name: string | null;
    image: string | null;
  };
}

interface StreamFeedProps {
  announcements: Announcement[];
  currentUserId: string;
  isTeacher?: boolean;
}

export function StreamFeed({ announcements, currentUserId, isTeacher = false }: StreamFeedProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleCopy = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Contenu copié !");
    } catch {
      toast.error("Impossible de copier");
    }
  };

  const handleDelete = (id: string) => {
    startTransition(async () => {
      try {
        await deleteAnnouncement(id);
        toast.success("Annonce supprimée");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Échec de la suppression");
      }
    });
  };

  if (announcements.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-2xl">
        <p className="font-medium">Aucune annonce pour le moment.</p>
        <p className="text-sm mt-1">Communiquez avec votre classe ici (formules $...$ prises en charge !).</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {announcements.map((post) => {
        const canDelete = isTeacher || post.author.id === currentUserId;
        return (
          <Card key={post.id} className="shadow-sm">
            <CardHeader className="flex flex-row items-start space-y-0 pb-2">
              <div className="flex items-center gap-3 flex-1">
                <Avatar>
                  <AvatarImage src={post.author.image || ""} />
                  <AvatarFallback>{post.author.name?.[0]?.toUpperCase() || "?"}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-sm">{post.author.name || "Membre"}</div>
                  <div className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true, locale: fr })}
                  </div>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="-mr-2 h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => void handleCopy(post.content)} className="gap-2 cursor-pointer">
                    <Copy className="h-3.5 w-3.5" /> Copier le texte
                  </DropdownMenuItem>
                  {canDelete && (
                    <DropdownMenuItem
                      disabled={isPending}
                      onClick={() => handleDelete(post.id)}
                      className="gap-2 cursor-pointer text-rose-600 focus:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Supprimer
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                <MathText text={post.content} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
