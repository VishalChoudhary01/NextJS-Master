"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Logo } from "@/components/shared/logo";
import { mainNav } from "@/data/navigation";

/* -- Component --------------------------------------------- */

export function NavbarDesktop({ npmVersion, activeSection }) {
  return (
    <>
      {/* ── Brand ─────────────────────────────────── */}
      <Link
        href="/"
        className="mr-8 flex w-max shrink-0 flex-row items-center whitespace-nowrap"
      >
        <Logo size="default" showGlow={false} />
      </Link>

      {/* ── Primary nav links ─────────────────────── */}
      <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
        {mainNav.map((item) => {
          const isActive = activeSection === item.href.replace("#", "");
          return (
            <a
              key={item.href}
              href={item.href}
              className={`relative px-3 py-2 text-[13px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:rounded ${
                isActive
                  ? "font-medium text-foreground"
                  : "font-normal text-muted hover:text-foreground"
              }`}
            >
              {item.label}
              {/* Active: subtle Cobalt underline */}
              <span
                className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-brand-primary transition-all duration-200 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            </a>
          );
        })}
      </nav>

      {/* ── Spacer ────────────────────────────────── */}
      <div className="hidden flex-1 md:block" />

      {/* ── Right section: resources + theme + CTA ── */}
      <div className="hidden items-center gap-1 md:flex">
        {/* Version badge */}
        {npmVersion && (
          <span className="px-3 py-2 text-[13px] font-medium tabular-nums text-muted">
            v{npmVersion}
          </span>
        )}

        {/* Theme toggle */}
        <ThemeToggle />

        {/* ── Primary CTA ─────────────────────────── */}
        <a
          href="#get-started"
          className="ml-2 inline-flex h-11 items-center gap-2 rounded-[7px] bg-brand-primary px-5 text-[13px] font-semibold text-brand-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-all duration-200 hover:shadow-[0_2px_8px_rgba(37,99,235,0.18)] active:scale-[0.98] dark:shadow-[0_1px_2px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_2px_8px_rgba(96,165,250,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Create a project
          <ArrowRight
            size={14}
            className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </>
  );
}
