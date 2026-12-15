"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const dimensions = {
  small: { image: 28, text: "text-[13px]" },
  default: { image: 34, text: "text-[16px]" },
  large: { image: 42, text: "text-[19px]" },
};

const masterGradient =
  "bg-gradient-to-r from-[#765300] to-[#A17A27] dark:from-[#EBC45D] dark:to-[#C39A43] bg-clip-text text-transparent";

const inverseMasterGradient =
  "bg-gradient-to-r from-[#EBC45D] to-[#C39A43] bg-clip-text text-transparent";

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

      <span className="inline-flex shrink-0 items-baseline gap-[3px] whitespace-nowrap leading-none tracking-[-0.045em]">
        <span
          className={
            scale.text +
            " font-bold " +
            (inverse ? "text-[#F2F0E9]" : "text-[#191A1D] dark:text-[#F2F0E9]")
          }
        >
          NextJS
        </span>
        <span
          className={
            scale.text +
            " font-extrabold " +
            (inverse ? inverseMasterGradient : masterGradient)
          }
        >
          Master
        </span>
      </span>
    </motion.div>
  );
}
