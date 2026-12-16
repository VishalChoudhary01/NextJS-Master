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
import { WorkflowHeader } from "./workflow-header";
import { WorkflowProgress } from "./workflow-progress";

export function WorkflowSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const rawArtworkY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const artworkY = useSpring(rawArtworkY, {
    stiffness: 68,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="workflow-heading"
      className="relative isolate overflow-hidden bg-background py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <motion.div
        aria-hidden="true"
        className="workflow-art-layer"
        style={{ y: prefersReduced ? 0 : artworkY }}
      />

      <div className="relative z-10">
        <Container>
          <WorkflowHeader prefersReduced={prefersReduced} />
          <WorkflowProgress prefersReduced={prefersReduced} />
        </Container>
      </div>
    </section>
  );
}
