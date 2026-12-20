import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Calendar, FileText, ArrowRight } from "lucide-react";

interface AssignmentCardProps {
  id: string;
  title: string;
  dueDate: Date | null;
  classroomId: string;
  points?: number | null;
}

export function AssignmentCard({ id, title, dueDate, classroomId, points }: AssignmentCardProps) {
  return (
    <Card className="relative group hover:border-indigo-500/40 hover:shadow-md transition-all">
      <CardHeader className="py-4">
        <div className="flex justify-between items-center gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="p-2.5 bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <CardTitle className="text-base">
                <Link
                  href={`/classrooms/${classroomId}/assignments/${id}`}
                  className="hover:underline focus:outline-none"
                >
                  {title}
                  <span className="absolute inset-0" aria-hidden="true" />
                </Link>
              </CardTitle>
              <div className="text-xs text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                {dueDate ? (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    À rendre le {format(new Date(dueDate), "d MMMM yyyy 'à' HH:mm", { locale: fr })}
                  </span>
                ) : (
                  <span>Sans date limite</span>
                )}
                {typeof points === "number" && (
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    /{points} pts
                  </span>
                )}
              </div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform shrink-0" />
        </div>
      </CardHeader>
    </Card>
  );
}
