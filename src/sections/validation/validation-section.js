"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ValidationHeader } from "./validation-header";
import { ValidationPipeline } from "./validation-pipeline";

export function ValidationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="validation-heading"
      className="relative overflow-hidden bg-surface py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <ValidationHeader prefersReduced={prefersReduced} />
        <ValidationPipeline prefersReduced={prefersReduced} />
      </Container>
    </section>
  );
}
