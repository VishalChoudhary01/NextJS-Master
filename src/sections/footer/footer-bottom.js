"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";

function ScrollToTop({ show, prefersReduced }) {
  return (
    <motion.button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? "auto" : "smooth",
        })
      }
      initial={false}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
      transition={{ duration: prefersReduced ? 0 : 0.18 }}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      aria-label="Back to top"
      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#49453B] px-2.5 py-1.5 text-[10px] text-[#B6B1A4] transition-colors hover:border-[#EBC45D]/60 hover:text-[#EBC45D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC45D]"
    >
      <ArrowUp size={12} aria-hidden="true" />
      Top
    </motion.button>
  );
}

export function FooterBottom({ prefersReduced }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 360);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: prefersReduced ? 0 : 0.3, delay: 0.04 }}
      className="flex flex-col items-start justify-between gap-4 text-[10px] text-[#8F897C] sm:flex-row sm:items-center"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <span className="hidden size-0.5 rounded-full bg-[#625C4E] sm:block" aria-hidden="true" />
        <span>MIT License</span>
      </div>

      <div className="flex items-center gap-3">
        <span>Built for focused project foundations</span>
        <ScrollToTop show={showTop} prefersReduced={prefersReduced} />
      </div>
    </motion.div>
  );
}
