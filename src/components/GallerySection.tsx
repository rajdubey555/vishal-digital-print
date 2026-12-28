"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/site-data";
import { PaperReveal } from "./PaperReveal";

const CATEGORIES = ["All", "Plan Printing", "Digital Printing", "Eco Printing"] as const;
type FilterCategory = (typeof CATEGORIES)[number];

export function GallerySection() {
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visible =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    if (lightboxItem) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  return (
    <section id="gallery" className="scroll-mt-16 bg-paper py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <PaperReveal>
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-cmyk-c-deep mb-2">
              Our Work
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] text-navy-950 text-[clamp(2rem,3.8vw,3.1rem)] leading-tight">
              Printing Gallery
            </h2>
          </PaperReveal>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors ${
                  filter === cat
                    ? "bg-navy-900 text-white"
                    : "bg-paper-soft text-navy-900/75 hover:text-navy-950"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((item, idx) => (
              <motion.button
                layout
                type="button"
                key={item.id}
                onClick={() => setLightboxItem(item)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25, delay: idx * 0.02 }}
                aria-label={`View ${item.title}`}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-paper-soft shadow-sm hover:shadow-xl transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-cmyk-c"
              >
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 via-navy-950/25 to-transparent p-4 text-left opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <span className="block font-display text-[15px] font-semibold text-white">
                    {item.title}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[70] bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl bg-white overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-navy-950/85 text-white flex items-center justify-center hover:bg-navy-900"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative aspect-[16/10] bg-navy-950">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.caption}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>
              <div className="px-6 py-4 flex items-center justify-between gap-4">
                <h4 className="font-display text-lg font-bold text-navy-950">
                  {lightboxItem.title}
                </h4>
                <span className="text-[13px] font-medium text-slate-muted">
                  {lightboxItem.category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
