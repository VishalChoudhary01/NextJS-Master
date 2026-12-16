"use client";

import { motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/common/button";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function NpmIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l8.06 13.936h-3.304l-4.756-8.17v8.17H3.833V5.323h1.298zm12.868 0v3.304h-3.304v3.305h3.304v3.304h-4.957V5.323h4.957z" />
    </svg>
  );
}

export function CtaActions({ copied, onCopy }) {
  return (
    <>
      <motion.div variants={fadeUp} className="mt-6">
        <Button
          type="button"
          size="lg"
          variant="solid"
          onClick={onCopy}
          trailingIcon={copied ? <Check size={15} /> : <ArrowRight size={15} />}
        >
          {copied ? "Copied!" : "Copy install command"}
        </Button>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-4">
        <Button
          href="https://www.npmjs.com/package/nextjs-master-setup"
          target="_blank"
          rel="noopener noreferrer"
          size="md"
          variant="outline"
          leadingIcon={<NpmIcon className="size-4 text-[#CB3837]" />}
          trailingIcon={<ArrowRight size={13} />}
        >
          View on npm
        </Button>
      </motion.div>
    </>
  );
}
