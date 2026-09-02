"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { CapabilitiesHeader } from "./capabilities-header";
import { CapabilityGroup } from "./capability-group";
import { categories } from "./capabilities.data";

/* ── Main component ──────────────────────────────────────── */

export function CapabilitiesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="relative overflow-hidden bg-surface py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <CapabilitiesHeader prefersReduced={prefersReduced} />

        {/* ── Category grid — §62-63 ──────────────── */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5 lg:gap-6">
          {categories.map((category, i) => (
            <CapabilityGroup
              key={category.label}
              category={category}
              index={i}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
