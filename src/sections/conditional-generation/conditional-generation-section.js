"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { Container } from "@/components/common/container";
import { Check } from "lucide-react";
import { ConditionalHeader } from "./conditional-header";
import { CapabilityToggle } from "./capability-toggle";
import { BranchCard } from "./branch-card";
import { ConsequenceList } from "./consequence-list";

/* ── Data ────────────────────────────────────────────────── */

const branches = {
  yes: {
    label: "Motion = Yes",
    subtitle: "Capability selected",
    consequences: [
      "Motion dependency installed",
      "Integration wired in layout",
      "Provider configured",
      "Usage validated",
    ],
  },
  no: {
    label: "Motion = No",
    subtitle: "Capability skipped",
    consequences: [
      "No dependency added",
      "No integration wired",
      "No unused provider",
      "No unused import",
    ],
  },
};

/* ── Main component ──────────────────────────────────────── */

export function ConditionalGenerationSection() {
  const [activeChoice, setActiveChoice] = useState("yes");
  const prefersReduced = useReducedMotion();

  const active = branches[activeChoice];
  const inactive = branches[activeChoice === "yes" ? "no" : "yes"];
  const inactiveKey = activeChoice === "yes" ? "no" : "yes";

  return (
    <section
      aria-labelledby="conditional-heading"
      className="relative overflow-hidden bg-background py-12 sm:py-16 md:py-20 lg:py-24"
    >
      {/* ── Subtle technical grid (§18) ───────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <Container className="relative z-10">
        <ConditionalHeader prefersReduced={prefersReduced} />

        {/* ── Toggle + Content ─────────────────────── */}
        <motion.div
          initial={prefersReduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <CapabilityToggle
            activeChoice={activeChoice}
            onChoiceChange={setActiveChoice}
          />

          {/* ── Content area — §55-57 ─────────────── */}
          <div className="mt-10 sm:mt-14">
            {/* ── Desktop: two branches side by side — §56 ── */}
            <div className="hidden lg:grid lg:grid-cols-2 lg:gap-8">
              <BranchCard
                branch={branches.yes}
                isActive={activeChoice === "yes"}
              />
              <BranchCard
                branch={branches.no}
                isActive={activeChoice === "no"}
              />
            </div>

            {/* ── Mobile / Tablet: single card — §57 ── */}
            <div className="lg:hidden">
              <div className="mx-auto max-w-md">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeChoice}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-lg border border-brand-primary/25 bg-brand-primary/[0.03] p-5 sm:p-6"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex size-8 items-center justify-center rounded bg-brand-primary text-brand-primary-foreground">
                        <Check size={16} strokeWidth={2.5} />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold text-foreground">
                          {active.label}
                        </p>
                        <p className="text-[12px] text-muted">
                          {active.subtitle}
                        </p>
                      </div>
                    </div>
                    <ConsequenceList items={active.consequences} active />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* See alternate state — §57 */}
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setActiveChoice(inactiveKey)}
                  className="group flex items-center gap-2 rounded-lg border border-border/50 bg-surface/50 px-4 py-2 text-[12px] text-muted transition-all duration-200 hover:border-border hover:bg-surface hover:text-foreground"
                >
                  <span className="inline-block size-1.5 rounded-full bg-muted/40 transition-colors duration-200 group-hover:bg-muted" />
                  See {inactive.label} path
                </button>
              </div>
            </div>
          </div>

          {/* ── Accessible fallback ──────────────── */}
          <div className="sr-only">
            <p>
              When Motion is selected: Motion dependency is installed, integration
              is wired in layout, provider is configured, and usage is validated.
            </p>
            <p>
              When Motion is not selected: No dependency is added, no integration
              is wired, no unused provider remains, and no unused import remains.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
