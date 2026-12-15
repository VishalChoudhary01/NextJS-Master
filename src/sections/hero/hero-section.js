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
      className="hero-section-scene relative isolate flex min-h-[calc(100svh-68px)] items-center overflow-hidden bg-background py-14 sm:py-16 xl:py-18"
    >
      <div className="hero-shell relative z-10 grid w-full grid-cols-1 items-center gap-10 xl:grid-cols-[minmax(480px,0.93fr)_minmax(0,1.07fr)] xl:gap-14">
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
          className="hero-intro-preview relative min-w-0 w-full"
        >
          <GeneratorPreview />
        </motion.div>
      </div>
    </section>
  );
}
