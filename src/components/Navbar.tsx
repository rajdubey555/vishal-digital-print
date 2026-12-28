"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogoMark } from "./PrintMarks";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { getWhatsAppUrl } from "@/data/site-data";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Plan Printing", href: "#plan-printing" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHref = getWhatsAppUrl(
    "Hello Vishal Digital Print, I would like to inquire about printing services."
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-paper-rule shadow-sm"
          : "bg-navy-950/35 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <span className="flex-1 bg-cmyk-c" />
        <span className="flex-1 bg-cmyk-m" />
        <span className="flex-1 bg-cmyk-y" />
        <span className="flex-1 bg-navy-900" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-6">
        <a href="#home" aria-label="Vishal Digital Print — Home">
          <BrandLogoMark dark={!scrolled} />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[14px] font-medium transition-colors ${
                scrolled
                  ? "text-navy-900/80 hover:text-navy-950"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
            scrolled
              ? "border-paper-rule bg-white text-navy-900"
              : "border-white/25 bg-white/10 text-white"
          }`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="md:hidden overflow-hidden bg-white border-b border-paper-rule shadow-lg"
          >
            <div className="px-5 py-4 flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 border-b border-paper-rule/70 text-[16px] font-display font-medium text-navy-900"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 text-white py-3 text-[14px] font-semibold"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
