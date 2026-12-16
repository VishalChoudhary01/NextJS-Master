"use client";

import { motion } from "motion/react";
import { Blocks } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/section-eyebrow";

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.075, delayChildren: 0.04 } } };
const fadeUp = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } };

export function ShadcnHeader({ prefersReduced }) {
  return <motion.div variants={stagger} initial={prefersReduced ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="mb-8 grid max-w-none gap-x-12 gap-y-4 sm:mb-10 lg:grid-cols-[minmax(0,1fr)_minmax(270px,0.72fr)] lg:items-end lg:gap-y-5">
    <motion.div variants={fadeUp} className="min-w-0">
      <SectionEyebrow icon={Blocks} label="UI primitives / shadcn" tone="accent" variants={fadeUp} className="mb-3" />
      <h2 id="shadcn-heading" className="mt-3 max-w-[620px] text-section-heading font-semibold leading-[1.08] tracking-[-0.05em] text-foreground">A small set of primitives. Real source files.</h2>
    </motion.div>
    <motion.p variants={fadeUp} className="max-w-[570px] text-[12px] leading-[1.8] text-muted sm:text-[13px] lg:justify-self-end">shadcn/ui is available only with Tailwind CSS v4. The CLI writes only the components you select, plus the shared configuration and dependencies those components actually require.</motion.p>
  </motion.div>;
}
