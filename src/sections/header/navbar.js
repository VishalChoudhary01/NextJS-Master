"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { NavbarDesktop } from "./navbar-desktop";
import { NavbarMobileMenu } from "./navbar-mobile-menu";
import { mainNav } from "@/data/navigation";

export function Navbar({ npmVersion = null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const menuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const headings = mainNav
      .map((item) => document.getElementById(item.href.replace("#", "")))
      .filter(Boolean);

    if (!headings.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-92px 0px -58% 0px", threshold: 0 }
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") closeMobileMenu();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, closeMobileMenu]);

  useEffect(() => {
    if (!mobileOpen || !mobileMenuRef.current) return undefined;

    const menu = mobileMenuRef.current;
    const focusable = menu.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function handleTab(event) {
      if (event.key !== "Tab" || !first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    menu.addEventListener("keydown", handleTab);
    first?.focus();
    return () => menu.removeEventListener("keydown", handleTab);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[4px] focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-primary-foreground"
      >
        Skip to content
      </a>

      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={[
          "sticky top-0 z-50 isolate border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300",
          "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-[-1px] after:h-px after:bg-gradient-to-r after:from-transparent after:via-brand-primary/20 after:to-transparent",
          scrolled
            ? "border-border/80 bg-background/95 shadow-[0_12px_34px_-27px_rgba(20,19,15,0.62)]"
            : "border-border/60 bg-background/88 shadow-[0_8px_28px_-26px_rgba(20,19,15,0.34)]",
          "dark:shadow-[0_12px_36px_-30px_rgba(0,0,0,0.9)]",
        ].join(" ")}
      >
        <div className="relative mx-auto flex h-[66px] w-full max-w-[1600px] items-center px-4 sm:px-7 lg:h-[78px] lg:px-10 xl:px-14 2xl:px-16">
          <NavbarDesktop activeSection={activeSection} />

          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-border/80" />
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMobileOpen((previous) => !previous)}
              className="group inline-flex min-h-10 items-center gap-2 rounded-[4px] border border-border/80 bg-surface/65 px-3 text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] transition-[background-color,border-color,box-shadow] duration-200 hover:border-brand-primary/55 hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "close" : "menu"}
                  initial={prefersReducedMotion ? false : { opacity: 0, rotate: -12, scale: 0.9 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: 12, scale: 0.9 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex size-[17px] items-center justify-center"
                >
                  {mobileOpen ? (
                    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                      <path d="M4.1 3.2a1.05 1.05 0 0 1 1.48 0L10 7.62l4.42-4.42a1.05 1.05 0 1 1 1.48 1.48L11.48 9.1l4.42 4.42a1.05 1.05 0 1 1-1.48 1.48L10 10.58l-4.42 4.42a1.05 1.05 0 1 1-1.48-1.48L8.52 9.1 4.1 4.68a1.05 1.05 0 0 1 0-1.48Z" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
                      <rect x="2.25" y="4" width="15.5" height="2.2" rx="1.1" fill="currentColor" />
                      <rect x="2.25" y="8.9" width="11.5" height="2.2" rx="1.1" fill="currentColor" />
                      <rect x="2.25" y="13.8" width="15.5" height="2.2" rx="1.1" fill="currentColor" />
                    </svg>
                  )}
                </motion.span>
              </AnimatePresence>
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em]">
                {mobileOpen ? "Close" : "Menu"}
              </span>
            </button>
          </div>
        </div>

        <NavbarMobileMenu
          mobileOpen={mobileOpen}
          mobileMenuRef={mobileMenuRef}
          activeSection={activeSection}
          closeMobileMenu={closeMobileMenu}
          prefersReduced={prefersReducedMotion}
        />
      </motion.header>
    </>
  );
}
