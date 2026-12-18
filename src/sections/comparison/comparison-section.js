"use client";

import { useReducedMotion } from "motion/react";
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

export function ComparisonSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="comparison-heading"
      className="relative isolate overflow-hidden bg-surface py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_12%_14%,color-mix(in_srgb,var(--brand-primary)_7%,transparent),transparent_42%),linear-gradient(180deg,color-mix(in_srgb,var(--surface)_96%,var(--background)),var(--surface))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1737276746515-19ea864a6b80?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000')] bg-center bg-repeat bg-[length:1500px_auto] opacity-[0.115] mix-blend-multiply dark:grayscale dark:brightness-[0.58] dark:opacity-[0.12] dark:mix-blend-screen"
      />

      <Container className="relative z-10">
        <ComparisonHeader prefersReduced={prefersReduced} />

        <div className="grid gap-10 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-border/70">
          <ComparisonCard
            eyebrow="The conventional route"
            title="Typical manual setup"
            description="A general starter is useful, but its foundation still needs to be adapted to your project."
            steps={manualSteps}
            visualKind="manual"
            revealFrom="left"
            sceneIndex="01"
            prefersReduced={prefersReduced}
            className="sm:pr-7 lg:pr-10"
          />

          <ComparisonCard
            eyebrow="The choice-first route"
            title="With NextJS Master"
            description="Your project decisions guide what gets selected, generated and checked."
            steps={productSteps}
            visualKind="structured"
            revealFrom="right"
            sceneIndex="02"
            accent
            prefersReduced={prefersReduced}
            className="sm:pl-7 lg:pl-10"
          />
        </div>

        <p className="mt-8 max-w-2xl border-l border-brand-primary/55 pl-4 text-[12px] leading-[1.7] text-muted sm:mt-10 sm:text-[13px]">
          The difference is when the decisions happen: shape the foundation
          around the project before you start building features.
        </p>
      </Container>
    </section>
  );
}
