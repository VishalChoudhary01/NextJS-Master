"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ValidationHeader } from "./validation-header";
import { ValidationPipeline } from "./validation-pipeline";

/* ── Main component ──────────────────────────────────────── */

export function ValidationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="validation-heading"
      className="relative overflow-hidden bg-surface py-12 sm:py-16 md:py-20 lg:py-24"
    >
      {/* ── Subtle grid-lines background — §18 ──── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <Container className="relative z-10">
        <ValidationHeader prefersReduced={prefersReduced} />
        <ValidationPipeline prefersReduced={prefersReduced} />
      </Container>
    </section>
  );
}
