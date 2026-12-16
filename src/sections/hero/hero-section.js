"use client";

import { motion, useReducedMotion } from "motion/react";
import { HeroContent } from "./hero-content";
import { GeneratorPreview } from "./generator-preview";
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
      className="relative isolate flex min-h-[calc(100svh-68px)] items-center overflow-hidden bg-background py-14 sm:py-16 xl:py-18"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_18%_28%,color-mix(in_srgb,var(--brand-primary)_11%,transparent),transparent_44%),linear-gradient(90deg,transparent_0_7.9%,color-mix(in_srgb,var(--border-strong)_26%,transparent)_8%,transparent_8.1%),repeating-linear-gradient(0deg,transparent_0_47px,color-mix(in_srgb,var(--border)_36%,transparent)_47px_48px),repeating-linear-gradient(90deg,transparent_0_47px,color-mix(in_srgb,var(--border)_36%,transparent)_47px_48px)] [background-size:100%_100%,100%_100%,50%_50%,50%_50%] [mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_74%)] opacity-70 dark:opacity-[0.88] max-md:[mask-image:linear-gradient(180deg,#000_0%,transparent_64%)] max-md:opacity-50"
      />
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
