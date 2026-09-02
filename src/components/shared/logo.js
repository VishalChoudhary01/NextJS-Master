"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { siteConfig } from "@/config/site";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.2,
    },
  },
};

const letterVariant = {
  hidden: {
    opacity: 0,
    y: 12,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const iconVariant = {
  hidden: {
    opacity: 0,
    scale: 0.6,
    rotate: -10,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const glowVariant = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      delay: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const brandName = "NextJS Master";

export function Logo({
  size = "default",
  showGlow = true,
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use null on server and first client render to avoid hydration mismatch.
  // After mount, use the actual reduced-motion preference.
  const effectiveReducedMotion = mounted ? prefersReducedMotion : null;

  const sizes = {
    small: {
      img: 18,
      wrapper: "h-6 w-6",
      text: "text-[13px]",
    },
    default: {
      img: 24,
      wrapper: "h-8 w-8",
      text: "text-[15px]",
    },
    large: {
      img: 32,
      wrapper: "h-10 w-10",
      text: "text-[18px]",
    },
  };

  const s = sizes[size] || sizes.default;

  return (
    <motion.div
      className={[
        "flex",
        "w-max",
        "shrink-0",
        "flex-row",
        "flex-nowrap",
        "items-center",
        "gap-2.5",
        "whitespace-nowrap",
        className,
      ].join(" ")}
      initial={effectiveReducedMotion ? false : "hidden"}
      animate="visible"
      variants={container}
    >
      {/* Icon */}
      <motion.div
        className={`relative ${s.wrapper} shrink-0`}
        initial={effectiveReducedMotion ? false : "hidden"}
        animate="visible"
        variants={effectiveReducedMotion ? undefined : iconVariant}
      >
        {showGlow && (
          <motion.div
            className="absolute inset-0 rounded-[10px] bg-brand-primary/25 blur-[10px]"
            initial={effectiveReducedMotion ? false : "hidden"}
            animate="visible"
            variants={effectiveReducedMotion ? undefined : glowVariant}
          />
        )}

        <Image
          src="/images/logo/nextjs_master_setup.png"
          alt={`${brandName} logo`}
          width={s.img}
          height={s.img}
          className="relative z-10 h-full w-full object-contain"
          priority
        />
      </motion.div>

      {/* Brand */}
      <motion.span
        className={`${s.text} block w-max shrink-0 whitespace-nowrap font-bold tracking-tight text-foreground select-none`}
        aria-label={brandName}
        initial={effectiveReducedMotion ? false : "hidden"}
        animate="visible"
        variants={effectiveReducedMotion ? undefined : container}
      >
        {brandName.split("").map((char, i) => (
          <motion.span
            key={`${char}-${i}`}
            className="inline-block whitespace-pre"
            variants={effectiveReducedMotion ? undefined : letterVariant}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.span>
    </motion.div>
  );
}