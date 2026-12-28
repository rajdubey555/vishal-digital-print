"use client";

import React from "react";
import { motion } from "framer-motion";

interface PaperRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "sheet";
}

/**
 * Subtle "paper sheet emerging from plotter" reveal animation.
 * Honors prefers-reduced-motion automatically via Framer Motion.
 */
export function PaperReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: PaperRevealProps) {
  const initial =
    direction === "left"
      ? { opacity: 0, x: -24 }
      : direction === "right"
      ? { opacity: 0, x: 24 }
      : direction === "sheet"
      ? { opacity: 0, y: 18, clipPath: "inset(0 0 12% 0)" }
      : { opacity: 0, y: 20 };

  const animate =
    direction === "sheet"
      ? { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }
      : { opacity: 1, x: 0, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
