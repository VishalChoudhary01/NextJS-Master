"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ReliabilityHeader } from "./reliability-header";
import { points } from "./reliability.data";

export function ReliabilitySection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="reliability-heading"
      className="relative overflow-hidden bg-background py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <ReliabilityHeader prefersReduced={prefersReduced} />

        <div className="mt-9 border-y border-border-strong sm:mt-11">
          {points.map((point, index) => (
            <motion.article
              key={point.label}
              initial={prefersReduced ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: { opacity: 0, y: 7 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.4,
                    delay: prefersReduced ? 0 : index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              className="grid gap-2 border-b border-border/70 py-5 last:border-b-0 sm:gap-4 md:grid-cols-[minmax(10rem,0.42fr)_minmax(0,1fr)] md:items-start md:py-6"
            >
              <p className="pt-0.5 text-[10px] font-semibold uppercase leading-5 tracking-[0.12em] text-muted-foreground">
                {point.label}
              </p>

              <div className="min-w-0">
                <h3 className="text-[14px] font-semibold leading-5 text-foreground sm:text-[15px]">
                  {point.title}
                </h3>
                <p className="mt-1.5 max-w-3xl text-[12px] leading-[1.75] text-muted-foreground sm:text-[13px]">
                  {point.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
