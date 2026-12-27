"use client"

import { GraduationCap, School, Calendar, Clock } from "lucide-react"
import { MathSophosIcon } from "@/components/ui/math-sophos-logo"

interface PrintHeaderProps {
  title: string
  subtitle?: string
  professorName?: string
  schoolName?: string
  schoolYear?: string
  duration?: string
  subject?: string
  textbook?: string
  level?: string
  stream?: string
  semester?: number | string
  module?: string
  category?: string
}

export function PrintHeader({
  title,
  subtitle,
  professorName = process.env.NEXT_PUBLIC_PROFESSOR_NAME || "Prof: Mohamed Nagchi",
  schoolName,
  schoolYear,
  duration,
  subject,
  textbook,
  level,
  stream,
  semester,
  module,
  category = "MATHEMATICS"
}: PrintHeaderProps) {
  const showMetaRow = Boolean(schoolName || schoolYear || duration || textbook);

  return (
    <div className="mb-6 font-sans">
      {/* Top Row: Logo & Professor */}
      <div className="flex justify-between items-start gap-4 mb-5">
        {/* Left: Branding */}
        <div className="flex gap-3 items-center">
          <div className="shrink-0">
            <MathSophosIcon size={48} variant="emblem" />
          </div>
          <div className="leading-none">
            <h1 className="text-xl font-black tracking-wider text-[#0f213e] print:text-[#0f213e] leading-none">
              NAGCHI
            </h1>
            <p className="text-[10px] font-bold tracking-[0.18em] text-[#c89328] uppercase mt-0.5">
              MATH ACADEMY
            </p>
            <p className="text-[11px] text-muted-foreground print:text-gray-600 mt-0.5">
              {subject || "Plateforme d'apprentissage des mathématiques"}
            </p>
          </div>
        </div>

        {/* Right: Professor Box */}
        <div className="flex items-center gap-3 bg-foreground text-background px-5 py-3 rounded-xl print:bg-black print:text-white border border-border profile-box">
          <GraduationCap className="w-6 h-6 text-primary shrink-0" />
          <div className="text-right leading-tight">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground/80 mb-0.5">PROFESSEUR</p>
            <p className="font-bold text-base whitespace-nowrap">{professorName}</p>
          </div>
        </div>
      </div>

      {/* Optional School / Year / Duration Strip */}
      {showMetaRow && (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-4 px-4 py-2.5 rounded-lg border border-border bg-muted/30 print:bg-gray-50 print:border-gray-400 text-xs text-foreground print:text-black">
          {schoolName && (
            <span className="inline-flex items-center gap-1.5 font-medium">
              <School className="w-3.5 h-3.5 text-primary print:text-blue-600" />
              <span>{schoolName}</span>
            </span>
          )}
          {schoolYear && (
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-primary print:text-blue-600" />
              <span>Année scolaire : {schoolYear}</span>
            </span>
          )}
          {duration && (
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-primary print:text-blue-600" />
              <span>Durée : {duration}</span>
            </span>
          )}
          {textbook && (
            <span className="font-medium">
              Manuel : {textbook}
            </span>
          )}
        </div>
      )}

      {/* Middle Row: Metadata Grid */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        {/* Left Box: Stream/Level */}
        <div className="bg-card rounded-xl p-4 border border-border print:bg-transparent print:border-black print:text-black text-foreground">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground print:text-gray-600 mb-1">FILIÈRE / NIVEAU</p>
          <p className="font-bold text-lg leading-none">
            {level && stream ? `${level} — ${stream}` : (stream || level || "N/A")}
          </p>
        </div>

        {/* Right Box: Module/Semester */}
        <div className="bg-card rounded-xl p-4 border border-border print:bg-transparent print:border-black print:text-black text-foreground">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground print:text-gray-600 mb-1">MODULE / SEMESTRE</p>
          <p className="font-bold text-lg leading-none">
            {module || (semester ? `Semestre ${semester}` : "N/A")}
          </p>
        </div>
      </div>

      {/* Bottom Row: Title Banner (matches PDF Solver AI #2563eb styling) */}
      <div className="bg-[#2563eb] rounded-[10px] px-6 py-5 text-white print:bg-[#2563eb] print:text-white [print-color-adjust:exact] [-webkit-print-color-adjust:exact]">
        <p className="text-xs uppercase tracking-widest font-medium opacity-80 mb-2">{category}</p>
        <h2 className="text-3xl font-bold leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-primary-foreground/90 mt-2 text-lg font-medium">{subtitle}</p>
        )}
      </div>

      {/* CSS for print exactness */}
      <style jsx global>{`
        @media print {
          .print-color-exact {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .profile-box {
            background-color: black !important;
            color: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  )
}
