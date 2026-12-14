"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { WorkflowHeader } from "./workflow-header";
import { WorkflowDesktop } from "./workflow-desktop";
import { WorkflowMobile } from "./workflow-mobile";

export function WorkflowSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="workflow-heading"
      className="relative overflow-hidden bg-background py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <WorkflowHeader prefersReduced={prefersReduced} />
        <WorkflowDesktop prefersReduced={prefersReduced} />
        <WorkflowMobile prefersReduced={prefersReduced} />
      </Container>
    </section>
  );
}
