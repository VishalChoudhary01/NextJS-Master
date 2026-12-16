"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { BrandGradientText } from "@/components/shared/brand-gradient-text";

const dimensions = {
  small: { image: 20, text: "text-[12px]" },
  default: { image: 25, text: "text-[15px] lg:text-[16px] xl:text-[18px] 2xl:text-[19px]" },
  intro: { image: 25, text: "text-[14px] lg:text-[15px] xl:text-[17px] 2xl:text-[18px]" },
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
      className={"flex w-max shrink-0 items-center gap-2 whitespace-nowrap font-sans " + className}
      role="img"
      aria-label="NextJS Master"
    >
      {inverse ? (
        <Image
          src="/brand/logo/symbol-pale-brass.svg?v=6"
          alt=""
          width={scale.image}
          height={scale.image}
          className="shrink-0"
          priority
        />
      ) : (
        <>
          <Image
            src="/brand/logo/symbol-brass.svg?v=6"
            alt=""
            width={scale.image}
            height={scale.image}
            className="shrink-0 dark:hidden"
            priority
          />
          <Image
            src="/brand/logo/symbol-pale-brass.svg?v=6"
            alt=""
            width={scale.image}
            height={scale.image}
            className="hidden shrink-0 dark:block"
            priority
          />
        </>
      )}

      <span className="inline-flex shrink-0 items-baseline gap-[6px] whitespace-nowrap leading-none">
        <span
          className={
            scale.text +
            " font-medium tracking-[-0.04em] " +
            (inverse ? "text-[#F2F0E9]" : "text-[#191A1D] dark:text-[#F2F0E9]")
          }
        >
          NextJS
        </span>
        <BrandGradientText className={scale.text + " font-semibold tracking-[-0.04em]"}>
          Master
        </BrandGradientText>
      </span>
    </motion.div>
  );
}
