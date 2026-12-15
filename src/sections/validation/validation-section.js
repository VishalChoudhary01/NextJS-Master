"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ValidationHeader } from "./validation-header";
import { ValidationPipeline } from "./validation-pipeline";
import { points } from "@/sections/reliability/reliability.data";

export function ValidationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="validation-heading"
      className="relative isolate overflow-hidden bg-surface py-14 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[url('/brand/artwork/validation-paper-grain.svg')] bg-repeat bg-[length:480px_480px] opacity-[0.45] mix-blend-multiply dark:opacity-[0.3] dark:mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_72%_36%,rgba(161,122,39,0.05),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_72%_36%,rgba(235,196,93,0.035),transparent_62%)]"
      />

      <Container className="relative z-10">
        <ValidationHeader prefersReduced={prefersReduced} />
        <ValidationPipeline
          prefersReduced={prefersReduced}
          recoveryPoints={points}
        />
      </Container>
    </section>
  );
}
