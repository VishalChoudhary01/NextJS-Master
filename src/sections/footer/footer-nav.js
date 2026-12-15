"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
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
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
};

function FooterLink({ href, children }) {
  const external = href.startsWith("http");

  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      variants={navLinkVariants}
      className="group relative inline-flex w-fit items-center gap-1.5 py-0.5 text-[12px] leading-5 text-[#B6B1A4] outline-none transition-colors duration-200 hover:text-[#EBC45D] focus-visible:text-[#EBC45D] focus-visible:ring-2 focus-visible:ring-[#EBC45D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14130F]"
    >
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-[#A17A27]"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        whileFocus={{ scaleX: 1 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      />
      {external ? (
        <motion.span
          className="inline-flex opacity-45"
          whileHover={{ x: 2, y: -2, opacity: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <ArrowUpRight size={11} aria-hidden="true" />
        </motion.span>
      ) : null}
    </motion.a>
  );
}

export function FooterNav({ variants, className = "" }) {
  return (
    <motion.div
      variants={variants}
      className={
        "grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 sm:gap-x-9 lg:gap-x-10 " +
        className
      }
    >
      {navGroups.map((group) => (
        <motion.nav
          key={group.label}
          aria-label={group.label}
          variants={navGroupVariants}
          className="flex flex-col items-start gap-3.5"
        >
          <motion.h3
            variants={navHeadingVariants}
            className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-[#A18E67]"
          >
            {group.label}
          </motion.h3>

          <motion.div
            variants={navLinksVariants}
            className="flex flex-col items-start gap-2"
          >
            {group.links.map((link) => (
              <FooterLink key={link.href + link.label} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </motion.div>
        </motion.nav>
      ))}
    </motion.div>
  );
}
