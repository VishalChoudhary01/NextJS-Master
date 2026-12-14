"use client";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { navGroups } from "./footer-data";

function FooterLink({ href, children }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group inline-flex w-fit items-center gap-1.5 text-[12px] text-[#B6B1A4] transition-colors duration-150 hover:text-[#EBC45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D]"
    >
      {children}
      {external ? <ArrowUpRight size={11} aria-hidden="true" className="opacity-50" /> : null}
    </a>
  );
}

export function FooterNav({ prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
      className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 sm:gap-x-10 lg:justify-self-end lg:gap-x-14"
    >
      {navGroups.map((group) => (
        <nav key={group.label} aria-label={group.label} className="flex flex-col items-start gap-3">
          <h3 className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-[#8F897C]">{group.label}</h3>
          <div className="flex flex-col items-start gap-2.5">
            {group.links.map((link) => (
              <FooterLink key={link.href + link.label} href={link.href}>{link.label}</FooterLink>
            ))}
          </div>
        </nav>
      ))}
    </motion.div>
  );
}
