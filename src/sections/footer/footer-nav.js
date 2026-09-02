"use client";

import { motion } from "motion/react";
import { navGroups } from "./footer-data";

/* ── Interactive link ─────────────────────────────────────── */

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group/link relative inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors duration-200 hover:text-foreground"
    >
      <span className="relative">
        {children}
        {/* Underline on hover */}
        <span className="absolute -bottom-px left-0 h-px w-0 bg-foreground/30 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:w-full" />
      </span>
    </a>
  );
}



/* ── Navigation groups ────────────────────────────────────── */

export function FooterNav({ prefersReduced }) {
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      className="flex flex-col items-center gap-6 sm:flex-row sm:gap-12"
    >
      {navGroups.map((group) => (
        <nav
          key={group.label}
          aria-label={group.label}
          className="flex flex-col items-center gap-3 sm:items-start"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted/40">
            {group.label}
          </span>
          <div className="flex items-center gap-5">
            {group.links.map((link) => (
              <FooterLink key={link.href + link.label} href={link.href}>
                {link.label}

              </FooterLink>
            ))}
          </div>
        </nav>
      ))}
    </motion.div>
  );
}
