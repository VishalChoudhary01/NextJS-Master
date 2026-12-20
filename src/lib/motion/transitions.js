import { motionEase } from "./variants";

export const defaultTransition = {
  duration: 0.58,
  ease: motionEase,
};

export const revealTransitions = {
  micro: { duration: 0.22, ease: motionEase },
  content: { duration: 0.58, ease: motionEase },
  heading: { duration: 0.72, ease: motionEase },
  scene: { duration: 0.88, ease: motionEase },
  stagger: { delayChildren: 0.32, staggerChildren: 0.17 },
};
