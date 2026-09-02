"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const prefersReduced = mounted ? prefersReducedMotion : null;

  /* ── Scroll detection ─────────────────────────────────── */
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Active section detection ─────────────────────────── */
  useEffect(() => {
    const headings = mainNav
      .map((item) => {
        const id = item.href.replace("#", "");
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  /* ── Mobile menu helpers ──────────────────────────────── */
  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") closeMobileMenu();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, closeMobileMenu]);

  // Trap focus inside mobile menu
  useEffect(() => {
    if (!mobileOpen || !mobileMenuRef.current) return;
    const menu = mobileMenuRef.current;
    const focusable = menu.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    function handleTab(e) {
      if (e.key !== "Tab") return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    menu.addEventListener("keydown", handleTab);
    first?.focus();
    return () => menu.removeEventListener("keydown", handleTab);
  }, [mobileOpen]);

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-brand-primary-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:ring-offset-background"
      >
        Skip to content
      </a>

      <motion.header
      initial={{opacity:0,y:-50}}
      animate={{opacity:1,y:0}}
      transition={{duration:0.2}}
        className={`sticky top-0 z-50 border-b transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "border-border bg-surface/80 backdrop-blur-md"
            : "border-border/40 bg-background/60 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center px-5 lg:px-8">
          <NavbarDesktop
            npmVersion={npmVersion}
            activeSection={activeSection}
          />

          {/* ── Mobile controls ───────────────────────── */}
          <div className="flex flex-1 items-center justify-end gap-1 md:hidden">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <motion.span
                key={mobileOpen ? "close" : "menu"}
                initial={prefersReduced ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? {} : { opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.span>
            </button>
          </div>
        </div>

        {/* ── Mobile menu ─────────────────────────────── */}
        <NavbarMobileMenu
          mobileOpen={mobileOpen}
          mobileMenuRef={mobileMenuRef}
          activeSection={activeSection}
          closeMobileMenu={closeMobileMenu}
          prefersReduced={prefersReduced}
        />
      </motion.header>
    </>
  );
}
