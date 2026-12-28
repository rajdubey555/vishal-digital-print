"use client";

import React from "react";

interface RegistrationMarkProps {
  className?: string;
  size?: number;
  tone?: "dark" | "light" | "cyan";
}

/**
 * Authentic offset & plotter registration crosshair mark.
 */
export function RegistrationMark({
  className = "",
  size = 18,
  tone = "dark",
}: RegistrationMarkProps) {
  const stroke =
    tone === "light"
      ? "rgba(255,255,255,0.65)"
      : tone === "cyan"
      ? "#00AEEF"
      : "rgba(11,25,44,0.45)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="5.5" stroke={stroke} strokeWidth="1" />
      <circle cx="12" cy="12" r="1.4" fill={stroke} />
      <line x1="12" y1="0" x2="12" y2="24" stroke={stroke} strokeWidth="1" />
      <line x1="0" y1="12" x2="24" y2="12" stroke={stroke} strokeWidth="1" />
    </svg>
  );
}

/**
 * Horizontal CMYK printer calibration bar used sparingly as editorial print accent.
 */
export function CmykStrip({
  className = "",
  showLabels = false,
  compact = false,
}: {
  className?: string;
  showLabels?: boolean;
  compact?: boolean;
}) {
  const items = [
    { key: "C", color: "bg-cmyk-c", label: "C 100" },
    { key: "M", color: "bg-cmyk-m", label: "M 100" },
    { key: "Y", color: "bg-cmyk-y", label: "Y 100" },
    { key: "K", color: "bg-cmyk-k", label: "K 100" },
  ];

  return (
    <div
      className={`inline-flex items-center gap-1.5 select-none ${className}`}
      aria-hidden="true"
    >
      {items.map((item) => (
        <div key={item.key} className="flex flex-col items-center gap-1">
          <span
            className={`${item.color} block ${
              compact ? "w-3.5 h-1.5" : "w-5 h-2"
            }`}
          />
          {showLabels && (
            <span className="font-mono-tech text-[9px] tracking-wider text-slate-muted leading-none">
              {item.key}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Corner crop marks wrapping editorial photography or blueprint sheets.
 */
export function CropFrame({
  children,
  className = "",
  tone = "dark",
  label,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
  label?: string;
}) {
  const borderColor =
    tone === "light" ? "border-white/55" : "border-navy-900/35";

  return (
    <div className={`relative p-2.5 ${className}`}>
      {/* Top Left */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t border-l ${borderColor}`}
      />
      {/* Top Right */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 w-3.5 h-3.5 border-t border-r ${borderColor}`}
      />
      {/* Bottom Left */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l ${borderColor}`}
      />
      {/* Bottom Right */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r ${borderColor}`}
      />
      {label && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2.5 left-5 px-1.5 font-mono-tech text-[9px] uppercase tracking-[0.18em] ${
            tone === "light"
              ? "bg-navy-950 text-white/70"
              : "bg-paper text-slate-muted"
          }`}
        >
          {label}
        </span>
      )}
      {children}
    </div>
  );
}

/**
 * Full-width technical architectural sheet divider with ruler ticks & registration mark.
 */
export function SheetDivider({
  leftLabel,
  rightLabel,
}: {
  leftLabel: string;
  rightLabel: string;
}) {
  return (
    <div className="w-full border-t border-paper-rule">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-muted">
          <RegistrationMark size={13} tone="cyan" />
          <span>{leftLabel}</span>
        </div>
        <div className="hidden md:block flex-1 h-2.5 mx-6 ruler-ticks-top opacity-60" />
        <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-muted shrink-0">
          {rightLabel}
        </div>
      </div>
    </div>
  );
}

/**
 * Clean geometric brand emblem representing folded plan sheets & CMYK dots.
 */
export function BrandLogoMark({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative w-9 h-9 flex items-center justify-center border ${
          dark
            ? "border-white/25 bg-navy-900"
            : "border-navy-900/20 bg-white"
        }`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          {/* Drafting sheet outline */}
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            stroke={dark ? "#FFFFFF" : "#0B192C"}
            strokeWidth="1.5"
          />
          {/* Architectural fold / floor plan lines */}
          <line
            x1="10"
            y1="4"
            x2="10"
            y2="20"
            stroke={dark ? "#FFFFFF" : "#0B192C"}
            strokeWidth="1.2"
          />
          <line
            x1="10"
            y1="12"
            x2="21"
            y2="12"
            stroke={dark ? "#00AEEF" : "#0084B8"}
            strokeWidth="1.2"
          />
          {/* V / corner tick accent */}
          <path
            d="M5.5 8.5L7.5 14.5"
            stroke="#EC008C"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
        {/* Tiny CMYK corner dots */}
        <span className="absolute -bottom-[2px] -right-[2px] flex gap-[1px] bg-paper p-[1px]">
          <span className="w-1 h-1 bg-cmyk-c" />
          <span className="w-1 h-1 bg-cmyk-m" />
          <span className="w-1 h-1 bg-cmyk-y" />
          <span className="w-1 h-1 bg-cmyk-k" />
        </span>
      </div>
      <div className="leading-none">
        <span
          className={`block font-display text-[17px] sm:text-[18px] font-bold tracking-[-0.025em] ${
            dark ? "text-white" : "text-navy-900"
          }`}
        >
          VISHAL
        </span>
        <span
          className={`block font-mono-tech text-[9px] tracking-[0.22em] uppercase mt-0.5 ${
            dark ? "text-white/65" : "text-slate-muted"
          }`}
        >
          DIGITAL PRINT
        </span>
      </div>
    </div>
  );
}
