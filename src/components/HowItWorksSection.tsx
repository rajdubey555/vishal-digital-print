"use client";

import React from "react";
import { motion } from "framer-motion";
import { Upload, SlidersHorizontal, Printer, PackageCheck } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Share File",
    sub: "WhatsApp or Email",
    icon: Upload,
    accent: "#00AEEF",
    // Percentage coordinates aligned with the desktop wave path
    desktopOffset: "lg:mt-14",
  },
  {
    num: "02",
    title: "Select Size",
    sub: "A0–A4 · Colour / B&W",
    icon: SlidersHorizontal,
    accent: "#EC008C",
    desktopOffset: "lg:mt-0",
  },
  {
    num: "03",
    title: "Print",
    sub: "Crisp & Calibrated",
    icon: Printer,
    accent: "#FACC15",
    desktopOffset: "lg:mt-14",
  },
  {
    num: "04",
    title: "Collect",
    sub: "Ready Fast",
    icon: PackageCheck,
    accent: "#4ADE80",
    desktopOffset: "lg:mt-0",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-navy-950 text-white py-20 sm:py-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="font-display font-bold tracking-[-0.03em] text-white text-center text-[clamp(2rem,3.8vw,3rem)] mb-14 sm:mb-20"
        >
          How It Works
        </motion.h2>

        {/* Desktop: Animated Curved Path */}
        <div className="hidden lg:block relative pb-4">
          {/* Flowing SVG Path Connecting Exact Icon Centers */}
          <svg
            viewBox="0 0 1000 120"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-0 w-full h-[120px]"
          >
            <defs>
              <linearGradient id="stepPathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00AEEF" />
                <stop offset="35%" stopColor="#EC008C" />
                <stop offset="70%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#4ADE80" />
              </linearGradient>
            </defs>

            {/* Subtle background dashed guide */}
            <path
              d="M 125 88 C 215 88, 285 32, 375 32 C 465 32, 535 88, 625 88 C 715 88, 785 32, 875 32"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />

            {/* Animated CMYK glowing route */}
            <motion.path
              d="M 125 88 C 215 88, 285 32, 375 32 C 465 32, 535 88, 625 88 C 715 88, 785 32, 875 32"
              stroke="url(#stepPathGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* 4 Floating Step Nodes */}
          <div className="relative grid grid-cols-4 gap-6">
            {STEPS.map((s, idx) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`flex flex-col items-center text-center ${s.desktopOffset}`}
                >
                  <div
                    className="relative w-16 h-16 rounded-full bg-navy-900 flex items-center justify-center shadow-[0_0_32px_rgba(0,0,0,0.45)] border-2"
                    style={{ borderColor: s.accent }}
                  >
                    <Icon
                      className="w-6 h-6"
                      style={{ color: s.accent }}
                      strokeWidth={1.9}
                    />
                    <span
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full font-mono-tech text-[10px] font-bold flex items-center justify-center text-navy-950"
                      style={{ backgroundColor: s.accent }}
                    >
                      {s.num}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mt-5">
                    {s.title}
                  </h3>
                  <span className="text-[13.5px] text-white/60 mt-1">{s.sub}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet: Balanced Centered Vertical Path */}
        <div className="lg:hidden relative w-fit mx-auto space-y-9 py-1">
          <span
            aria-hidden="true"
            className="absolute left-[27px] top-7 bottom-7 w-[2px]"
            style={{
              background:
                "linear-gradient(180deg, #00AEEF 0%, #EC008C 35%, #FACC15 70%, #4ADE80 100%)",
            }}
          />

          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative flex items-center gap-5"
              >
                <div
                  className="relative z-10 w-14 h-14 rounded-full bg-navy-900 flex items-center justify-center border-2 shrink-0 shadow-[0_0_24px_rgba(0,0,0,0.4)]"
                  style={{ borderColor: s.accent }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: s.accent }}
                    strokeWidth={1.9}
                  />
                  <span
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full font-mono-tech text-[9.5px] font-bold flex items-center justify-center text-navy-950"
                    style={{ backgroundColor: s.accent }}
                  >
                    {s.num}
                  </span>
                </div>
                <div className="min-w-[165px]">
                  <h3 className="font-display text-[19px] font-bold text-white leading-snug">
                    {s.title}
                  </h3>
                  <span className="block text-[13.5px] text-white/65 mt-0.5">
                    {s.sub}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
