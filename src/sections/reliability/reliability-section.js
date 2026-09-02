"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ReliabilityHeader } from "./reliability-header";
import { ReliabilityPoint } from "./reliability-point";
import { points } from "./reliability.data";

/* -- Motion ------------------------------------------------ */

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

/* -- Component --------------------------------------------- */

export function ReliabilitySection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="reliability-heading"
      className="relative overflow-hidden bg-background py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <ReliabilityHeader prefersReduced={prefersReduced} />

        {/* -- Trust points -- */}
        <motion.div
          variants={stagger}
          initial={prefersReduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-5 sm:grid-cols-3 sm:gap-6"
        >
          {points.map((point, i) => (
            <ReliabilityPoint
              key={point.title}
              point={point}
              index={i}
              prefersReduced={prefersReduced}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
