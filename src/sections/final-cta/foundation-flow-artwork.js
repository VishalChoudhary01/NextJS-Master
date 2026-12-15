"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1];

const planeVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      opacity: { duration: 0.8, delay: 0.14 + index * 0.18, ease },
      y: {
        type: "spring",
        stiffness: 72,
        damping: 18,
        mass: 0.7,
        delay: 0.12 + index * 0.16,
      },
    },
  }),
};

const railVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (index) => ({
    pathLength: 1,
    opacity: 0.46,
    transition: {
      pathLength: { duration: 0.95, delay: 0.28 + index * 0.075, ease },
      opacity: { duration: 0.45, delay: 0.28 + index * 0.075 },
    },
  }),
};

const signalVariants = {
  hidden: { strokeDashoffset: 1, opacity: 0 },
  visible: {
    strokeDashoffset: 0,
    opacity: 0.95,
    transition: {
      strokeDashoffset: {
        duration: 10.5,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      },
      opacity: { duration: 0.9, ease },
    },
  },
};

const nodePositions = [
  [250, 122],
  [526, 62],
  [786, 206],
  [510, 268],
  [195, 300],
  [471, 240],
  [731, 382],
  [455, 444],
  [135, 478],
  [410, 418],
  [670, 560],
  [395, 622],
];

export function FoundationFlowArtwork({ prefersReduced = false }) {
  const hidden = prefersReduced ? false : "hidden";
  const visible = prefersReduced ? undefined : "visible";

  return (
    <motion.svg
      viewBox="0 0 900 680"
      fill="none"
      role="presentation"
      aria-hidden="true"
      initial={hidden}
      whileInView={visible}
      viewport={{ once: true, amount: 0.12 }}
      className="h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id="foundation-plane" x1="240" y1="100" x2="720" y2="600" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EBC45D" stopOpacity="0.17" />
          <stop offset="0.54" stopColor="#C39A43" stopOpacity="0.075" />
          <stop offset="1" stopColor="#765300" stopOpacity="0.018" />
        </linearGradient>
        <linearGradient id="foundation-edge" x1="200" y1="90" x2="760" y2="590" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EBC45D" stopOpacity="0.75" />
          <stop offset="0.52" stopColor="#C39A43" stopOpacity="0.42" />
          <stop offset="1" stopColor="#A17A27" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id="foundation-signal" x1="150" y1="470" x2="800" y2="205" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A17A27" stopOpacity="0.08" />
          <stop offset="0.48" stopColor="#EBC45D" />
          <stop offset="1" stopColor="#EBC45D" stopOpacity="0.12" />
        </linearGradient>
      </defs>

      {/* Three offset foundation planes; deliberately open and asymmetric. */}
      <motion.g custom={0} variants={planeVariants}>
        <path
          d="M250 122 526 62 786 206 510 268 250 122Z"
          fill="url(#foundation-plane)"
          stroke="url(#foundation-edge)"
          strokeWidth="1.25"
          strokeLinejoin="round"
          strokeOpacity="0.68"
        />
        <path d="M250 122 510 268M526 62 786 206" stroke="#EBC45D" strokeOpacity="0.16" strokeWidth="1" />
      </motion.g>

      <motion.g custom={1} variants={planeVariants}>
        <path
          d="M195 300 471 240 731 382 455 444 195 300Z"
          fill="url(#foundation-plane)"
          stroke="url(#foundation-edge)"
          strokeWidth="1.2"
          strokeLinejoin="round"
          strokeOpacity="0.62"
        />
        <path d="M195 300 455 444M471 240 731 382" stroke="#C39A43" strokeOpacity="0.18" strokeWidth="1" />
      </motion.g>

      <motion.g custom={2} variants={planeVariants}>
        <path
          d="M135 478 410 418 670 560 395 622 135 478Z"
          fill="url(#foundation-plane)"
          stroke="url(#foundation-edge)"
          strokeWidth="1.15"
          strokeLinejoin="round"
          strokeOpacity="0.56"
        />
        <path d="M135 478 395 622M410 418 670 560" stroke="#A17A27" strokeOpacity="0.22" strokeWidth="1" />
      </motion.g>

      {/* Structural risers connect the planes without closing the whole scene. */}
      <g stroke="url(#foundation-edge)" strokeWidth="1.35" strokeLinecap="round">
        <motion.path custom={0} variants={railVariants} d="M250 122 250 210 195 300" />
        <motion.path custom={1} variants={railVariants} d="M526 62 526 156 471 240" />
        <motion.path custom={2} variants={railVariants} d="M786 206 786 294 731 382" />
        <motion.path custom={3} variants={railVariants} d="M510 268 510 356 455 444" />
        <motion.path custom={4} variants={railVariants} d="M195 300 195 390 135 478" />
        <motion.path custom={5} variants={railVariants} d="M471 240 471 330 410 418" />
        <motion.path custom={6} variants={railVariants} d="M731 382 731 470 670 560" />
        <motion.path custom={7} variants={railVariants} d="M455 444 455 530 395 622" />
      </g>

      {/* Cross-members give the assembly depth and a believable load path. */}
      <g stroke="#C39A43" strokeOpacity="0.28" strokeWidth="1">
        <path d="M250 210 526 156M195 390 471 330M135 478 410 418" />
        <path d="M510 356 786 294M455 530 731 470" />
      </g>

      {/* A quiet drafting datum gives the layered composition a visual baseline. */}
      <motion.path
        d="M88 650 392 584 722 650"
        stroke="#A17A27"
        strokeOpacity="0.2"
        strokeWidth="1"
        variants={railVariants}
        custom={8}
      />

      {/* Travelled signal: a short moving dash, not a spinner or orbit. */}
      <path
        d="M128 478C236 452 276 355 378 334S518 330 555 255C594 176 684 153 802 211"
        pathLength="1"
        stroke="#EBC45D"
        strokeOpacity="0.23"
        strokeWidth="1"
        strokeDasharray="0.12 0.88"
        strokeLinecap="round"
      />
      <motion.path
        d="M128 478C236 452 276 355 378 334S518 330 555 255C594 176 684 153 802 211"
        pathLength="1"
        stroke="url(#foundation-signal)"
        strokeWidth="2.25"
        strokeDasharray="0.12 0.88"
        strokeLinecap="round"
        variants={signalVariants}
      />

      {/* Connection points resolve one by one, then breathe very subtly. */}
      <g>
        {nodePositions.map(([cx, cy], index) => (
          <motion.circle
            key={cx + "-" + cy}
            cx={cx}
            cy={cy}
            r={index % 3 === 0 ? 3.2 : 2.3}
            fill="#EBC45D"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.5 }}
            animate={
              prefersReduced
                ? { opacity: 0.55, scale: 1 }
                : { opacity: [0.28, 0.78, 0.28], scale: [0.92, 1.08, 0.92] }
            }
            transition={
              prefersReduced
                ? { duration: 0 }
                : {
                    opacity: { duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 1.4 + index * 0.24 },
                    scale: { duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 1.4 + index * 0.24 },
                  }
            }
          />
        ))}
      </g>

      {/* Small, static registration ticks keep the artwork grounded. */}
      <g stroke="#EBC45D" strokeOpacity="0.24" strokeWidth="1">
        <path d="M212 98h18M221 89v18M766 174h18M775 165v18M112 500h18M121 491v18" />
      </g>
    </motion.svg>
  );
}
