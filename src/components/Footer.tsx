"use client";

import React from "react";
import { ArrowUp, Phone, Mail, MapPin, Clock } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site-data";
import { BrandLogoMark } from "./PrintMarks";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Subtle CMYK Top Accent Bar */}
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <span className="flex-1 bg-cmyk-c" />
        <span className="flex-1 bg-cmyk-m" />
        <span className="flex-1 bg-cmyk-y" />
        <span className="flex-1 bg-white/80" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogoMark dark />
            <p className="text-[14px] leading-[1.65] text-white/65 max-w-[34ch]">
              Your trusted partner for architectural plan printing, CAD plotting,
              digital printing, binding, and wide-format signage.
            </p>
            <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
              <span className="w-5 h-1.5 rounded-full bg-cmyk-c" />
              <span className="w-5 h-1.5 rounded-full bg-cmyk-m" />
              <span className="w-5 h-1.5 rounded-full bg-cmyk-y" />
              <span className="w-5 h-1.5 rounded-full bg-white/75" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-[15px] font-semibold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/65">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#plan-printing" className="hover:text-white transition-colors">
                  Plan Printing
                </a>
              </li>
              <li>
                <a href="#size-guide" className="hover:text-white transition-colors">
                  A0–A4 Size Guide
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-[15px] font-semibold text-white">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/65">
              <li>
                <a href="#plan-printing" className="hover:text-white transition-colors">
                  Architectural &amp; House Plans
                </a>
              </li>
              <li>
                <a href="#plan-printing" className="hover:text-white transition-colors">
                  CAD &amp; Engineering Drawings
                </a>
              </li>
              <li>
                <a href="#digital-eco" className="hover:text-white transition-colors">
                  Xerox &amp; Colour Laser Print
                </a>
              </li>
              <li>
                <a href="#digital-eco" className="hover:text-white transition-colors">
                  Ammonia, Scanning &amp; Lamination
                </a>
              </li>
              <li>
                <a href="#digital-eco" className="hover:text-white transition-colors">
                  Spiral, Thesis Binding &amp; Stamps
                </a>
              </li>
              <li>
                <a href="#digital-eco" className="hover:text-white transition-colors">
                  Flex, Vinyl, Standees &amp; Backlit
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-[15px] font-semibold text-white">
              Contact Us
            </h3>
            <ul className="space-y-3 text-[14px] text-white/70">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-cmyk-c shrink-0" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-cmyk-m shrink-0" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2},{" "}
                  {SITE_CONFIG.cityStatePin}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-cmyk-y shrink-0" />
                <span>{SITE_CONFIG.hours}</span>
              </li>
            </ul>

            <a
              href={getWhatsAppUrl(
                "Hello Vishal Digital Print, I would like to inquire about printing."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 text-[13.5px] font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/50">
          <span>© 2026 {SITE_CONFIG.brandName}. All rights reserved.</span>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
