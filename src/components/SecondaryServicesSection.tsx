"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { DIGITAL_SERVICES, ECO_SERVICES, getWhatsAppUrl } from "@/data/site-data";
import { PaperReveal } from "./PaperReveal";

export function SecondaryServicesSection() {
  const [tab, setTab] = useState<"digital" | "eco">("digital");

  const isDigital = tab === "digital";
  const items = isDigital ? DIGITAL_SERVICES : ECO_SERVICES;

  return (
    <section id="digital-eco" className="scroll-mt-16 bg-paper py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Toggle Pills */}
        <PaperReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-cmyk-m mb-2">
              More Print Services
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] text-navy-950 text-[clamp(2rem,3.8vw,3.1rem)] leading-tight">
              Digital &amp; Eco Printing
            </h2>
          </div>

          <div
            className="inline-flex rounded-full bg-paper-soft p-1.5 border border-paper-rule self-start md:self-auto"
            role="tablist"
            aria-label="Service category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isDigital}
              onClick={() => setTab("digital")}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-[13.5px] sm:text-[14px] font-semibold transition-all ${
                isDigital
                  ? "bg-navy-900 text-white shadow-sm"
                  : "text-navy-900/75 hover:text-navy-950"
              }`}
            >
              Digital Printing
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isDigital}
              onClick={() => setTab("eco")}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-[13.5px] sm:text-[14px] font-semibold transition-all ${
                !isDigital
                  ? "bg-navy-900 text-white shadow-sm"
                  : "text-navy-900/75 hover:text-navy-950"
              }`}
            >
              Eco Printing
            </button>
          </div>
        </PaperReveal>

        {/* Clean Tabbed Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-paper-soft border border-paper-rule p-5 sm:p-8"
          >
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-white">
                <Image
                  src={
                    isDigital
                      ? "/images/service-digital-press.webp"
                      : "/images/service-eco-printing.webp"
                  }
                  alt={
                    isDigital
                      ? "Modern digital colour laser printer and bound booklets"
                      : "Wide-format eco-solvent banner and vinyl printer"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-bold text-navy-950 mb-5">
                {isDigital
                  ? "Office Docs, Finishing & Binding"
                  : "Outdoor Banners, Vinyl & Displays"}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {items.map((service) => (
                  <a
                    key={service.number}
                    href={getWhatsAppUrl(
                      `Hello Vishal Digital Print, I would like a quote for ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl bg-white border border-paper-rule hover:border-navy-900/30 hover:shadow-sm px-4 py-3.5 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isDigital ? "text-cmyk-m" : "text-[#d99b00]"
                        }`}
                      />
                      <span className="font-medium text-[15px] text-navy-950 group-hover:text-blueprint transition-colors">
                        {service.title}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-navy-950 shrink-0 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
