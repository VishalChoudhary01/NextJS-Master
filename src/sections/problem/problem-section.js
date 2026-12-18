"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ProblemHeader } from "./problem-header";
import { StepFlow } from "./step-flow";

export function ProblemSection() {
  const prefersReduced = useReducedMotion();
  return (
    <section
      aria-labelledby="problem-heading"
      className="relative isolate overflow-hidden bg-background py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-[-1.5rem] z-0 hidden h-[min(430px,76%)] w-[min(58%,900px)] bg-[image:linear-gradient(90deg,var(--background)_0%,color-mix(in_srgb,var(--background)_76%,transparent)_24%,color-mix(in_srgb,var(--background)_14%,transparent)_58%,transparent_100%),linear-gradient(0deg,var(--background)_0%,transparent_32%),url('https://images.pexels.com/photos/34803968/pexels-photo-34803968.jpeg?auto=compress&cs=tinysrgb&w=1800')] bg-cover bg-right bg-no-repeat grayscale-[0.78] contrast-[1.12] opacity-100 [mask-image:linear-gradient(90deg,transparent_0%,#000_18%,#000_100%)] dark:grayscale-[0.82] dark:contrast-[1.16] dark:brightness-[0.78] dark:opacity-[0.18] dark:mix-blend-screen md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-18%] top-[-0.5rem] z-0 h-[280px] w-[92%] bg-[image:linear-gradient(90deg,var(--background)_0%,color-mix(in_srgb,var(--background)_68%,transparent)_42%,transparent_92%),linear-gradient(0deg,var(--background)_0%,transparent_30%),url('https://images.pexels.com/photos/34803968/pexels-photo-34803968.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-[position:62%_center] bg-no-repeat grayscale-[0.78] contrast-[1.12] opacity-[0.19] [mask-image:linear-gradient(180deg,#000_0%,#000_45%,transparent_100%)] dark:grayscale-[0.18] dark:contrast-[1.16] dark:brightness-[0.74] dark:opacity-[0.07] md:hidden"
      />

      <div className="relative z-10">
        <Container>
          <ProblemHeader prefersReduced={prefersReduced} />
          <StepFlow prefersReduced={prefersReduced} />
        </Container>
      </div>
    </section>
  );
}
