"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const lineGroupVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.12,
      staggerChildren: 0.055,
    },
  },
};

const lineVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 0.62,
    transition: {
      pathLength: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
      opacity: { duration: 0.24, ease: "easeOut" },
    },
  },
};

const planeVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

const restTransition = {
  y: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
};

const edgeTravelTransition = (delay) => ({
  strokeDashoffset: {
    duration: 2.4,
    ease: "linear",
    repeat: Infinity,
    repeatType: "loop",
    repeatDelay: 4.8,
    delay,
  },
  opacity: {
    duration: 2.4,
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "loop",
    repeatDelay: 4.8,
    delay,
  },
});

function EdgeHighlight({ path, active, delay = 0 }) {
  return (
    <motion.path
      d={path}
      pathLength={1}
      stroke="#EBC45D"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeDasharray="0.12 0.88"
      initial={false}
      animate={
        active
          ? { strokeDashoffset: [1, 0], opacity: [0, 0.62, 0] }
          : { opacity: 0 }
      }
      transition={
        active
          ? edgeTravelTransition(delay)
          : { opacity: { duration: 0.22 } }
      }
    />
  );
}

function CornerPulse({ cx, cy, r, opacity, active, delay = 0 }) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fillOpacity={opacity}
      initial={false}
      animate={
        active
          ? { opacity: [opacity, 1, opacity], scale: [1, 1.16, 1] }
          : { opacity, scale: 1 }
      }
      transition={
        active
          ? {
              opacity: {
                duration: 3.8,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop",
                delay,
              },
              scale: {
                duration: 3.8,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop",
                delay,
              },
            }
          : { duration: 0.22 }
      }
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
    />
  );
}

const bottomFloat = {
  y: [0, 0, -1.5, -1.5, 0, 0],
};

const bottomFloatTransition = {
  y: {
    duration: 5.6,
    times: [0, 0.12, 0.46, 0.6, 0.9, 1],
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "loop",
    delay: 0.08,
  },
};

const middleFloat = {
  y: [0, 0, -2.5, -2.5, 0, 0],
};

const middleFloatTransition = {
  y: {
    duration: 5,
    times: [0, 0.12, 0.46, 0.6, 0.9, 1],
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "loop",
    delay: 0.22,
  },
};

const topFloat = {
  y: [0, 0, -4, -4, 0, 0],
};

const topFloatTransition = {
  y: {
    duration: 4.4,
    times: [0, 0.12, 0.46, 0.6, 0.9, 1],
    ease: "easeInOut",
    repeat: Infinity,
    repeatType: "loop",
    delay: 0.36,
  },
};

function FloatingSlab({
  children,
  active,
  motionValues,
  motionTransition,
}) {
  return (
    <motion.g
      animate={active ? motionValues : { y: 0 }}
      transition={active ? motionTransition : restTransition}
    >
      {children}
    </motion.g>
  );
}

function SlabOutlines({ hasEntered, children }) {
  return (
    <motion.g
      variants={lineGroupVariants}
      initial="hidden"
      animate={hasEntered ? "visible" : "hidden"}
    >
      {children}
    </motion.g>
  );
}

export function FooterArchitectureArt({ variants, className = "" }) {
  const artRef = useRef(null);
  const isInView = useInView(artRef, { once: false, amount: 0.12 });
  const reducedMotion = useReducedMotion();
  const prefersReduced = reducedMotion ?? false;
  const [hasEntered, setHasEntered] = useState(false);
  const shouldFloat = isInView && !prefersReduced;

  useEffect(() => {
    if (isInView) setHasEntered(true);
  }, [isInView]);

  return (
    <motion.div
      ref={artRef}
      variants={variants || planeVariants}
      className={"w-full max-w-[390px] justify-self-end " + className}
      aria-hidden="true"
    >
      <div className="mb-1 flex items-center justify-between gap-3 px-1">
        <span className="font-mono text-[8px] font-medium uppercase tracking-[0.2em] text-[#9B8B68]">
          Structure study
        </span>
        <span className="font-mono text-[8px] tabular-nums tracking-[0.14em] text-[#716B5E]">
          01 / 03
        </span>
      </div>

      <motion.svg
        viewBox="0 0 620 300"
        className="block h-auto w-full overflow-visible"
        fill="none"
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
      >
        <defs>
          <linearGradient id="footer-plane-top" x1="88" y1="72" x2="528" y2="254" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EBC45D" stopOpacity=".18" />
            <stop offset=".52" stopColor="#A17A27" stopOpacity=".09" />
            <stop offset="1" stopColor="#765300" stopOpacity=".025" />
          </linearGradient>
          <linearGradient id="footer-plane-side" x1="180" y1="154" x2="396" y2="292" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A17A27" stopOpacity=".12" />
            <stop offset="1" stopColor="#A17A27" stopOpacity=".015" />
          </linearGradient>
        </defs>

        <FloatingSlab
          active={shouldFloat}
          motionValues={bottomFloat}
          motionTransition={bottomFloatTransition}
        >
          <g>
            <path
              d="M34 204 246 130 586 205 370 281 34 204Z"
              fill="url(#footer-plane-top)"
            />
            <path
              d="M34 204v22l336 73v-18L34 204Z"
              fill="url(#footer-plane-side)"
            />
            <path
              d="M586 205v21l-216 73v-18l216-76Z"
              fill="#A17A27"
              fillOpacity=".035"
            />
          </g>

          <SlabOutlines hasEntered={hasEntered}>
            <motion.path
              variants={lineVariants}
              d="M34 204 246 130 586 205 370 281 34 204Z"
              stroke="#B99A5B"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <EdgeHighlight
              path="M34 204 246 130 586 205 370 281 34 204Z"
              active={shouldFloat}
              delay={0.15}
            />
            <motion.path
              variants={lineVariants}
              d="M151 183v40m112-71v77m114-66v64m100-87v48M34 226l336 73 216-73"
              stroke="#A17A27"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </SlabOutlines>

          <g fill="#EBC45D">
            <CornerPulse cx="34" cy="204" r="2.6" opacity={0.8} active={shouldFloat} delay={0.1} />
            <CornerPulse cx="246" cy="130" r="2.2" opacity={0.72} active={shouldFloat} delay={0.8} />
            <CornerPulse cx="586" cy="205" r="2.6" opacity={0.72} active={shouldFloat} delay={1.5} />
            <CornerPulse cx="370" cy="281" r="2.4" opacity={0.85} active={shouldFloat} delay={2.2} />
          </g>
        </FloatingSlab>

        <FloatingSlab
          active={shouldFloat}
          motionValues={middleFloat}
          motionTransition={middleFloatTransition}
        >
          <g>
            <path
              d="M91 157 276 91 518 148 333 216 91 157Z"
              fill="url(#footer-plane-top)"
            />
            <path
              d="M91 157v15l242 59v-15L91 157Z"
              fill="#A17A27"
              fillOpacity=".055"
            />
            <path
              d="M518 148v15l-185 68v-15l185-68Z"
              fill="#A17A27"
              fillOpacity=".045"
            />
          </g>

          <SlabOutlines hasEntered={hasEntered}>
            <motion.path
              variants={lineVariants}
              d="M91 157 276 91 518 148 333 216 91 157Z"
              stroke="#D1AD5A"
              strokeWidth="1.05"
              strokeLinejoin="round"
            />
            <EdgeHighlight
              path="M91 157 276 91 518 148 333 216 91 157Z"
              active={shouldFloat}
              delay={0.7}
            />
            <motion.path
              variants={lineVariants}
              d="M91 157v15l242 59m185-83v15l-185 68"
              stroke="#A17A27"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </SlabOutlines>

          <g fill="#EBC45D">
            <CornerPulse cx="276" cy="91" r="2.1" opacity={0.64} active={shouldFloat} delay={1.1} />
          </g>
        </FloatingSlab>

        <FloatingSlab
          active={shouldFloat}
          motionValues={topFloat}
          motionTransition={topFloatTransition}
        >
          <g>
            <path
              d="m253 87 136-48 151 35-138 49-149-36Z"
              fill="#EBC45D"
              fillOpacity=".055"
            />
            <path
              d="M253 87v12l149 36V123L253 87Z"
              fill="#A17A27"
              fillOpacity=".075"
            />
            <path
              d="M540 74v13l-138 48v-13l138-48Z"
              fill="#A17A27"
              fillOpacity=".06"
            />
          </g>

          <SlabOutlines hasEntered={hasEntered}>
            <motion.path
              variants={lineVariants}
              d="m253 87 136-48 151 35-138 49-149-36Z"
              stroke="#EBC45D"
              strokeWidth="1.05"
              strokeLinejoin="round"
            />
            <EdgeHighlight
              path="m253 87 136-48 151 35-138 49-149-36Z"
              active={shouldFloat}
              delay={1.25}
            />
          </SlabOutlines>

          <g fill="#EBC45D">
            <CornerPulse cx="540" cy="74" r="2.4" opacity={0.75} active={shouldFloat} delay={1.7} />
          </g>
        </FloatingSlab>

        <SlabOutlines hasEntered={hasEntered}>
          <motion.path
            variants={lineVariants}
            d="M253 169v-53M389 202v-64M316 104v-45M467 94v-13"
            stroke="#A17A27"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            variants={lineVariants}
            d="M20 118 104 88 168 102M414 25l91-14 83 24M458 275l92-32 48 11"
            stroke="#8B713B"
            strokeWidth=".9"
            strokeLinecap="round"
            strokeDasharray="2 7"
          />
          <motion.path
            variants={lineVariants}
            d="M20 118 20 139m0-21 18 6M588 35v22m0-22-18 6M598 254l-18 7m18-7-4-17"
            stroke="#B99A5B"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </SlabOutlines>
      </motion.svg>
    </motion.div>
  );
}
