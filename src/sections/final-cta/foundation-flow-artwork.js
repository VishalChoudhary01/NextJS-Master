"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1];

const layerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      opacity: { duration: 0.72, delay: 0.12 + index * 0.2, ease },
      y: {
        type: "spring",
        stiffness: 68,
        damping: 18,
        mass: 0.72,
        delay: 0.1 + index * 0.18,
      },
    },
  }),
};

const signalVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 0.9,
    transition: {
      pathLength: {
        duration: 8.8,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      },
      opacity: { duration: 0.65, ease },
    },
  },
};

const layerOffsets = [470, 235, 0];

function LayerShape() {
  return (
    <g>
      {/* Front thickness — two separate faces make every plate read as a solid layer. */}
      <path
        d="M160 128 450 232 450 258 160 154Z"
        fill="#74521D"
        stroke="#C39A43"
        strokeOpacity="0.58"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M450 232 740 128 740 154 450 258Z"
        fill="#493718"
        stroke="#A17A27"
        strokeOpacity="0.68"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Broad, flat top surface. */}
      <path
        d="M450 24 740 128 450 232 160 128Z"
        fill="url(#stack-top)"
        stroke="#EBC45D"
        strokeOpacity="0.78"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Sparse inset seams give the plane a clear engineered surface. */}
      <path
        d="M268 128 450 193 632 128"
        stroke="#F2D98E"
        strokeOpacity="0.25"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M450 54 450 193"
        stroke="#F2D98E"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <path
        d="M225 128 450 209 675 128"
        stroke="#765300"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
    </g>
  );
}

export function FoundationFlowArtwork({ prefersReduced = false }) {
  return (
    <motion.svg
      viewBox="0 0 900 760"
      fill="none"
      role="presentation"
      aria-hidden="true"
      initial={prefersReduced ? false : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.12 }}
      className="h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id="stack-top" x1="220" y1="32" x2="690" y2="235" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EBC45D" stopOpacity="0.32" />
          <stop offset="0.5" stopColor="#C39A43" stopOpacity="0.2" />
          <stop offset="1" stopColor="#765300" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="stack-signal" x1="250" y1="150" x2="650" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EBC45D" stopOpacity="0.05" />
          <stop offset="0.5" stopColor="#F2D98E" />
          <stop offset="1" stopColor="#EBC45D" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Draw the lowest slab first, then the middle and top slab. */}
      {layerOffsets.map((offset, index) => (
        <motion.g
          key={offset}
          custom={index}
          variants={layerVariants}
        >
          <g transform={"translate(0 " + offset + ")"}>
            <LayerShape />
          </g>
        </motion.g>
      ))}

      {/* A single fine signal glides across the top slab's front seam. */}
      <path
        d="M268 128 450 193 632 128"
        stroke="#EBC45D"
        strokeOpacity={0.24}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <motion.path
        d="M268 128 450 193 632 128"
        pathLength="1"
        stroke="url(#stack-signal)"
        strokeWidth="2.4"
        strokeDasharray={prefersReduced ? "none" : "0.16 0.84"}
        strokeLinecap="round"
        variants={prefersReduced ? undefined : signalVariants}
        strokeOpacity={prefersReduced ? 0.28 : 1}
      />

      {/* Small registration anchors; static so the stack remains calm and legible. */}
      <g fill="#EBC45D" fillOpacity="0.48">
        <rect x="157" y="125" width="6" height="6" />
        <rect x="737" y="125" width="6" height="6" />
        <rect x="447" y="229" width="6" height="6" />
      </g>
    </motion.svg>
  );
}
