"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { FooterBrand } from "./footer-brand";
import { FooterNav } from "./footer-nav";
import { FooterBottom } from "./footer-bottom";
import { FooterArchitectureArt } from "./footer-architecture-art";

const footerSceneVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.16,
    },
  },
};

const footerRevealVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

const footerRuleVariants = {
  hidden: { opacity: 0.3, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] },
  },
};

export function FooterSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer
      aria-label="Site footer"
      className="relative isolate overflow-hidden border-t border-[#49453B] bg-[#14130F] text-[#F2F0E9]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] -top-[28%] z-0 h-[150%] w-[82%] bg-[radial-gradient(ellipse_at_68%_43%,rgba(235,196,93,0.16)_0%,rgba(195,154,67,0.085)_34%,rgba(161,122,39,0.035)_52%,transparent_74%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[8%] z-0 h-[70%] w-[44%] bg-[radial-gradient(ellipse_at_62%_42%,rgba(255,232,176,0.055)_0%,transparent_68%)] blur-2xl"
      />
      <Container className="relative z-10">
        <motion.div
          variants={footerSceneVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          className="py-12 sm:py-14 lg:py-16"
        >
          <div className="grid items-start gap-x-8 gap-y-10 md:grid-cols-[minmax(220px,0.9fr)_minmax(0,1.1fr)] lg:grid-cols-[minmax(210px,0.82fr)_minmax(0,1.55fr)_minmax(210px,0.88fr)] lg:gap-x-10 xl:gap-x-14">
            <FooterBrand
              variants={footerRevealVariants}
              className="md:col-start-1 md:row-start-1 lg:col-start-1 lg:row-start-1"
            />

            <FooterArchitectureArt
              variants={footerRevealVariants}
              className="md:col-start-2 md:row-start-1 lg:col-start-3 lg:row-start-1"
            />

            <FooterNav
              variants={footerRevealVariants}
              className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1"
              prefersReduced={prefersReducedMotion ?? false}
            />
          </div>

          <motion.div
            aria-hidden="true"
            variants={footerRuleVariants}
            className="mt-10 h-px origin-left bg-gradient-to-r from-[#A17A27]/65 via-[#625238]/55 to-transparent sm:mt-12"
          />

          <div className="pt-5 sm:pt-6">
            <FooterBottom
              prefersReduced={prefersReducedMotion ?? false}
              variants={footerRevealVariants}
            />
          </div>
        </motion.div>
      </Container>
    </footer>
  );
}
