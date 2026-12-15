"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Container } from "@/components/common/container";
import { ProblemHeader } from "./problem-header";
import { StepFlow } from "./step-flow";

export function ProblemSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const rawArtworkY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const artworkY = useSpring(rawArtworkY, {
    stiffness: 72,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="problem-heading"
      className="relative isolate overflow-hidden bg-background py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <motion.div
        aria-hidden="true"
        className="problem-art-layer"
        style={{ y: prefersReduced ? 0 : artworkY }}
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
