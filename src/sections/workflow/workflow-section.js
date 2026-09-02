"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { WorkflowHeader } from "./workflow-header";
import { WorkflowDesktop } from "./workflow-desktop";
import { WorkflowMobile } from "./workflow-mobile";

/* -- Component --------------------------------------------- */

export function WorkflowSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="workflow-heading"
      className="relative overflow-hidden bg-surface py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <WorkflowHeader prefersReduced={prefersReduced} />

        {/* ── Desktop: flat timeline — §73, §74 ──── */}
        <WorkflowDesktop prefersReduced={prefersReduced} />

        {/* ── Mobile: grouped vertical story — §73 ── */}
        <WorkflowMobile prefersReduced={prefersReduced} />
      </Container>
    </section>
  );
}
