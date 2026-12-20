"use client"

import { SeriesPdfDownloadButton } from "@/components/exercises/series-pdf-download-button"

interface SeriesDownloadButtonProps {
  seriesId: string
  seriesTitle: string
  level?: string
  stream?: string | null
  semester?: number | string
}

export function SeriesDownloadButton({
  seriesId,
  seriesTitle,
  level,
  stream,
  semester,
}: SeriesDownloadButtonProps) {
  return (
    <SeriesPdfDownloadButton
      seriesId={seriesId}
      seriesTitle={seriesTitle}
      level={level}
      stream={stream}
      semester={semester}
      variant="outline"
      size="sm"
    />
  )
}
