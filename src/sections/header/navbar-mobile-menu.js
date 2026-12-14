"use client";

import { motion, AnimatePresence } from "motion/react";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { mainNav } from "@/data/navigation";
import { Button } from "@/components/common/button";

/* -- Component --------------------------------------------- */

export function NavbarMobileMenu({
  mobileOpen,
  mobileMenuRef,
  activeSection,
  closeMobileMenu,
  prefersReduced,
}) {
  return (
    <AnimatePresence>
      {mobileOpen && (
        <motion.nav
          id="mobile-navigation"
          ref={mobileMenuRef}
          aria-label="Primary"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 right-0 top-full z-50 border-b border-border/40 bg-background shadow-lg lg:hidden"
        >
          <div className="space-y-1 px-4 pb-6 pt-4">
            {/* ── Primary links ────────────────────── */}
            <ul className="flex flex-col" role="list">
              {mainNav.map((item, i) => {
                const isActive =
                  activeSection === item.href.replace("#", "");
                return (
                  <motion.li
                    key={item.href}
                    initial={prefersReduced ? {} : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: i * 0.04,
                      duration: 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={closeMobileMenu}
                      className={`flex items-center rounded-[4px] px-4 py-3 text-[15px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                        isActive
                          ? "bg-brand-primary/8 font-medium text-foreground"
                          : "font-normal text-muted hover:bg-surface hover:text-foreground"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-primary" />
                      )}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            {/* ── Divider ─────────────────────────── */}
            <div className="my-2 h-px bg-border/40" />

            {/* ── CTA ─────────────────────────────── */}
            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: mainNav.length * 0.04,
                duration: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Button
                href="#get-started"
                onClick={closeMobileMenu}
                size="md"
                variant="solid"
                fullWidth
                trailingIcon={<ArrowRight02Icon size={15} duration={0.48} />}
              >
                Get started
              </Button>
            </motion.div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
