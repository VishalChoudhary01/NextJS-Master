"use client";

import { motion } from "motion/react";
import { paragraphReveal } from "@/lib/motion";

export function TrustLines() {
  return (
    <motion.p
      variants={paragraphReveal}
      className="max-w-[34ch] text-[12px] leading-[1.7] text-muted/85"
    >
      Choose a step to jump to that moment in the recording. Playback, pause, volume and scrubbing use the browser&apos;s video controls.
    </motion.p>
  );
}
