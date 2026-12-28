"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PaperReveal } from "./PaperReveal";

const CATEGORIES = [
  {
    num: "01",
    title: "Plan Printing",
    subtitle: "A0 – A4 · Architectural, House & CAD Drawings",
    image: "/images/plan-rolled-blueprints.webp",
    href: "#plan-printing",
    accent: "#00AEEF",
    alt: "Rolled architectural blueprints and flat CAD floor plans",
  },
  {
    num: "02",
    title: "Digital Printing",
    subtitle: "Xerox · Colour Laser · Ammonia · Binding · Stamps",
    image: "/images/service-digital-press.webp",
    href: "#digital-eco",
    accent: "#EC008C",
    alt: "Commercial colour laser printer with bound thesis books and booklets",
  },
  {
    num: "03",
    title: "Eco & Signage",
    subtitle: "Flex · Vinyl · Canvas · Posters · Standees · Backlit",
    image: "/images/service-eco-printing.webp",
    href: "#digital-eco",
    accent: "#FACC15",
    alt: "Wide-format eco-solvent printing machine producing outdoor signage",
  },
];

export function ServicesOverviewSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="services" className="scroll-mt-16 bg-paper py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <PaperReveal className="mb-10">
          <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-cmyk-c-deep mb-2">
            What We Print
          </span>
          <h2 className="font-display font-bold tracking-[-0.03em] text-navy-950 text-[clamp(2rem,4vw,3.2rem)] leading-tight">
            Everything Under One Roof.
          </h2>
        </PaperReveal>

        {/* Desktop: Interactive Expanding Full-Bleed Photo Panels */}
        <div className="hidden md:flex gap-3 h-[470px] lg:h-[520px]">
          {CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.a
                key={cat.title}
                href={cat.href}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                animate={{ flex: isActive ? 2.25 : 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-3xl overflow-hidden bg-navy-950 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cmyk-c"
              >
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 1280px) 60vw, 720px"
                  className={`object-cover transition-transform duration-700 ease-out ${
                    isActive ? "scale-[1.04]" : "scale-100"
                  }`}
                />

                {/* Smooth dark readability scrim */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-navy-950/15 ${
                    isActive ? "opacity-100" : "opacity-85"
                  }`}
                />

                {/* Top CMYK accent line */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-1.5 transition-opacity duration-300"
                  style={{
                    backgroundColor: cat.accent,
                    opacity: isActive ? 1 : 0.45,
                  }}
                />

                {/* Top Number + Arrow */}
                <div className="absolute top-6 inset-x-6 flex items-center justify-between">
                  <span className="font-mono-tech text-[13px] font-medium tracking-[0.14em] text-white/80">
                    {cat.num}
                  </span>
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      isActive
                        ? "bg-white text-navy-950 border-white rotate-0"
                        : "bg-white/10 text-white border-white/25 -rotate-12"
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-7 inset-x-7">
                  <h3 className="font-display text-2xl lg:text-3xl font-bold tracking-[-0.025em] text-white whitespace-nowrap">
                    {cat.title}
                  </h3>

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : 10,
                      height: isActive ? "auto" : 0,
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-[14.5px] text-white/85 mt-2 max-w-[40ch]">
                      {cat.subtitle}
                    </p>
                  </motion.div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Mobile: Clean Stacked Full-Bleed Photo Cards */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.title}
              href={cat.href}
              className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-navy-950"
            >
              <Image
                src={cat.image}
                alt={cat.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-1"
                style={{ backgroundColor: cat.accent }}
              />
              <div className="absolute bottom-4 inset-x-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {cat.title}
                  </h3>
                  <p className="text-[12.5px] text-white/80 mt-0.5">{cat.subtitle}</p>
                </div>
                <span className="w-9 h-9 rounded-full bg-white text-navy-950 flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
