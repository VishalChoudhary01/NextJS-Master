"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ComparisonHeader } from "./comparison-header";
import { ComparisonCard } from "./comparison-card";

const manualSteps = [
  {
    title: "Begin with a generic scaffold",
    description: "The starter's defaults become the base you need to review.",
  },
  {
    title: "Audit what came with it",
    description: "Decide which examples, files and defaults should stay.",
  },
  {
    title: "Choose the libraries",
    description: "Work out which tools fit the requirements of this project.",
  },
  {
    title: "Install and wire everything",
    description: "Add packages, connect providers and align configuration.",
  },
  {
    title: "Shape the app structure",
    description: "Organize files and remove the parts you do not need.",
  },
  {
    title: "Run checks and resolve issues",
    description: "Verify the setup and handle any integration gaps.",
  },
];

const productSteps = [
  {
    title: "Define the project first",
    description: "Choose project type, language, styling and package manager.",
  },
  {
    title: "Select the capabilities",
    description: "Choose the integrations and UI options this build requires.",
  },
  {
    title: "Resolve the dependency plan",
    description: "Match packages, providers and configuration to those choices.",
  },
  {
    title: "Generate the selected architecture",
    description: "Create the files and wiring required by the chosen options.",
  },
  {
    title: "Install selected dependencies",
    description: "Install the packages included in the generated project plan.",
  },
  {
    title: "Validate the generated output",
    description: "Run the generator's supported checks before handing it over.",
  },
];

const comparisonVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.04 },
  },
};

export function ComparisonSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="comparison-heading"
      className="relative overflow-hidden bg-surface py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <ComparisonHeader prefersReduced={prefersReduced} />

        <motion.div
          variants={comparisonVariants}
          initial={prefersReduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          className="grid gap-9 sm:grid-cols-2 sm:gap-0"
        >
          <ComparisonCard
            eyebrow="The conventional route"
            title="Typical manual setup"
            description="A general starter is useful, but its foundation still needs to be adapted to your project."
            steps={manualSteps}
            className="comparison-panel comparison-panel--manual sm:pr-9 lg:pr-14"
          />

          <ComparisonCard
            eyebrow="The choice-first route"
            title="With NextJS Master"
            description="Your project decisions guide what gets selected, generated and checked."
            steps={productSteps}
            accent
            className="comparison-panel comparison-panel--structured sm:border-l sm:border-l-border sm:pl-9 lg:pl-14"
          />
        </motion.div>

        <p className="mt-8 max-w-2xl border-l border-brand-primary/55 pl-4 text-[12px] leading-[1.7] text-muted sm:mt-10 sm:text-[13px]">
          The difference is when the decisions happen: shape the foundation
          around the project before you start building features.
        </p>
      </Container>
    </section>
  );
}
