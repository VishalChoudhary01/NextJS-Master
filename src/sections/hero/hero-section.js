"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { HeroContent } from "./hero-content";
import { GeneratorPreview } from "./generator-preview";
import { HeroFrameworkArt } from "@/components/shared/hero-framework-art";

export function HeroSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], [12, -16]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-68px)] items-center overflow-hidden bg-background py-14 sm:py-16 xl:py-18"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-[7%] z-0 hidden aspect-square w-[min(31vw,500px)] opacity-[0.12] xl:block"
        style={{ y: prefersReducedMotion ? 0 : sceneY }}
      >
        <HeroFrameworkArt prefersReduced={prefersReducedMotion} />
      </motion.div>

      <div className="hero-shell relative z-10 grid w-full grid-cols-1 items-center gap-10 xl:grid-cols-[minmax(480px,0.93fr)_minmax(0,1.07fr)] xl:gap-14">
        <div className="w-full max-w-[680px] xl:pr-2">
          <HeroContent prefersReduced={prefersReducedMotion} />
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 w-full"
        >
          <GeneratorPreview />
        </motion.div>
      </div>
    </section>
  );
}
