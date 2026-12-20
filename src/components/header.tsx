"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import {
  Menu,
  X,
  BookOpen,
  Calculator,
  MessageSquare,
  FlaskConical,
  GraduationCap as ExamIcon,
  Monitor,
  FileText,
  BookMarked,
  ChevronDown,
  Home,
} from "lucide-react";
import { MathSophosIcon } from "@/components/ui/math-sophos-logo";
import dynamic from "next/dynamic";
import { HeaderAuth } from "./auth/header-auth";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import { GoogleTranslate } from "./google-translate";

const NotificationBell = dynamic(
  () =>
    import("./notifications/notification-bell").then(
      (mod) => mod.NotificationBell,
    ),
  { ssr: false },
);

/* ── Types ─────────────────────────────────────────────────── */
interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  description?: string;
  adminOnly?: boolean;
}

/* ── Nav map ────────────────────────────────────────────────── */
const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Accueil",
    icon: <Home className="h-4 w-4" />,
    description: "Page d'accueil",
  },
  {
    href: "/lessons",
    label: "Leçons",
    icon: <BookOpen className="h-4 w-4" />,
    description: "Cours & chapitres",
  },
  {
    href: "/exercises",
    label: "Exercices",
    icon: <FlaskConical className="h-4 w-4" />,
    description: "Séries & problèmes",
  },
  {
    href: "/exams-controls",
    label: "Examens",
    icon: <ExamIcon className="h-4 w-4" />,
    description: "Contrôles & épreuves",
  },
  {
    href: "/superieur",
    label: "Supérieur",
    icon: <ExamIcon className="h-4 w-4 text-amber-400" />,
    description: "CPGE, Licence & Dico",
  },
  {
    href: "/classrooms",
    label: "Classroom",
    icon: <Monitor className="h-4 w-4" />,
    description: "Classes en direct",
  },
  {
    href: "/calculators",
    label: "Calculatrices",
    icon: <Calculator className="h-4 w-4" />,
    description: "Outils mathématiques",
  },
  {
    href: "/forum",
    label: "Forum",
    icon: <MessageSquare className="h-4 w-4" />,
    description: "Questions & réponses",
  },
  {
    href: "/fiches",
    label: "Fiches Péd.",
    icon: <FileText className="h-4 w-4" />,
    description: "Fiches pédagogiques",
  },
  {
    href: "/tutorials",
    label: "Tutoriels",
    icon: <BookMarked className="h-4 w-4" />,
    description: "Guides pratiques",
  },
];

/* ── Desktop NavLink ────────────────────────────────────────── */
function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const isActive =
    pathname === item.href ||
    (item.href !== "/" && pathname.startsWith(item.href));
  return (
    <Link
      href={item.href}
      className={cn(
        "relative text-[13px] xl:text-sm font-medium transition-all duration-200 px-1 py-1 group whitespace-nowrap",
        isActive ? "text-primary" : "text-foreground/65 hover:text-foreground",
      )}
    >
      {item.label}
      {/* Active underline */}
      <span
        className={cn(
          "absolute -bottom-[1px] left-0 h-[2px] rounded-full bg-primary transition-all duration-300",
          isActive ? "w-full" : "w-0 group-hover:w-full opacity-50",
        )}
      />
    </Link>
  );
}

/* ── Main Header ────────────────────────────────────────────── */
export function Header() {
  const { t } = useLanguage();
  const { data: session } = useSession();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mobileRef = useRef<HTMLDivElement>(null);

  const visibleItems = NAV_ITEMS;

  /* Scroll shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  /* Close mobile menu on outside click & lock body scroll */
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handler = (e: MouseEvent | TouchEvent) => {
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [mobileOpen]);

  if (pathname.startsWith("/print/")) return null;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 pt-[env(safe-area-inset-top)] print:hidden transition-all duration-300",
          scrolled
            ? "shadow-lg shadow-black/10 border-b border-border/80"
            : "border-b border-border/40",
        )}
        style={{
          background: "hsl(var(--background)/0.94)",
          backdropFilter: "blur(20px) saturate(200%)",
          WebkitBackdropFilter: "blur(20px) saturate(200%)",
        }}
      >
        <div className="container flex h-14 sm:h-16 items-center justify-between gap-2 sm:gap-4">
          {/* ── Logo ─────────────────────────────────────────── */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0 group">
            <div className="transition-transform duration-200 group-hover:scale-105 shrink-0">
              <MathSophosIcon size={36} variant="emblem" />
            </div>
            <div className="notranslate flex flex-col leading-none min-w-0">
              <span className="font-black text-base sm:text-lg tracking-wider text-[#0f213e] dark:text-white group-hover:text-[#1e62b5] dark:group-hover:text-sky-300 transition-colors">
                NAGCHI
              </span>
              <span className="text-[8.5px] sm:text-[9.5px] font-bold tracking-[0.16em] sm:tracking-[0.2em] text-[#d4a032] dark:text-[#e5b64d] uppercase mt-0.5 whitespace-nowrap">
                Math Academy
              </span>
            </div>
          </Link>

          {/* ── Desktop Nav ───────────────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {visibleItems.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
          </nav>

          {/* ── Right controls ────────────────────────────────── */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <GoogleTranslate />
            <NotificationBell />
            <HeaderAuth />

            {/* Mobile burger */}
            <button
              type="button"
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-border/60 bg-muted/40 hover:bg-muted transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* ── Mobile dropdown menu ──────────────────────────── */}
        {mobileOpen && (
          <>
            <div
              className="lg:hidden fixed inset-x-0 top-[calc(3.5rem+env(safe-area-inset-top))] sm:top-[calc(4rem+env(safe-area-inset-top))] bottom-0 bg-black/50 backdrop-blur-[2px] z-40"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div
              ref={mobileRef}
              className="lg:hidden relative z-50 border-t border-border/60 max-h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] overflow-y-auto animate-in slide-in-from-top-2 duration-200"
              style={{ background: "hsl(var(--background)/0.98)" }}
            >
              <nav className="container py-3 sm:py-4 grid grid-cols-1 min-[360px]:grid-cols-2 gap-1.5">
                {visibleItems.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-start gap-2.5 p-3 rounded-xl transition-all active:scale-[0.98]",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted/70 text-foreground/80",
                      )}
                    >
                      <div
                        className={cn(
                          "mt-0.5 p-1.5 rounded-lg shrink-0",
                          isActive ? "bg-primary/20" : "bg-muted",
                        )}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold leading-tight">
                          {item.label}
                        </div>
                        {item.description && (
                          <div className="text-xs text-muted-foreground mt-0.5 leading-snug">
                            {item.description}
                          </div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile bottom bar */}
              <div className="container pb-[calc(1rem+env(safe-area-inset-bottom))] pt-2 border-t border-border/40">
                <p className="text-xs text-muted-foreground text-center">
                  Plateforme gratuite — Prof:Mohamed Nagchi
                </p>
              </div>
            </div>
          </>
        )}
      </header>
    </>
  );
}
