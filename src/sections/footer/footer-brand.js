"use client";

import { motion } from "motion/react";
import { Logo } from "@/components/shared/logo";
import { FooterNpmStats } from "./footer-npm-stats";

/* ── Brand block ──────────────────────────────────────────── */

export function FooterBrand({ prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-3 sm:items-start"
    >
      <Logo size="small" showGlow={false} />

      <p className="max-w-[240px] text-center text-[13px] leading-relaxed text-muted/50 sm:text-left">
        Build the foundation around your choices. Define, generate, and ship
        production-ready Next.js projects.
      </p>

      {/* NPM stats card — mobile only, hidden on desktop */}
      <div className="sm:hidden">
        <FooterNpmStats prefersReduced={prefersReduced} />
      </div>
    </motion.div>
  );}
