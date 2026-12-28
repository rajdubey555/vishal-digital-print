"use client";

import React from "react";
import { PaperSizeComparison } from "./PaperSizeComparison";
import { PaperReveal } from "./PaperReveal";

const TAGS = [
  "Architectural Drawings",
  "House Plans",
  "Engineering",
  "CAD (PDF / DWG)",
  "Rolled or Folded",
];

export function PlanPrintingSection() {
  return (
    <section
      id="plan-printing"
      className="scroll-mt-16 bg-paper-soft border-y border-paper-rule py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Clean, Punchy Header */}
        <PaperReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-cmyk-c-deep mb-2">
              Large-Format Plotting
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.04] text-navy-950 text-[clamp(2rem,4vw,3.2rem)]">
              Plan Printing &amp; Size Guide
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white border border-paper-rule px-3.5 py-1.5 text-[13px] font-medium text-navy-900/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </PaperReveal>

        {/* Unique Interactive Live Paper Stage */}
        <PaperReveal delay={0.08}>
          <PaperSizeComparison />
        </PaperReveal>
      </div>
    </section>
  );
}
