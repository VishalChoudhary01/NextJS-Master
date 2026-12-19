import { motionEase } from "./variants";

export const defaultTransition = {
  duration: 0.46,
  ease: motionEase,
};

export const revealTransitions = {
  micro: { duration: 0.18, ease: motionEase },
  content: { duration: 0.46, ease: motionEase },
  heading: { duration: 0.58, ease: motionEase },
  scene: { duration: 0.72, ease: motionEase },
  stagger: { delayChildren: 0.04, staggerChildren: 0.065 },
};
