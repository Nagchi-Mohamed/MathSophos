import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  GraduationCap,
  Layers,
  Sigma,
} from "lucide-react";
import { NagchiYellowEmblemIcon } from "@/components/ui/math-sophos-logo";
import { cn } from "@/lib/utils";
import { classifyDiscipline, getDisciplineMeta } from "@/lib/superieur-catalog";

interface StreamStyle {
  tag: string;
  subtitle: string;
  accent: string;
  iconBg: string;
  borderHover: string;
  badgeClass: string;
  Icon: typeof GraduationCap;
}

function getStreamStyle(name: string, slug?: string): StreamStyle {
  const hay = `${slug || ""} ${name}`.toLowerCase();
  if (hay.includes("mpsi") || hay.includes("math sup")) {
    return {
      tag: "MPSI • 1ère année",
      subtitle: "Analyse réelle, algèbre générale & linéaire, EDO, probabilités finies",
      accent: "from-indigo-500 via-blue-500 to-cyan-500",
      iconBg: "bg-indigo-500/15 text-indigo-300 border-indigo-400/30",
      borderHover: "hover:border-indigo-400/60",
      badgeClass: "bg-indigo-500/15 text-indigo-300 border-indigo-400/30",
      Icon: Compass,
    };
  }
  if (hay.includes("mp") || hay.includes("math sp")) {
    return {
      tag: "MP • 2ème année",
      subtitle: "Réduction, euclidiens, topologie, séries, intégrales à paramètre, CNC",
      accent: "from-violet-500 via-purple-500 to-fuchsia-500",
      iconBg: "bg-violet-500/15 text-violet-300 border-violet-400/30",
      borderHover: "hover:border-violet-400/60",
      badgeClass: "bg-violet-500/15 text-violet-300 border-violet-400/30",
      Icon: Sigma,
    };
  }
  if (hay.includes("sma") || hay.includes("smia") || hay.includes("licence")) {
    return {
      tag: "Licence • L3+",
      subtitle: "Mesure & Lebesgue, analyse complexe, groupes, anneaux & corps",
      accent: "from-amber-500 via-orange-500 to-rose-500",
      iconBg: "bg-amber-500/15 text-yellow-400 border-amber-400/30",
      borderHover: "hover:border-amber-400/60",
      badgeClass: "bg-amber-500/15 text-amber-300 border-amber-400/30",
      Icon: (({ className }: { className?: string }) => (
        <NagchiYellowEmblemIcon size={26} className={className} />
      )) as unknown as typeof GraduationCap,
    };
  }
  return {
    tag: "MIP • L1–L2",
    subtitle: "Analyse 1–3, algèbre 1–2, probabilités & statistique universitaire",
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
    iconBg: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    borderHover: "hover:border-emerald-400/60",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    Icon: GraduationCap,
  };
}

export function SuperieurStreamCard({
  stream,
  href,
  ctaLabel = "Explorer les modules",
}: {
  stream: {
    id: string;
    name: string;
    slug?: string;
    description?: string | null;
    _count?: { modules?: number; lessons?: number; series?: number };
  };
  href: string;
  ctaLabel?: string;
}) {
  const style = getStreamStyle(stream.name, stream.slug);
  const Icon = style.Icon;
  const modulesCount = stream._count?.modules;
  const lessonsCount = stream._count?.lessons;
  const seriesCount = stream._count?.series;

  const metaParts: string[] = [];
  if (typeof modulesCount === "number" && modulesCount > 0) {
    metaParts.push(`${modulesCount} module${modulesCount > 1 ? "s" : ""}`);
  }
  if (typeof lessonsCount === "number" && lessonsCount > 0) {
    metaParts.push(`${lessonsCount} cours`);
  }
  if (typeof seriesCount === "number" && seriesCount > 0) {
    metaParts.push(`${seriesCount} TD`);
  }

  return (
    <Link href={href} className="group block h-full">
      <div
        className={cn(
          "relative h-full rounded-2xl border border-slate-800/90 bg-gradient-to-b from-slate-900/95 to-slate-950/95 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-950/40 flex flex-col",
          style.borderHover,
        )}
      >
        <div className={`h-1.5 bg-gradient-to-r ${style.accent}`} />
        <div className="p-6 flex flex-col flex-1 gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className={cn("w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform", style.iconBg)}>
              <Icon className="w-6 h-6" />
            </div>
            <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap", style.badgeClass)}>
              {style.tag}
            </span>
          </div>

          <div className="space-y-1.5 flex-1">
            <h3 className="font-serif text-xl font-bold text-white leading-snug group-hover:text-amber-200 transition-colors">
              {stream.name}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
              {stream.description || style.subtitle}
            </p>
          </div>

          <div className="pt-3.5 border-t border-slate-800 flex items-center justify-between gap-2 text-xs">
            <span className="text-slate-400 font-medium truncate">
              {metaParts.length > 0 ? metaParts.join(" • ") : "Programme complet"}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-amber-300 shrink-0 group-hover:translate-x-0.5 transition-transform">
              {ctaLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function SuperieurModuleCard({
  module,
  href,
}: {
  module: {
    id: string;
    name: string;
    description?: string | null;
    _count?: { lessons?: number };
  };
  href: string;
}) {
  const discId = classifyDiscipline(module.name, module.name, module.description);
  const disc = getDisciplineMeta(discId);
  const lessonsCount = module._count?.lessons;

  return (
    <Link href={href} className="group block h-full">
      <div className="relative h-full rounded-2xl border border-slate-800/90 bg-gradient-to-b from-slate-900/95 to-slate-950/95 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-950/30 flex flex-col">
        <div className={`h-1.5 bg-gradient-to-r ${disc.accent}`} />
        <div className="p-5 flex flex-col flex-1 gap-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border", disc.badgeClass)}>
              {disc.shortLabel}
            </span>
            <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
              {typeof lessonsCount === "number" && lessonsCount > 0 ? (
                <>
                  <Layers className="w-3 h-3" /> {lessonsCount} cours
                </>
              ) : (
                disc.level
              )}
            </span>
          </div>

          <h3 className="font-serif text-lg font-bold text-white leading-snug group-hover:text-indigo-200 transition-colors flex-1">
            {module.name}
          </h3>

          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-indigo-300">
            <span className="inline-flex items-center gap-1.5">
              {discId === "probabilites" ? (
                <FlaskConical className="w-3.5 h-3.5" />
              ) : (
                <BookOpen className="w-3.5 h-3.5" />
              )}
              Ouvrir le module
            </span>
            <span className="w-7 h-7 rounded-full bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all">
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
