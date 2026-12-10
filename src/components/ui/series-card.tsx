import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatLevel, formatStream } from '@/utils/formatters';
import { BookOpen, Layers, Edit, ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import { DeleteSeriesButton } from '@/components/exercises/delete-series-button';
import { LessonContentRenderer } from '@/components/lessons/lesson-content-renderer';

export interface SeriesCardProps {
  series: {
    id: string;
    title: string;
    description: string | null;
    cycle: string;
    level: string;
    stream?: string | null;
    semester: number;
    exercises?: { id: string }[];
    _count?: {
      exercises: number;
    };
    lesson?: {
      titleFr: string;
      slug: string;
      order?: number;
    } | null;
  };
  showAdminActions?: boolean;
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

export function SeriesCard({ series, showAdminActions = false }: SeriesCardProps) {
  const viewLink = showAdminActions ? `/admin/exercises/series/${series.id}` : `/exercises/${series.id}`;
  const gradient = LEVEL_GRADIENTS[series.level] || 'from-blue-500 to-indigo-500';
  const exerciseCount = series._count?.exercises || series.exercises?.length || 0;
  const cleanTitle = series.title.replace(/^Série d'Exercices Corrigés\s*:\s*/i, '').trim();

  return (
    <Card className="flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/80 hover:border-primary/40 overflow-hidden group bg-card">
      <div className={`h-1.5 bg-gradient-to-r ${gradient} group-hover:h-2 transition-all duration-300`} />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20 text-[11px] font-semibold">
              {formatLevel(series.level)}
            </Badge>
            {series.stream && series.stream !== 'NONE' && (
              <Badge variant="outline" className="border-purple-500/30 text-purple-700 dark:text-purple-300 text-[11px]">
                {formatStream(series.stream)}
              </Badge>
            )}
            {series.level !== 'UNIVERSITY' && series.cycle !== 'SUPERIEUR' && (
              <Badge variant="outline" className="border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] flex items-center gap-1">
                <Calendar className="w-2.5 h-2.5" />
                S{series.semester}
              </Badge>
            )}
          </div>

          {typeof series.lesson?.order === 'number' && series.lesson.order > 0 && (
            <span className="shrink-0 font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-muted text-muted-foreground border border-border/60">
              N°{String(series.lesson.order).padStart(2, '0')}
            </span>
          )}
        </div>

        <CardTitle className="line-clamp-2 text-base md:text-lg font-serif font-bold leading-snug group-hover:text-primary transition-colors">
          {cleanTitle}
        </CardTitle>

        <div className="text-xs text-muted-foreground line-clamp-2 mt-1.5 leading-relaxed">
          <LessonContentRenderer content={series.description || "Série progressive avec indices et corrigés détaillés."} />
        </div>
      </CardHeader>

      <CardContent className="mt-auto pt-0 space-y-3">
        {series.lesson && (
          <div className="flex items-center text-xs text-muted-foreground bg-muted/50 px-2.5 py-1.5 rounded-lg border border-border/50">
            <BookOpen className="w-3.5 h-3.5 mr-1.5 text-primary shrink-0" />
            <span className="truncate font-medium">Cours : {series.lesson.titleFr}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/50">
          <div className="flex items-center font-semibold text-foreground/85">
            <Layers className="w-3.5 h-3.5 mr-1.5 text-primary" />
            <span>{exerciseCount} exercice{exerciseCount > 1 ? 's' : ''}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
            <CheckCircle2 className="w-3 h-3" />
            Corrigés inclus
          </span>
        </div>

        {showAdminActions ? (
          <div className="flex gap-2 pt-1">
            <Link href={viewLink} className="flex-1">
              <Button variant="outline" className="w-full" size="sm">Voir</Button>
            </Link>
            <Link href={`/admin/exercises/series/${series.id}/edit`}>
              <Button variant="ghost" size="sm">
                <Edit className="h-4 w-4" />
              </Button>
            </Link>
            <DeleteSeriesButton seriesId={series.id} seriesTitle={series.title} size="sm" />
          </div>
        ) : (
          <Link href={viewLink} className="block pt-1">
            <Button className="w-full gap-2 group/btn font-semibold" size="sm">
              <span>Ouvrir la série</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
