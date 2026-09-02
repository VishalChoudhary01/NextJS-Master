"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ShadcnHeader } from "./shadcn-header";
import { ShadcnProcess } from "./shadcn-process";
import { ShadcnOutput } from "./shadcn-output";

/* ── Main component ──────────────────────────────────────── */

export function ShadcnSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="shadcn-heading"
      className="relative overflow-hidden bg-background py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <ShadcnHeader prefersReduced={prefersReduced} />

        {/* ── Process + Output — §65 ──────────────── */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <ShadcnProcess prefersReduced={prefersReduced} />
          <ShadcnOutput prefersReduced={prefersReduced} />
        </div>
      </Container>
    </section>
  );
}
