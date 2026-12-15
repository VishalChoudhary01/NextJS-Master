"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const dimensions = {
  small: { image: 32, top: "text-[12px]", bottom: "text-[13px]" },
  default: { image: 40, top: "text-[16px]", bottom: "text-[18px]" },
  large: { image: 50, top: "text-[20px]", bottom: "text-[22px]" },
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

      <span className="flex flex-col leading-[0.88] tracking-[-0.055em]">
        <span className={scale.top + " font-bold " + (inverse ? "text-[#F2F0E9]" : "text-[#191A1D] dark:text-[#F2F0E9]")}>
          NextJS
        </span>
        <span className={scale.bottom + " mt-[2px] font-extrabold " + (inverse ? "text-[#EBC45D]" : "text-[#765300] dark:text-[#EBC45D]")}>
          Master
        </span>
      </span>
    </motion.div>
  );
}
