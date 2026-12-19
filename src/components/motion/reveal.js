"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  cardReveal,
  eyebrowReveal,
  headingReveal,
  listItemReveal,
  paragraphReveal,
  sceneReveal,
  sectionStagger,
  motionTiming,
} from "@/lib/motion";

const revealPresets = {
  eyebrow: eyebrowReveal,
  heading: headingReveal,
  paragraph: paragraphReveal,
  card: cardReveal,
  item: listItemReveal,
  scene: sceneReveal,
};

export function RevealGroup({
  children,
  as = "div",
  className = "",
  amount = 0.2,
  once = true,
  stagger = motionTiming.stagger,
  delayChildren = motionTiming.groupDelay,
  reducedMotion,
}) {
  const systemReducedMotion = useReducedMotion();
  const shouldReduceMotion = reducedMotion ?? Boolean(systemReducedMotion);
  const MotionElement = motion[as] ?? motion.div;
  const groupVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: shouldReduceMotion ? 0 : delayChildren,
        staggerChildren: shouldReduceMotion ? 0 : stagger,
      },
    },
  };

  return (
    <MotionElement
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once, amount }}
      variants={groupVariants}
      className={className}
    >
      {children}
    </MotionElement>
  );
}

export function RevealItem({
  children,
  as = "div",
  className = "",
  kind = "item",
  delay = 0,
}) {
  const MotionElement = motion[as] ?? motion.div;
  const variants = revealPresets[kind] ?? listItemReveal;

  return (
    <MotionElement
      custom={delay}
      variants={variants}
      className={className}
    >
      {children}
    </MotionElement>
  );
}

export function Reveal({
  children,
  as = "div",
  className = "",
  delay = 0,
  amount = 0.2,
  once = true,
  kind = "paragraph",
  reducedMotion,
}) {
  const systemReducedMotion = useReducedMotion();
  const shouldReduceMotion = reducedMotion ?? Boolean(systemReducedMotion);
  const MotionElement = motion[as] ?? motion.div;
  const variants = revealPresets[kind] ?? paragraphReveal;

  return (
    <MotionElement
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once, amount }}
      custom={delay}
      variants={variants}
      className={className}
    >
      {children}
    </MotionElement>
  );
}
