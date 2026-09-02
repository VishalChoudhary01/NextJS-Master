"use client";

import { useReducedMotion, motion } from "motion/react";
import { Container } from "@/components/common/container";
import { DotGrid } from "@/components/patterns/dot-grid";
import { HeroContent } from "./hero-content";
import { GeneratorPreview } from "./generator-preview";

/* ── Motion variants ─────────────────────────────────────── */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

/* ── Main hero ───────────────────────────────────────────── */

/**
 * §37: downloadCount is fetched server-side in page.js via getNpmDownloads()
 * and passed as a prop. No client-side fetch needed.
 */
export function HeroSection({ downloadCount = null, npmVersion = null }) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-72px)]  flex-col justify-center overflow-hidden py-12 sm:py-16 lg:py-17"
    >
      {/* Dot-grid background */}
      <DotGrid />

      <Container className="relative z-10">
        <motion.div
          variants={stagger}
          initial={prefersReduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12"
        >
          {/* ═══════════════════════════════════════════════
              LEFT — Copy + Actions
             ═══════════════════════════════════════════════ */}
          <HeroContent
            prefersReduced={prefersReduced}
            downloadCount={downloadCount}
            npmVersion={npmVersion}
          />

          {/* ═══════════════════════════════════════════════
              RIGHT — Terminal / Configurator Preview
             ═══════════════════════════════════════════════ */}
          <div className="lg:col-span-5">
            <GeneratorPreview prefersReduced={prefersReduced} />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
