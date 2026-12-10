import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatLevel, formatStream } from '@/utils/formatters';
import { BookOpen, ArrowRight, Calendar, Layers } from 'lucide-react';

export interface LessonCardProps {
  lesson: {
    id: string;
    titleFr: string;
    slug: string;
    level: string;
    stream: string;
    category?: string | null;
    semester?: number;
    order?: number;
  };
}

const LEVEL_GRADIENTS: Record<string, string> = {
  COLLEGE_1AC: 'from-emerald-500 to-teal-500',
  COLLEGE_2AC: 'from-teal-500 to-cyan-500',
  COLLEGE_3AC: 'from-cyan-500 to-blue-500',
  LYCEE_TC:    'from-blue-500 to-indigo-500',
  LYCEE_1BAC:  'from-indigo-500 to-violet-500',
  LYCEE_2BAC:  'from-rose-500 to-amber-500',
  UNIVERSITY:  'from-purple-500 to-indigo-600',
};

export function LessonCard({ lesson }: LessonCardProps) {
  const gradient = LEVEL_GRADIENTS[lesson.level] || 'from-blue-500 to-indigo-500';
  const showStream = Boolean(lesson.stream && lesson.stream !== 'NONE');

  return (
    <Card className="flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/80 hover:border-primary/40 overflow-hidden group bg-card">
      <div className={`h-1.5 bg-gradient-to-r ${gradient} group-hover:h-2 transition-all duration-300`} />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap gap-1.5">
            <Badge
              variant="secondary"
              className="bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20 text-[11px] font-semibold"
            >
              {formatLevel(lesson.level)}
            </Badge>
            {showStream && (
              <Badge variant="outline" className="border-purple-500/30 text-purple-700 dark:text-purple-300 text-[11px]">
                {formatStream(lesson.stream)}
              </Badge>
            )}
            {lesson.semester && lesson.level !== 'UNIVERSITY' && (
              <Badge variant="outline" className="border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] flex items-center gap-1">
                <Calendar className="w-2.5 h-2.5" />
                S{lesson.semester}
              </Badge>
            )}
            {lesson.level === 'UNIVERSITY' && (
              <Badge variant="outline" className="border-purple-500/30 text-purple-700 dark:text-purple-300 text-[11px] font-semibold">
                Cours &amp; Démos
              </Badge>
            )}
          </div>

          {typeof lesson.order === 'number' && lesson.order > 0 && (
            <span className="shrink-0 font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-muted text-muted-foreground border border-border/60">
              N°{String(lesson.order).padStart(2, '0')}
            </span>
          )}
        </div>

        <CardTitle className="line-clamp-2 text-base md:text-lg font-serif font-bold leading-snug group-hover:text-primary transition-colors">
          {lesson.titleFr}
        </CardTitle>

        <CardDescription className="flex items-center gap-1.5 mt-1.5 text-xs">
          <BookOpen className="w-3.5 h-3.5 shrink-0 text-primary/80" />
          <span className="truncate font-medium">{lesson.category || 'Mathématiques'}</span>
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-auto pt-2 space-y-3">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground border-t border-border/50 pt-2.5">
          <Layers className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span>Cours complet • Méthodes • Exemples • Exercices</span>
        </div>

        <Link
          href={lesson.slug ? `/lessons/${lesson.slug}` : '#'}
          className="w-full block"
        >
          <Button
            className="w-full gap-2 group/btn font-semibold"
            variant="secondary"
            size="sm"
            disabled={!lesson.slug}
          >
            Étudier le cours
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
