"use client";

import { motion, useReducedMotion } from "motion/react";
import { HeroContent } from "./hero-content";
import { GeneratorPreview } from "./generator-preview";
import { HeroGrid } from "./hero-grid";
import { useBrandIntro } from "@/components/shared/brand-intro-provider";

const heroEase = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = Boolean(prefersReducedMotion);
  const { introComplete } = useBrandIntro();
  const heroReady = introComplete || reduceMotion;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-68px)] items-center overflow-hidden bg-background py-14 [--hero-grid-cell:30px] sm:py-16 sm:[--hero-grid-cell:40px] md:[--hero-grid-cell:42px] xl:py-18 xl:[--hero-grid-cell:48px]"
    >
      <HeroGrid />

      <div className="relative z-10 grid w-full grid-cols-1 items-center gap-10 pl-[clamp(1.25rem,calc((100vw-1440px)/2+2rem),6rem)] pr-5 xl:grid-cols-[minmax(480px,0.93fr)_minmax(0,1.07fr)] xl:gap-14 xl:pr-0">
        <div className="w-full max-w-[680px] xl:pr-2">
          <HeroContent prefersReduced={reduceMotion} />
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.992 }}
          animate={
            heroReady
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 18, scale: 0.992 }
          }
          transition={{
            duration: 0.84,
            delay: heroReady && !reduceMotion ? 0.26 : 0,
            ease: heroEase,
          }}
          className="relative min-w-0 w-full"
        >
          <GeneratorPreview />
        </motion.div>
      </div>
    </section>
  );
}
