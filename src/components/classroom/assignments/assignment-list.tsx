"use client";

import { AssignmentCard } from "./assignment-card";

interface Assignment {
  id: string;
  title: string;
  dueDate: Date | null;
  points?: number | null;
}

interface AssignmentListProps {
  assignments: Assignment[];
  classroomId: string;
}

export function AssignmentList({ assignments, classroomId }: AssignmentListProps) {
  if (assignments.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground border-2 rounded-2xl border-dashed bg-zinc-50 dark:bg-zinc-900/40">
        <p className="font-medium">Aucun devoir pour le moment.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {assignments.map((assignment) => (
        <AssignmentCard
          key={assignment.id}
          id={assignment.id}
          title={assignment.title}
          dueDate={assignment.dueDate}
          points={assignment.points}
          classroomId={classroomId}
        />
      ))}
    </div>
  );
}
