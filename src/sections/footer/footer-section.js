"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { FooterBrand } from "./footer-brand";
import { FooterNav } from "./footer-nav";
import { FooterBottom } from "./footer-bottom";

/* ── Footer section ───────────────────────────────────────── */

export function FooterSection() {
  const prefersReducedMotion = useReducedMotion();
  const prefersReduced = prefersReducedMotion ?? false;

  return (
    <footer className="relative border-t border-border/40 bg-surface">
      {/* Subtle dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, var(--border) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            opacity: 0.08,
          }}
        />
      </div>

      <Container className="relative z-10">
        <div className="py-16 sm:py-20 md:py-24">
          {/* Top: Brand + Navigation */}
          <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:justify-between">
            <FooterBrand prefersReduced={prefersReduced} />
            <FooterNav prefersReduced={prefersReduced} />
          </div>

          {/* Divider */}
          <div className="my-8 h-px bg-border/40" />

          {/* Bottom: Copyright, trust, back-to-top */}
          <FooterBottom prefersReduced={prefersReduced} />
        </div>
      </Container>
    </footer>
  );
}
