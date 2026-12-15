"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const dimensions = {
  small: { image: 22, text: "text-[14px]" },
  default: { image: 28, text: "text-[16px]" },
  large: { image: 36, text: "text-[19px]" },
};

export function Logo({ size = "default", className = "", inverse = false }) {
  const prefersReducedMotion = useReducedMotion();
  const scale = dimensions[size] || dimensions.default;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={"flex w-max shrink-0 items-center gap-2.5 whitespace-nowrap " + className}
      role="img"
      aria-label="NextJS Master"
    >
      {inverse ? (
        <Image
          src="/brand/logo/symbol-pale-brass.svg"
          alt=""
          width={scale.image}
          height={scale.image}
          className="shrink-0"
          priority
        />
      ) : (
        <>
          <Image
            src="/brand/logo/symbol-brass.svg"
            alt=""
            width={scale.image}
            height={scale.image}
            className="shrink-0 dark:hidden"
            priority
          />
          <Image
            src="/brand/logo/symbol-pale-brass.svg"
            alt=""
            width={scale.image}
            height={scale.image}
            className="hidden shrink-0 dark:block"
            priority
          />
        </>
      )}
      <span
        className={
          scale.text +
          " font-semibold tracking-[-0.035em] " +
          (inverse
            ? "text-[#F2F0E9]"
            : "text-[#765300] dark:text-[#EBC45D]")
        }
      >
        NextJS Master
      </span>
    </motion.div>
  );
}
