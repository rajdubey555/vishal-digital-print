"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PAPER_SIZES, type PaperSizeSpec, getWhatsAppUrl } from "@/data/site-data";
import { WhatsAppIcon } from "./WhatsAppIcon";

const USES: Record<PaperSizeSpec["id"], string> = {
  A0: "Master site plans & municipal approvals",
  A1: "House floor plans & structural grids",
  A2: "Working details, electrical & plumbing",
  A3: "Review check sets & tender dossiers",
  A4: "Schedules, BOQ tables & reports",
};

const A4_RATIO: Record<PaperSizeSpec["id"], string> = {
  A0: "16× A4",
  A1: "8× A4",
  A2: "4× A4",
  A3: "2× A4",
  A4: "1× A4",
};

// Realistic scale factor relative to A0 inside the live studio table
const SCALE_PCT: Record<PaperSizeSpec["id"], number> = {
  A0: 92,
  A1: 72,
  A2: 56,
  A3: 42,
  A4: 31,
};

export function PaperSizeComparison() {
  const [selectedId, setSelectedId] = useState<PaperSizeSpec["id"]>("A1");
  const [mode, setMode] = useState<"colour" | "bw">("colour");

  const active = PAPER_SIZES.find((s) => s.id === selectedId) ?? PAPER_SIZES[1];
  const sheetWidthPct = SCALE_PCT[active.id];
  const isColour = mode === "colour";

  const waHref = getWhatsAppUrl(
    `Hello Vishal Digital Print, I need ${active.id} (${active.widthMm} × ${active.heightMm} mm) ${
      isColour ? "Colour" : "B&W"
    } plan prints.`
  );

  return (
    <div
      id="size-guide"
      className="scroll-mt-24 rounded-3xl bg-navy-950 text-white overflow-hidden shadow-[0_24px_60px_rgba(6,18,36,0.2)] border border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT: Live Realistic Scaled Floor Plan Stage */}
        <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[500px] p-6 sm:p-10 flex flex-col items-center justify-center bg-[#0a182b] overflow-hidden">
          {/* Very subtle ambient glow matching active mode */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: isColour
                ? "radial-gradient(circle at 50% 50%, rgba(0,174,239,0.16), transparent 65%)"
                : "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08), transparent 65%)",
            }}
          />

          {/* Subtle top/left live dimension callouts */}
          <motion.div
            key={`dim-w-${active.id}`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 mb-3 font-mono-tech text-[11.5px] tracking-[0.14em] text-white/75 flex items-center gap-2"
          >
            <span className="h-px w-6 bg-cmyk-c/70" />
            <span>{active.widthMm} mm ({active.widthIn}&quot;)</span>
            <span className="h-px w-6 bg-cmyk-c/70" />
          </motion.div>

          {/* Animated True-Proportion Real Printed Sheet */}
          <div className="relative z-10 w-full flex items-center justify-center">
            <motion.div
              animate={{ width: `${sheetWidthPct}%` }}
              transition={{ type: "spring", stiffness: 210, damping: 24 }}
              className="relative aspect-[1189/841] bg-white rounded-sm shadow-[0_28px_60px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.12)] overflow-hidden"
            >
              {/* Back layer shadow sheets for realistic stacked feel */}
              <Image
                src={
                  isColour
                    ? "/images/plan-cad-detail.webp"
                    : "/images/gallery-house-elevation.webp"
                }
                alt={`Preview of ${active.id} ${isColour ? "colour CAD" : "black and white"} architectural plan`}
                fill
                sizes="(max-width: 1024px) 90vw, 55vw"
                className={`object-cover transition-all duration-500 ${
                  isColour ? "saturate-110 contrast-105" : "grayscale contrast-125"
                }`}
              />

              {/* Crisp Size Stamp Badge on Sheet Corner */}
              <motion.span
                key={`badge-${active.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 rounded-md bg-navy-950/88 backdrop-blur-sm text-white px-2.5 py-1 font-display text-[12px] sm:text-[14px] font-bold tracking-tight"
              >
                {active.id}
              </motion.span>
            </motion.div>
          </div>

          {/* Bottom live label */}
          <div className="relative z-10 mt-4 font-mono-tech text-[11px] tracking-[0.14em] text-white/55">
            {active.heightMm} mm height · {A4_RATIO[active.id]} area
          </div>
        </div>

        {/* RIGHT: Clean Interactive Studio Controls */}
        <div className="lg:col-span-5 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-white/10 bg-navy-950">
          <div className="space-y-7">
            {/* Animated Size Title */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-white leading-none">
                    {active.id}
                  </h3>
                  <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1 font-mono-tech text-[12px] font-medium text-cmyk-c">
                    {A4_RATIO[active.id]}
                  </span>
                </div>
                <p className="text-[15.5px] text-white/75 mt-2.5">
                  {USES[active.id]}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Size Selector Pills with Smooth Sliding Active Background */}
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50 mb-3">
                Select Size
              </span>
              <div className="grid grid-cols-5 gap-1.5 rounded-2xl bg-white/8 p-1.5 border border-white/10">
                {PAPER_SIZES.map((s) => {
                  const isActive = s.id === selectedId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedId(s.id)}
                      className={`relative py-2.5 rounded-xl font-display text-[15px] font-bold transition-colors ${
                        isActive ? "text-navy-950" : "text-white/75 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeSizePill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-white shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{s.id}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Colour / B&W Switch */}
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50 mb-3">
                Print Mode
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode("colour")}
                  className={`flex items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-semibold border transition-all ${
                    isColour
                      ? "bg-white/12 border-cmyk-c text-white"
                      : "bg-transparent border-white/15 text-white/60 hover:text-white"
                  }`}
                >
                  <span className="flex gap-1" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-cmyk-c" />
                    <span className="w-2 h-2 rounded-full bg-cmyk-m" />
                    <span className="w-2 h-2 rounded-full bg-cmyk-y" />
                  </span>
                  <span>Colour</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("bw")}
                  className={`flex items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-semibold border transition-all ${
                    !isColour
                      ? "bg-white/12 border-white text-white"
                      : "bg-transparent border-white/15 text-white/60 hover:text-white"
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white" aria-hidden="true" />
                  <span>B &amp; W</span>
                </button>
              </div>
            </div>

            {/* Dimensions */}
            <div className="grid grid-cols-2 gap-4 pt-5 border-t border-white/12">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-white/50">
                  Millimetres
                </span>
                <span className="font-display text-[17px] sm:text-[20px] font-bold text-white mt-0.5 block">
                  {active.widthMm} × {active.heightMm}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-white/50">
                  Inches
                </span>
                <span className="font-display text-[17px] sm:text-[20px] font-bold text-white mt-0.5 block">
                  {active.widthIn} × {active.heightIn}
                </span>
              </div>
            </div>
          </div>

          {/* Crisp Order CTA */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 px-6 text-[15px] font-semibold transition-colors shadow-lg"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>
              Order {active.id} {isColour ? "Colour" : "B&W"} Print
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
