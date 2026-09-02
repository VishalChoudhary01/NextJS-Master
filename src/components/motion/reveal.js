"use client";

import { motion } from "motion/react";
import { fadeUp, defaultTransition } from "@/lib/motion";

export function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{ duration: defaultTransition.duration, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
