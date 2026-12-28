"use client";

import React from "react";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site-data";
import { PaperReveal } from "./PaperReveal";

export function ContactSection() {
  const waHref = getWhatsAppUrl(
    "Hello Vishal Digital Print, I would like to get a quote for printing."
  );

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-paper-soft border-t border-paper-rule py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <PaperReveal className="lg:col-span-5 rounded-3xl bg-white border border-paper-rule p-7 sm:p-9 flex flex-col justify-between gap-8 shadow-sm">
            <div>
              <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-cmyk-c-deep mb-2">
                Get In Touch
              </span>
              <h2 className="font-display font-bold tracking-[-0.03em] text-navy-950 text-[clamp(2rem,3.4vw,2.75rem)] leading-tight">
                Visit or Message Us
              </h2>

              <div className="mt-7 space-y-5 text-[15px]">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-3.5 text-navy-950 font-semibold hover:text-blueprint transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-paper-soft flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-cmyk-c-deep" />
                  </span>
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>

                <a
                  href={SITE_CONFIG.emailHref}
                  className="flex items-center gap-3.5 text-navy-950 hover:text-blueprint transition-colors break-all"
                >
                  <span className="w-10 h-10 rounded-full bg-paper-soft flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-cmyk-m" />
                  </span>
                  <span>{SITE_CONFIG.email}</span>
                </a>

                <div className="flex items-start gap-3.5 text-slate-ink">
                  <span className="w-10 h-10 rounded-full bg-paper-soft flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-navy-900" />
                  </span>
                  <span className="pt-1.5">
                    {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2},{" "}
                    {SITE_CONFIG.cityStatePin}
                  </span>
                </div>

                <div className="flex items-center gap-3.5 text-slate-ink">
                  <span className="w-10 h-10 rounded-full bg-paper-soft flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#d99b00]" />
                  </span>
                  <span>{SITE_CONFIG.hours}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white px-6 py-3.5 text-[14.5px] font-semibold whitespace-nowrap transition-colors"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                <span>WhatsApp Now</span>
              </a>
              <a
                href={SITE_CONFIG.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full border border-paper-rule hover:border-navy-900 px-6 py-3.5 text-[14px] font-semibold text-navy-900 whitespace-nowrap transition-colors"
              >
                <span>Directions</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </PaperReveal>

          <PaperReveal delay={0.08} className="lg:col-span-7">
            <div className="relative w-full h-full min-h-[340px] rounded-3xl overflow-hidden border border-paper-rule shadow-sm bg-paper-rule">
              <iframe
                title="Vishal Digital Print on Google Maps"
                src={SITE_CONFIG.mapEmbedUrl}
                className="w-full h-full border-0 min-h-[340px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </PaperReveal>
        </div>
      </div>
    </section>
  );
}
