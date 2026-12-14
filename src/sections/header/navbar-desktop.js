"use client";

import Link from "next/link";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/common/button";
import { Logo } from "@/components/shared/logo";
import { SiGithub, SiNpm } from "react-icons/si";
import { mainNav } from "@/data/navigation";

const githubUrl = "https://github.com/VishalChoudhary01/NextJS-Master";
const npmUrl = "https://www.npmjs.com/package/nextjs-master-setup";

export function NavbarDesktop({ activeSection }) {
  return (
    <>
      <Link
        href="/"
        className="mr-7 flex w-max shrink-0 items-center whitespace-nowrap"
        aria-label="NextJS Master home"
      >
        <Logo size="default" />
      </Link>

      <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
        {mainNav.map((item) => {
          const isActive = activeSection === item.href.replace("#", "");
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={
                "relative rounded-[3px] px-3 py-2 text-[12px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary " +
                (isActive ? "font-semibold text-foreground" : "text-muted hover:text-foreground")
              }
            >
              {item.label}
              <span
                className={
                  "absolute bottom-0 left-3 right-3 h-px origin-left bg-brand-primary transition-transform duration-200 " +
                  (isActive ? "scale-x-100" : "scale-x-0")
                }
              />
            </a>
          );
        })}
      </nav>

      <div className="hidden flex-1 lg:block" />

      <div className="hidden items-center gap-3 lg:flex">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="NextJS Master GitHub repository"
          title="GitHub repository"
          className="inline-flex size-9 items-center justify-center rounded-[3px] text-muted transition-colors duration-150 hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <SiGithub size={18} aria-hidden="true" />
        </a>
        <a
          href={npmUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="nextjs-master-setup on npm"
          title="View package on npm"
          className="inline-flex size-9 items-center justify-center rounded-[3px] text-muted transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <SiNpm size={24} color="#CB3837" aria-hidden="true" />
        </a>
        <ThemeToggle />
        <Button
          href="#get-started"
          size="sm"
          variant="solid"
          className="ml-1"
          trailingIcon={<ArrowRight02Icon size={14} duration={0.48} />}
        >
          Get started
        </Button>
      </div>
    </>
  );
}
