"use client";

import { Play } from "lucide-react";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { motion } from "motion/react";
import { Button } from "@/components/common/button";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";
import { useBrandIntro } from "@/components/shared/brand-intro-provider";

const contentEase = [0.22, 1, 0.36, 1];

const contentVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.11,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 13 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: contentEase,
    },
  },
};

export function HeroContent({ prefersReduced }) {
  const { introComplete } = useBrandIntro();
  const heroReady = introComplete || prefersReduced;

  return (
    <motion.div
      variants={contentVariants}
      initial={prefersReduced ? false : "hidden"}
      animate={heroReady ? "visible" : "hidden"}
      className="hero-intro-content w-full max-w-[650px]"
    >
      <motion.div variants={itemVariants} className="flex items-center gap-3">
        <span className="h-px w-8 shrink-0 bg-brand-primary" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-brand-primary sm:text-[11px]">
          Next.js project generator
        </span>
      </motion.div>

      <motion.h1
        id="hero-heading"
        variants={itemVariants}
        className="mt-6 max-w-[650px] text-[clamp(3rem,4.55vw,4.9rem)] font-semibold leading-[0.97] tracking-[-0.068em] text-foreground"
      >
        Start with a{" "}
        <BrandGradientText>Next.js stack</BrandGradientText> that fits your
        project.
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="mt-6 max-w-[550px] text-[15px] leading-[1.78] text-muted sm:text-[16px]"
      >
        Choose your project type, language, styling and tools. NextJS Master
        assembles the matching structure, installs your selected dependencies,
        and validates the result before handoff.
      </motion.p>

      <motion.div
        variants={itemVariants}
        className="mt-8 flex flex-wrap items-center gap-3"
      >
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
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="mt-9 max-w-[550px] border-t border-border pt-4"
      >
        <ol
          aria-label="Generator workflow"
          className="grid grid-cols-3 gap-3 sm:gap-5"
        >
          <li className="flex flex-col gap-1.5">
            <span className="font-mono text-[10px] tracking-[0.12em] text-brand-primary">
              01
            </span>
            <span className="text-[12px] font-medium text-foreground">
              Configure
            </span>
          </li>
          <li className="flex flex-col gap-1.5">
            <span className="font-mono text-[10px] tracking-[0.12em] text-brand-primary">
              02
            </span>
            <span className="text-[12px] font-medium text-foreground">
              Generate
            </span>
          </li>
          <li className="flex flex-col gap-1.5">
            <span className="font-mono text-[10px] tracking-[0.12em] text-brand-primary">
              03
            </span>
            <span className="text-[12px] font-medium text-foreground">
              Validate
            </span>
          </li>
        </ol>
      </motion.div>
    </motion.div>
  );
}
