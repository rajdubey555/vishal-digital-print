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

  // Lock body scroll & handle Escape while mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleMobileLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      // Wait one tick so menu closes & body overflow restores before scrolling
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }, 60);
    } else {
      window.location.hash = href;
    }
  };

  const waHref = getWhatsAppUrl(
    "Hello Vishal Digital Print, I would like to inquire about printing services."
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-white border-b border-paper-rule shadow-sm"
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
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            aria-label="Vishal Digital Print — Home"
          >
            <BrandLogoMark dark={!(scrolled || mobileOpen)} />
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
            className={`md:hidden relative z-10 inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors touch-manipulation cursor-pointer active:scale-95 ${
              scrolled || mobileOpen
                ? "border-paper-rule bg-white text-navy-900"
                : "border-white/30 bg-white/15 text-white"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer rendered outside header backdrop-blur stacking context */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 top-[71px] z-[60] md:hidden">
            {/* Tap-outside backdrop */}
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-navy-950/55 backdrop-blur-[2px]"
            />

            {/* Crisp white menu panel */}
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-white border-b border-paper-rule shadow-2xl px-6 py-5 flex flex-col"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMobileLinkClick(e, link.href)}
                  className="py-4 border-b border-paper-rule/70 text-[17px] font-display font-semibold text-navy-900 active:text-cmyk-c-deep touch-manipulation"
                >
                  {link.label}
                </a>
              ))}

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] active:bg-[#20bd5a] text-white py-3.5 text-[15px] font-semibold shadow-sm touch-manipulation"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
              </a>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
