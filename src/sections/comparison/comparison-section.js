"use client";

import { useReducedMotion, motion } from "motion/react";
import { Container } from "@/components/common/container";
import { ComparisonHeader } from "./comparison-header";
import { ComparisonCard } from "./comparison-card";

/* ── Motion variant ──────────────────────────────────────── */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

/* ── Data ────────────────────────────────────────────────── */

const manualSteps = [
  "Create Next.js",
  "Choose libraries",
  "Install packages",
  "Configure",
  "Wire providers",
  "Fix imports",
  "Clean architecture",
  "Test",
];

const productSteps = [
  "Define the project",
  "Choose capabilities",
  "Generate",
  "Wire",
  "Validate",
  "Start building",
];

/* ── Main component ──────────────────────────────────────── */

export function ComparisonSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="comparison-heading"
      className="relative overflow-hidden bg-surface py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <ComparisonHeader prefersReduced={prefersReduced} />

        {/* ── Comparison columns — §48 ─────────────── */}
        <motion.div
          variants={stagger}
          initial={prefersReduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 sm:gap-8"
        >
          <ComparisonCard
            title="Manual setup"
            dotColor="bg-muted/40"
            titleColor="text-muted"
            steps={manualSteps}
            accent={false}
            prefersReduced={prefersReduced}
          />

          <ComparisonCard
            title="NextJS Master"
            dotColor="bg-brand-primary"
            titleColor="text-brand-primary"
            steps={productSteps}
            accent={true}
            caption="The setup follows your choices."
            prefersReduced={prefersReduced}
          />
        </motion.div>
      </Container>
    </section>
  );
}
