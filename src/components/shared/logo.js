"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";

const dimensions = {
  small: { image: 20, text: "text-[12px]" },
  default: { image: 25, text: "text-[15px]" },
  large: { image: 31, text: "text-[18px]" },
};

export function Logo({ size = "default", className = "", inverse = false }) {
  const prefersReducedMotion = useReducedMotion();
  const scale = dimensions[size] || dimensions.default;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={"flex w-max shrink-0 items-center gap-0 whitespace-nowrap " + className}
      role="img"
      aria-label="Next.js Master"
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

      <span className="-ml-[2px] inline-flex shrink-0 items-baseline gap-[3px] whitespace-nowrap leading-none tracking-[-0.045em]">
        <span
          className={
            scale.text +
            " font-bold " +
            (inverse ? "text-[#F2F0E9]" : "text-[#191A1D] dark:text-[#F2F0E9]")
          }
        >
          ext.js
        </span>
        <BrandGradientText className={scale.text + " font-extrabold"}>
          Master
        </BrandGradientText>
      </span>
    </motion.div>
  );
}
