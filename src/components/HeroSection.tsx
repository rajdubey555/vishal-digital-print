"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { getWhatsAppUrl } from "@/data/site-data";

const PILLARS = [
  { title: "Plan Printing", href: "#plan-printing", dot: "bg-cmyk-c" },
  { title: "Digital Printing", href: "#digital-eco", dot: "bg-cmyk-m" },
  { title: "Eco & Signage", href: "#digital-eco", dot: "bg-cmyk-y" },
];

export function HeroSection() {
  const waHref = getWhatsAppUrl(
    "Hello Vishal Digital Print, I would like to print my files / plans."
  );

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-[95vh] flex flex-col justify-between bg-navy-950 text-white overflow-hidden"
    >
      {/* Full-bleed Background Photograph */}
      <Image
        src="/images/hero-plotter.webp"
        alt="Large-format plotter printer printing an architectural floor plan at Vishal Digital Print"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-[1.02]"
      />

      {/* Rich cinematic navy gradient overlay for crisp readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/72 to-navy-950/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/50"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-28 sm:pt-40 pb-10 sm:pb-12">
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold tracking-[-0.035em] leading-[1.02] text-white text-[clamp(2.85rem,6.6vw,5.6rem)] max-w-[14ch]"
        >
          Your Plans.
          <br />
          Printed to{" "}
          <span className="text-cmyk-c">Perfection.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="mt-6 text-[17px] sm:text-[19px] leading-[1.55] text-white/80 max-w-[44ch]"
        >
          Architectural plans, digital printing, binding, and wide-format signage —
          sharp quality, fast delivery, fair prices.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white px-7 py-4 text-[15px] font-semibold shadow-lg transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Send Files on WhatsApp</span>
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/30 text-white px-7 py-4 text-[15px] font-semibold transition-colors"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Simple Bottom Service Links */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pb-8 sm:pb-10"
      >
        <div className="border-t border-white/15 pt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
          {PILLARS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="inline-flex items-center gap-2.5 text-[14.5px] font-medium text-white/80 hover:text-white transition-colors"
            >
              <span className={`w-2 h-2 rounded-full ${item.dot}`} />
              <span>{item.title}</span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
