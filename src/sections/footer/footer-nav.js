"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { navGroups } from "./footer-data";

const navGroupVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.04,
      staggerChildren: 0.085,
    },
  },
};

const navHeadingVariants = {
  hidden: { opacity: 0, y: 7 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

const navLinksVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.055,
    },
  },
};

const navLinkVariants = {
  hidden: { opacity: 0, y: 5, x: 0, color: "#AAA597" },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    color: "#AAA597",
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
  hover: {
    x: 3,
    color: "#F2F0E9",
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
  focus: {
    x: 3,
    color: "#F2F0E9",
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
};

const navMarkerVariants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: { scaleY: 0, opacity: 0 },
  hover: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
  focus: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
};

const navArrowVariants = {
  hidden: { x: -4, opacity: 0 },
  visible: { x: -4, opacity: 0 },
  hover: {
    x: 0,
    opacity: 0.9,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
  focus: {
    x: 0,
    opacity: 0.9,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
};

function FooterLink({ href, children, prefersReduced }) {
  const external = href.startsWith("http");
  const ArrowIcon = external ? ArrowUpRight : ArrowRight;

  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      variants={navLinkVariants}
      whileHover={prefersReduced ? undefined : "hover"}
      whileFocus={prefersReduced ? undefined : "focus"}
      className="group relative flex min-h-7 w-full max-w-[205px] items-center justify-between gap-3 py-1 pl-2 text-[12px] leading-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EBC45D]"
    >
      <motion.span
        aria-hidden="true"
        variants={navMarkerVariants}
        className="absolute bottom-2 left-0 top-2 w-px origin-center bg-[#EBC45D]"
      />
      <span className="min-w-0">{children}</span>
      <motion.span
        aria-hidden="true"
        variants={navArrowVariants}
        className="inline-flex shrink-0 text-[#EBC45D]"
      >
        <ArrowIcon size={11} strokeWidth={1.7} />
      </motion.span>
    </motion.a>
  );
}

export function FooterNav({
  variants,
  className = "",
  prefersReduced = false,
}) {
  return (
    <motion.div
      variants={variants}
      className={
        "grid grid-cols-2 gap-x-7 gap-y-9 sm:grid-cols-3 sm:gap-x-8 lg:gap-x-9 " +
        className
      }
    >
      {navGroups.map((group) => (
        <motion.nav
          key={group.label}
          aria-label={group.label}
          variants={navGroupVariants}
          className="flex flex-col items-start gap-4"
        >
          <motion.div
            variants={navHeadingVariants}
            className="flex w-full max-w-[205px] items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="h-px w-4 shrink-0 bg-[#A17A27]"
            />
            <h3 className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C0A66F]">
              {group.label}
            </h3>
          </motion.div>

          <motion.div
            variants={navLinksVariants}
            className="flex w-full flex-col items-start gap-1"
          >
            {group.links.map((link) => (
              <FooterLink
                key={link.href + link.label}
                href={link.href}
                prefersReduced={prefersReduced}
              >
                {link.label}
              </FooterLink>
            ))}
          </motion.div>
        </motion.nav>
      ))}
    </motion.div>
  );
}
