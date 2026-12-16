"use client";

import { motion, AnimatePresence } from "motion/react";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { mainNav } from "@/data/navigation";
import { Button } from "@/components/common/button";

/* The menu stays on the active theme surface; the footer remains a separate dark brand section. */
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
          initial={prefersReduced ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100svh-66px)] overflow-y-auto border-b border-border/80 bg-background/98 shadow-[0_24px_56px_-34px_rgba(20,19,15,0.48)] backdrop-blur-2xl lg:hidden"
        >
          <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-brand-primary/45 to-transparent" />

          <div className="mx-auto grid max-w-[1600px] gap-5 px-4 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(220px,0.78fr)] sm:gap-8 sm:px-7 sm:py-7 lg:px-10 xl:px-14 2xl:px-16">
            <div>
              <div className="mb-2 flex items-center justify-between gap-4 px-3">
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Explore Next.js Master
                </span>
                <span className="font-mono text-[9px] tabular-nums tracking-[0.12em] text-muted/80">
                  {String(mainNav.length).padStart(2, "0")} LINKS
                </span>
              </div>

              <ul className="grid grid-cols-1" role="list">
                {mainNav.map((item, index) => {
                  const isActive = activeSection === item.href.replace("#", "");

                  return (
                    <motion.li
                      key={item.href}
                      initial={prefersReduced ? false : { opacity: 0, y: 7 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: prefersReduced ? 0 : index * 0.045,
                        duration: 0.22,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={closeMobileMenu}
                        aria-current={isActive ? "location" : undefined}
                        className={[
                          "group relative flex min-h-[58px] items-center gap-3.5 border-b border-border/55 px-3 py-3 pl-4 transition-colors duration-200",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-primary",
                          isActive
                            ? "font-semibold text-brand-primary"
                            : "font-medium text-muted hover:text-foreground",
                        ].join(" ")}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="mobile-primary-active-marker"
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 top-0 my-auto h-6 w-[2px] rounded-full bg-gradient-to-b from-brand-gradient-from to-brand-gradient-to shadow-[0_1px_8px_var(--button-solid-shadow)]"
                            transition={
                              prefersReduced
                                ? { layout: { duration: 0 } }
                                : {
                                    layout: {
                                      type: "spring",
                                      stiffness: 430,
                                      damping: 34,
                                      mass: 0.72,
                                    },
                                  }
                            }
                          />
                        ) : null}

                        <span
                          className={[
                            "w-6 shrink-0 font-mono text-[10px] tabular-nums tracking-[0.08em] transition-colors duration-200",
                            isActive
                              ? "text-brand-primary"
                              : "text-muted/75 group-hover:text-brand-primary/80",
                          ].join(" ")}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-[14px] tracking-[-0.018em]">
                          {item.label}
                        </span>

                        <span
                          className={[
                            "ml-auto inline-flex items-center justify-center transition-[color,transform] duration-200 group-hover:translate-x-1",
                            isActive
                              ? "text-brand-primary"
                              : "text-muted/70 group-hover:text-foreground",
                          ].join(" ")}
                        >
                          <ArrowRight02Icon size={16} duration={0.48} />
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            <motion.aside
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: prefersReduced ? 0 : mainNav.length * 0.045,
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-center border-t border-border/70 pt-5 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0"
            >
              <span className="mb-3 inline-flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.17em] text-muted">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-primary" />
                Build with intention
              </span>

              <h2 className="max-w-[300px] text-[19px] font-semibold leading-[1.12] tracking-[-0.045em] text-foreground">
                Start with the structure your project actually needs.
              </h2>

              <p className="mt-2.5 max-w-[320px] text-[12px] leading-[1.75] text-muted">
                Choose the stack and setup first. Generate a foundation that fits the way you want to build.
              </p>

              <div className="mt-5">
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
              </div>

              <span className="mt-3 font-mono text-[8px] uppercase tracking-[0.16em] text-muted/75">
                Choose first · build with intent
              </span>
            </motion.aside>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
