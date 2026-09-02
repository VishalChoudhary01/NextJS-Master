"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ProblemHeader } from "./problem-header";
import { StepFlow } from "./step-flow";

/* ── Main component ──────────────────────────────────────── */

export function ProblemSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="problem-heading"
      className="relative overflow-hidden bg-background py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <ProblemHeader prefersReduced={prefersReduced} />
        <StepFlow prefersReduced={prefersReduced} />
      </Container>
    </section>
  );
}
