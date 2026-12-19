export const motionEase = [0.22, 1, 0.36, 1];

export const motionTiming = {
  micro: 0.18,
  content: 0.46,
  heading: 0.58,
  scene: 0.72,
  stagger: 0.065,
  groupDelay: 0.04,
};

function revealPreset(from, duration, ease = motionEase) {
  return {
    hidden: from,
    visible: (delay = 0) => ({
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      clipPath: "inset(0 0 0% 0)",
      transition: {
        duration,
        delay,
        ease,
      },
    }),
  };
}

export const eyebrowReveal = revealPreset(
  { opacity: 0, x: -8, y: 3 },
  0.36,
);

export const headingReveal = revealPreset(
  {
    opacity: 0,
    y: 19,
    clipPath: "inset(0 0 100% 0)",
  },
  motionTiming.heading,
);

export const paragraphReveal = revealPreset(
  { opacity: 0, y: 12 },
  motionTiming.content,
);

export const cardReveal = revealPreset(
  { opacity: 0, y: 17, scale: 0.986 },
  0.5,
);

export const listItemReveal = revealPreset(
  { opacity: 0, y: 11 },
  0.42,
);

export const sceneReveal = revealPreset(
  {
    opacity: 0,
    y: 14,
    scale: 0.988,
    clipPath: "inset(0 0 4% 0 round 4px)",
  },
  motionTiming.scene,
);

export const fadeUp = paragraphReveal;

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: motionTiming.content, delay, ease: motionEase },
  }),
};

export const sectionStagger = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: motionTiming.groupDelay,
      staggerChildren: motionTiming.stagger,
    },
  },
};

export const shortListStagger = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.055,
      staggerChildren: 0.055,
    },
  },
};
