"use client";
import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { FooterBrand } from "./footer-brand";
import { FooterNav } from "./footer-nav";
import { FooterBottom } from "./footer-bottom";

export function FooterSection() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <footer className="brand-dark-section relative border-t border-[#49453B]">
      <Container>
        <div className="grid gap-10 py-11 sm:py-14 lg:grid-cols-[minmax(220px,1.1fr)_2fr] lg:gap-16">
          <FooterBrand prefersReduced={prefersReducedMotion ?? false} />
          <FooterNav prefersReduced={prefersReducedMotion ?? false} />
        </div>
        <div className="h-px bg-[#49453B]" />
        <div className="py-5">
          <FooterBottom prefersReduced={prefersReducedMotion ?? false} />
        </div>
      </Container>
    </footer>
  );
}
