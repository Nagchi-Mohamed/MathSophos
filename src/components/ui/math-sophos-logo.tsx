"use client";

import React from "react";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────────────────────
// NAGCHI MATH ACADEMY — Official Brand Emblem, Icon & Wordmark Components
// Exports legacy MathSophos* aliases so existing imports keep working cleanly.
// ─────────────────────────────────────────────────────────────────────────────

interface BrandIconProps {
  className?: string;
  size?: number;
  variant?: "app" | "emblem";
}

export function NagchiAcademyIcon({
  className,
  size = 40,
  variant = "app",
}: BrandIconProps) {
  const src =
    variant === "emblem"
      ? "/images/nagchi-emblem.png"
      : "/images/nagchi-app-icon.png";

  return (
    <img
      src={src}
      alt="NAGCHI MATH ACADEMY"
      width={size}
      height={size}
      className={cn("shrink-0 object-contain select-none", className)}
      style={{ width: size, height: size }}
      draggable={false}
    />
  );
}

/**
 * Monochrome tinted silhouette of the official NAGCHI MATH ACADEMY emblem.
 * Uses CSS mask-image so the exact infinity+compass+MN emblem renders cleanly
 * in any solid color via Tailwind background utility (default: vivid yellow #facc15).
 */
export function NagchiEmblemIcon({
  className,
  size = 16,
  colorClass = "bg-yellow-400",
}: {
  className?: string;
  size?: number;
  colorClass?: string;
}) {
  return (
    <span
      role="img"
      aria-label="NAGCHI MATH ACADEMY"
      className={cn(
        "inline-block shrink-0 select-none",
        colorClass,
        className,
      )}
      style={{
        width: size,
        height: size,
        WebkitMaskImage: "url(/images/nagchi-emblem.png)",
        maskImage: "url(/images/nagchi-emblem.png)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

export function NagchiYellowEmblemIcon({
  className,
  size = 16,
}: {
  className?: string;
  size?: number;
}) {
  return <NagchiEmblemIcon size={size} colorClass="bg-yellow-400" className={className} />;
}

export function NagchiRedEmblemIcon({
  className,
  size = 16,
}: {
  className?: string;
  size?: number;
}) {
  return <NagchiEmblemIcon size={size} colorClass="bg-rose-500" className={className} />;
}

// ── Badge variant ─────────────────────────────────────────────────────────
interface BrandAiBadgeProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  animate?: boolean;
}

export function NagchiAcademyAiBadge({
  className,
  size = "md",
  animate = true,
}: BrandAiBadgeProps) {
  const iconSize = { sm: 24, md: 32, lg: 40, xl: 52 }[size];
  const wrapSize = {
    sm: "w-7 h-7 rounded-lg",
    md: "w-9 h-9 rounded-xl",
    lg: "w-11 h-11 rounded-2xl",
    xl: "w-14 h-14 rounded-2xl",
  }[size];

  return (
    <div
      className={cn(
        "relative flex items-center justify-center shrink-0 group transition-transform duration-200 hover:scale-105",
        wrapSize,
        className
      )}
    >
      <NagchiAcademyIcon size={iconSize} />
      {animate && (
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400 border border-white/40" />
        </span>
      )}
    </div>
  );
}

// ── Full logo lockup: emblem + wordmark ───────────────────────────────────
export function NagchiAcademyLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <NagchiAcademyIcon size={40} variant="emblem" />
      <div className="notranslate flex flex-col leading-none">
        <span className="font-black text-lg tracking-wider text-[#0f213e] dark:text-white">
          NAGCHI
        </span>
        <span className="text-[9.5px] font-bold tracking-[0.2em] text-[#d4a032] dark:text-[#e5b64d] uppercase mt-0.5">
          Math Academy
        </span>
      </div>
    </div>
  );
}

// ── Circle variant (auth forms) ───────────────────────────────────────────
export function NagchiAcademyCircleLogo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full shadow-lg overflow-hidden p-2",
        className
      )}
      style={{
        background:
          "linear-gradient(135deg, #0d1b31 0%, #162e52 100%)",
        boxShadow:
          "0 4px 20px rgba(15,33,62,0.5), 0 0 0 2px rgba(220,166,57,0.45)",
      }}
    >
      <NagchiAcademyIcon size={46} variant="emblem" />
    </div>
  );
}

// Backwards-compatible aliases
export const MathSophosIcon = NagchiAcademyIcon;
export const MathSophosAiBadge = NagchiAcademyAiBadge;
export const MathSophosLogo = NagchiAcademyLogo;
export const MathSophosCircleLogo = NagchiAcademyCircleLogo;
