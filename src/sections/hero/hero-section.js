"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { HeroContent } from "./hero-content";
import { GeneratorPreview } from "./generator-preview";
import { HeroFrameworkArt } from "@/components/shared/hero-framework-art";

export function HeroSection({ downloadCount = null, npmVersion = null }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-background py-14 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="hero-art-layer">
        <HeroFrameworkArt prefersReduced={prefersReducedMotion} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-background/0 via-background/15 to-background lg:block"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          <HeroContent
            prefersReduced={prefersReducedMotion}
            downloadCount={downloadCount}
            npmVersion={npmVersion}
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 lg:col-span-7"
          >
            <GeneratorPreview prefersReduced={prefersReducedMotion} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
