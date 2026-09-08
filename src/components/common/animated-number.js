"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

const MILESTONES = [
  100,
  250,
  500,
  1000,
  2500,
  5000,
  10000,
];

function formatNumber(value) {
  return value.toLocaleString("en-US");
}

export function AnimatedNumber({
  value,
  className = "",
}) {
  const [display, setDisplay] =
    useState(0);

  const [showMilestone, setShowMilestone] =
    useState(false);

  const previousValue =
    useRef(0);

  const animationFrame =
    useRef(null);

  const milestoneTimeout =
    useRef(null);

  const prefersReduced =
    useReducedMotion();

  useEffect(() => {
    if (value == null) {
      setDisplay(0);
      previousValue.current = 0;
      return;
    }

    if (prefersReduced) {
      setDisplay(value);
      previousValue.current = value;
      return;
    }

    const start =
      previousValue.current;

    const end = value;

    if (start === end) {
      setDisplay(end);
      return;
    }

    const duration = 900;
    const startTime =
      performance.now();

    const crossedMilestone =
      MILESTONES.some(
        (milestone) =>
          start < milestone &&
          end >= milestone
      );

    function tick(now) {
      const elapsed =
        now - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      const eased =
        1 -
        Math.pow(
          1 - progress,
          3
        );

      const current = Math.round(
        start +
        (end - start) *
        eased
      );

      setDisplay(current);

      if (progress < 1) {
        animationFrame.current =
          requestAnimationFrame(
            tick
          );
        return;
      }

      previousValue.current =
        end;

      if (crossedMilestone) {
        setShowMilestone(true);

        milestoneTimeout.current =
          setTimeout(() => {
            setShowMilestone(false);
          }, 300);
      }
    }

    animationFrame.current =
      requestAnimationFrame(tick);

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(
          animationFrame.current
        );
      }

      if (milestoneTimeout.current) {
        clearTimeout(
          milestoneTimeout.current
        );
      }
    };
  }, [
    value,
    prefersReduced,
  ]);

  return (
    <motion.span
      className={className}
      animate={
        showMilestone
          ? {
            scale: [1, 1.025, 1],
          }
          : {
            scale: 1,
          }
      }
      transition={
        showMilestone
          ? {
            duration: 0.275,
            ease: [
              0.22,
              1,
              0.36,
              1,
            ],
          }
          : {
            duration: 0,
          }
      }
      aria-label={
        value != null
          ? `${formatNumber(
            value
          )} downloads`
          : undefined
      }
    >
      {value != null
        ? formatNumber(display)
        : "—"}
    </motion.span>
  );
}