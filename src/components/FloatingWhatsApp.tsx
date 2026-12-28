"use client";

import React from "react";
import { motion } from "framer-motion";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { getWhatsAppUrl } from "@/data/site-data";

export function FloatingWhatsApp() {
  const href = getWhatsAppUrl(
    "Hello Vishal Digital Print, I would like to inquire about printing."
  );

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Vishal Digital Print"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.3 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-[0_6px_22px_rgba(37,211,102,0.42)] transition-colors"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </motion.a>
  );
}
