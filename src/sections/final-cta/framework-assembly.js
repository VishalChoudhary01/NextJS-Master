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

const anchorPoints = [
  [320, 52],
  [492, 151],
  [492, 350],
  [320, 449],
  [148, 350],
  [148, 151],
];

const springEase = [0.22, 1, 0.36, 1];

const frameworkVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: springEase,
      when: "beforeChildren",
      delayChildren: 0.12,
      staggerChildren: 0.2,
    },
  },
};

const faceGroupVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.09,
    },
  },
};

const faceVariants = {
  hidden: (index) => ({
    opacity: 0,
    pathLength: 0,
    x: index % 3 === 0 ? -10 : index % 3 === 1 ? 10 : 0,
    y: index < 3 ? -7 : 7,
    scale: 0.985,
  }),
  visible: {
    opacity: 0.72,
    pathLength: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      opacity: { duration: 0.48, ease: springEase },
      pathLength: { duration: 0.86, ease: springEase },
      x: { type: "spring", stiffness: 92, damping: 17, mass: 0.6 },
      y: { type: "spring", stiffness: 92, damping: 17, mass: 0.6 },
      scale: { type: "spring", stiffness: 120, damping: 18 },
    },
  },
};

const contourVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 0.4,
    transition: { duration: 1, ease: springEase },
  },
};

const orbitVariants = {
  hidden: { opacity: 0, pathLength: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    pathLength: 1,
    scale: 1,
    transition: {
      pathLength: { duration: 0.92, ease: springEase },
      opacity: { duration: 0.45, ease: springEase },
      scale: { type: "spring", stiffness: 90, damping: 18 },
    },
  },
};

const nodeGroupVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { delayChildren: 0.08, staggerChildren: 0.075 },
  },
};

const nodeVariants = {
  hidden: { opacity: 0, scale: 0.2 },
  visible: {
    opacity: 0.72,
    scale: 1,
    transition: { type: "spring", stiffness: 240, damping: 16 },
  },
};

export function FrameworkAssembly({ prefersReduced = false }) {
  return (
    <motion.svg
      viewBox="0 0 640 600"
      fill="none"
      role="presentation"
      aria-hidden="true"
      initial={prefersReduced ? false : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.12 }}
      variants={frameworkVariants}
      className="h-full w-full overflow-visible"
    >
      <motion.g variants={faceGroupVariants}>
        {frameworkPieces.map((path, index) => (
          <motion.path
            key={path}
            custom={index}
            d={path}
            fill="#A17A27"
            fillOpacity="0.13"
            stroke="#EBC45D"
            strokeOpacity="0.62"
            strokeWidth="1.15"
            strokeLinejoin="round"
            variants={faceVariants}
          />
        ))}
      </motion.g>

      <motion.path
        d="M320 52 492 151V350L320 449 148 350V151L320 52Z"
        stroke="#EBC45D"
        strokeOpacity="0.48"
        strokeWidth="1.25"
        variants={contourVariants}
      />
      <motion.path
        d="M320 104 447 177V324L320 397 193 324V177L320 104Z"
        stroke="#C39A43"
        strokeOpacity="0.34"
        strokeWidth="1"
        variants={contourVariants}
      />

      <motion.g
        variants={nodeGroupVariants}
        initial={false}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        {anchorPoints.map(([cx, cy]) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3.5"
            fill="#EBC45D"
            fillOpacity="0.75"
            variants={nodeVariants}
          />
        ))}
      </motion.g>

      <motion.g variants={nodeGroupVariants}>
        <motion.circle
          cx="320"
          cy="250"
          r="68"
          stroke="#EBC45D"
          strokeOpacity="0.38"
          strokeWidth="1"
          variants={orbitVariants}
        />
        <motion.circle
          cx="320"
          cy="250"
          r="94"
          stroke="#A17A27"
          strokeOpacity="0.28"
          strokeWidth="0.9"
          variants={orbitVariants}
        />
      </motion.g>

      <motion.circle
        cx="320"
        cy="250"
        r="7"
        fill="#EBC45D"
        fillOpacity="0.8"
        variants={nodeVariants}
      />
    </motion.svg>
  );
}
