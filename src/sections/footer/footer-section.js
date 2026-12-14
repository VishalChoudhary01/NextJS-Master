"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { FooterBrand } from "./footer-brand";
import { FooterNav } from "./footer-nav";
import { FooterBottom } from "./footer-bottom";

export function FooterSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer
      aria-label="Site footer"
      className="brand-dark-section relative border-t border-[#49453B]"
    >
      <Container>
        <div className="grid gap-9 py-10 sm:py-12 md:grid-cols-[minmax(220px,0.9fr)_minmax(0,1.5fr)] md:gap-12 lg:gap-16">
          <FooterBrand prefersReduced={prefersReducedMotion ?? false} />
          <FooterNav prefersReduced={prefersReducedMotion ?? false} />
        </div>

        <div className="h-px bg-[#39372D]" aria-hidden="true" />

        <div className="py-5">
          <FooterBottom prefersReduced={prefersReducedMotion ?? false} />
        </div>
      </Container>
    </footer>
  );
}
