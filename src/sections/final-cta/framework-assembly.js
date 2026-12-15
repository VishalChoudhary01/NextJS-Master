"use client";

import { motion } from "motion/react";

const frameworkPieces = [
  "m320 52 172 99-45 26-127-73V52Z",
  "M492 151v199l-45-26V177l45-26Z",
  "m492 350-172 99v-52l127-73 45 26Z",
  "m320 449-172-99 45-26 127 73v52Z",
  "M148 350V151l45 26v147l-45 26Z",
  "m148 151 172-99v52l-127 73-45-26Z",
];

const springEase = [0.22, 1, 0.36, 1];

export function FrameworkAssembly({ prefersReduced = false }) {
  return (
    <motion.svg
      viewBox="0 0 640 600"
      fill="none"
      role="presentation"
      aria-hidden="true"
      initial={prefersReduced ? false : { opacity: 0 }}
      whileInView={prefersReduced ? undefined : { opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, ease: springEase }}
      className="h-full w-full overflow-visible"
    >
      <g>
        {frameworkPieces.map((path, index) => (
          <motion.path
            key={path}
            d={path}
            fill="#A17A27"
            fillOpacity="0.12"
            stroke="#EBC45D"
            strokeOpacity="0.56"
            strokeWidth="1.15"
            strokeLinejoin="round"
            initial={prefersReduced ? false : { opacity: 0, pathLength: 0, y: index % 2 === 0 ? -7 : 7 }}
            whileInView={prefersReduced ? undefined : { opacity: 0.7, pathLength: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              opacity: { duration: 0.6, delay: 0.08 + index * 0.07, ease: springEase },
              pathLength: { duration: 0.82, delay: 0.08 + index * 0.07, ease: springEase },
              y: { type: "spring", stiffness: 76, damping: 17, delay: 0.08 + index * 0.07 },
            }}
          />
        ))}
      </g>

      <motion.path
        d="M320 52 492 151V350L320 449 148 350V151L320 52Z"
        stroke="#EBC45D"
        strokeOpacity="0.48"
        strokeWidth="1.25"
        initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={prefersReduced ? undefined : { pathLength: 1, opacity: 0.42 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.05, delay: 0.52, ease: springEase }}
      />
      <motion.path
        d="M320 104 447 177V324L320 397 193 324V177L320 104Z"
        stroke="#C39A43"
        strokeOpacity="0.34"
        strokeWidth="1"
        initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={prefersReduced ? undefined : { pathLength: 1, opacity: 0.34 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.92, delay: 0.68, ease: springEase }}
      />

      <motion.circle
        cx="320"
        cy="250"
        r="68"
        stroke="#EBC45D"
        strokeOpacity="0.38"
        strokeWidth="1"
        initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={prefersReduced ? undefined : { pathLength: 1, opacity: 0.36 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.1, delay: 0.92, ease: springEase }}
      />
      <motion.circle
        cx="320"
        cy="250"
        r="94"
        stroke="#A17A27"
        strokeOpacity="0.28"
        strokeWidth="0.9"
        initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={prefersReduced ? undefined : { pathLength: 1, opacity: 0.28 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1.2, delay: 1.08, ease: springEase }}
      />
    </motion.svg>
  );
}
