"use client";

import { motion } from "motion/react";

const segments = [
  { d: "M 50.63,4.87 L 88.95,26.91 L 69.79,39.36 L 50.63,27.86 Z", x: -9, y: -6 },
  { d: "M 89.58,27.97 L 89.58,72.03 L 70.42,59.58 L 70.42,40.42 Z", x: 9, y: -4 },
  { d: "M 88.95,73.09 L 50.63,95.13 L 50.63,72.14 L 69.79,60.64 Z", x: 8, y: 7 },
  { d: "M 49.37,95.13 L 11.05,73.09 L 30.21,60.64 L 49.37,72.14 Z", x: -8, y: 7 },
  { d: "M 10.42,72.03 L 10.42,27.97 L 29.58,40.42 L 29.58,59.58 Z", x: -9, y: -3 },
  { d: "M 11.05,26.91 L 49.37,4.87 L 49.37,27.86 L 30.21,39.36 Z", x: -6, y: -8 },
];

export function HeroFrameworkArt({ prefersReduced }) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="presentation"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
    >
      <g fill="#A17A27" opacity="0.17">
        {segments.map((segment, index) => (
          <path key={index} d={segment.d} />
        ))}
      </g>

      <g>
        {segments.map((segment, index) => (
          <motion.path
            key={index}
            d={segment.d}
            fill="#A17A27"
            initial={
              prefersReduced
                ? false
                : {
                    opacity: 0,
                    x: segment.x,
                    y: segment.y,
                  }
            }
            animate={{ opacity: [0.15, 0.76], x: 0, y: 0 }}
            transition={{
              opacity: { duration: 0.68, delay: 0.12 + index * 0.07 },
              x: { duration: 0.86, delay: 0.08 + index * 0.06, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 0.86, delay: 0.08 + index * 0.06, ease: [0.22, 1, 0.36, 1] },
            }}
          />
        ))}
      </g>

      <motion.path
        d="M50 18.2 78.5 34.6v30.8L50 81.8 21.5 65.4V34.6L50 18.2Z"
        fill="none"
        stroke="#EBC45D"
        strokeWidth="0.5"
        initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.42 }}
        transition={{ duration: 1.05, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke="#A17A27"
        strokeWidth="0.35"
        initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.28 }}
        transition={{ duration: 1.1, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
