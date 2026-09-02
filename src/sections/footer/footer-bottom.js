"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";

/* ── Scroll-to-top button ─────────────────────────────────── */

function ScrollToTop({ show }) {
  return (
    <motion.button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      initial={false}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="group inline-flex items-center gap-1.5 rounded border border-border/40 bg-surface-raised/50 px-3 py-1.5 text-[11px] font-medium text-muted/60 transition-all duration-200 hover:border-border/60 hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      aria-label="Back to top"
    >
      <ArrowUp
        size={12}
        className="transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      Top
    </motion.button>
  );
}

/* ── Footer bottom bar ────────────────────────────────────── */

export function FooterBottom({ prefersReduced }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 400);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="flex flex-col items-center justify-between gap-4 sm:flex-row"
    >
      {/* Left: Copyright */}
      <div className="flex items-center gap-3 text-[12px] text-muted/40">
        <span>
          &copy; {new Date().getFullYear()} {siteConfig.name}
        </span>
        <span className="size-0.5 rounded-full bg-muted/20" />
        <span>MIT License</span>
      </div>

      {/* Center: Trust signal */}
      <div className="flex items-center gap-2 text-[11px] text-muted/30">
        <span className="size-1.5 rounded-full bg-brand-verified/50" />
        <span>Built for validated output</span>
      </div>

      {/* Right: Back to top */}
      <ScrollToTop show={showTop} />
    </motion.div>
  );
}
