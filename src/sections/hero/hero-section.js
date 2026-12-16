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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_18%_28%,color-mix(in_srgb,var(--brand-primary)_11%,transparent),transparent_44%)] opacity-70 dark:opacity-[0.88]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--border)_32%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_32%,transparent)_1px,transparent_1px)] [background-size:var(--hero-grid-cell)_var(--hero-grid-cell)] opacity-55 dark:opacity-65 max-xl:[mask-image:linear-gradient(180deg,transparent_0%,#000_28%,#000_76%,transparent_100%)] xl:[mask-image:linear-gradient(90deg,transparent_0%,transparent_38%,#000_56%,#000_84%,transparent_100%)]"
      />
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
