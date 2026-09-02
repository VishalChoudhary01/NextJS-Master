"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

const MILESTONES = [100, 250, 500, 1000, 2500, 5000, 10000];

function formatNumber(n) {
  return n.toLocaleString("en-US");
}

export function AnimatedNumber({ value, className = "" }) {
  const [display, setDisplay] = useState(0);
  const [showMilestone, setShowMilestone] = useState(false);
  const prevValue = useRef(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (value == null || prefersReduced) {
      setDisplay(value ?? 0);
      return;
    }

    const start = prevValue.current;
    const end = value;
    const duration = 900;
    const startTime = performance.now();

    // Check if we crossed a milestone
    const crossedMilestone = MILESTONES.some(
      (m) => start < m && end >= m
    );

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * eased);
      setDisplay(current);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        prevValue.current = end;
        if (crossedMilestone) {
          setShowMilestone(true);
          setTimeout(() => setShowMilestone(false), 300);
        }
      }
    }

    requestAnimationFrame(tick);
  }, [value, prefersReduced]);

  return (
    <motion.span
      className={className}
      animate={
        showMilestone
          ? { scale: [1, 1.035, 1] }
          : { scale: 1 }
      }
      transition={
        showMilestone
          ? { duration: 0.275, ease: [0.22, 1, 0.36, 1] }
          : { duration: 0 }
      }
      aria-label={value != null ? `${formatNumber(value)} downloads` : undefined}
    >
      {value != null ? formatNumber(display) : "—"}
    </motion.span>
  );
}
