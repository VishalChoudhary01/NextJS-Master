"use client";

import { motion } from "motion/react";

const shinePath = {
  left: ["50%", "100%", "100%", "100%", "50%", "0%", "0%", "0%", "50%"],
  top: ["0%", "0%", "50%", "100%", "100%", "100%", "50%", "0%", "0%"],
  opacity: [0, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0],
};

const shineEase = [0.37, 0, 0.63, 1];
const shineDuration = 1.25;
const shineInterval = 1.55;
const shineCycle = 9.3;

export function ShadcnBentoCard({
  children,
  index,
  isInView,
  prefersReduced,
  className = "",
}) {
  const showShine = isInView && !prefersReduced;

  return (
    <div className="relative isolate h-full min-w-0 overflow-hidden rounded-[6px] bg-[#625C4E]/85 p-px shadow-[0_18px_44px_-40px_rgba(20,19,15,0.42)] dark:shadow-[0_24px_52px_-42px_rgba(0,0,0,0.7)]">
      {showShine && (
        <motion.div
          aria-hidden="true"
          initial={{ left: "50%", top: "0%", opacity: 0 }}
          animate={shinePath}
          transition={{
            duration: shineDuration,
            delay: index * shineInterval,
            repeat: Infinity,
            repeatDelay: shineCycle - shineDuration,
            ease: shineEase,
          }}
          className="pointer-events-none absolute left-1/2 top-0 z-0 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(235,196,93,0.98)_0%,rgba(195,154,67,0.55)_27%,rgba(195,154,67,0.14)_54%,transparent_72%)] opacity-90"
        />
      )}

      <div
        className={[
          "relative z-10 flex h-full min-w-0 flex-col overflow-hidden rounded-[5px] bg-surface-raised",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>
    </div>
  );
}
