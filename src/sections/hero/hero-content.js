"use client";

import { Play } from "lucide-react";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { motion } from "motion/react";
import { Button } from "@/components/common/button";

export function HeroContent({ prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="w-full lg:max-w-[430px]"
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-7 shrink-0 bg-brand-primary" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-brand-primary sm:text-[11px]">
          A choose-first Next.js generator
        </span>
      </div>

      <h1
        id="hero-heading"
        className="mt-6 max-w-[470px] text-[clamp(2.75rem,4.6vw,4.5rem)] font-semibold leading-[0.99] tracking-[-0.065em] text-foreground"
      >
        A Next.js foundation shaped by your choices.
      </h1>

      <p className="mt-6 max-w-[430px] text-[15px] leading-[1.78] text-muted sm:text-[16px]">
        Choose your project type, language, styling and optional capabilities.
        NextJS Master builds the matching dependencies and architecture, then
        validates the project before promoting it to your destination folder.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button
          href="#hero-terminal"
          size="md"
          variant="solid"
          trailingIcon={<ArrowRight02Icon size={15} duration={0.48} />}
        >
          Explore the CLI
        </Button>

        <Button
          href="#real-run-title"
          size="md"
          variant="outline"
          leadingIcon={<Play size={13} fill="currentColor" strokeWidth={1.5} />}
        >
          Watch a real run
        </Button>
      </div>
    </motion.div>
  );
}
