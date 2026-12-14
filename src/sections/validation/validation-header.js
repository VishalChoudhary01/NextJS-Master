"use client";

import { motion } from "motion/react";

export function ValidationHeader({ prefersReduced }) {
  return (
    <motion.header
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.46, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className="mb-10 grid gap-5 sm:mb-12 lg:mb-14 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.65fr)] lg:items-end lg:gap-12"
    >
      <div>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-7 bg-brand-primary" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Validated output · source audited
          </span>
        </div>

        <h2
          id="validation-heading"
          className="max-w-2xl text-[2rem] font-semibold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-[2.65rem] lg:text-[3rem]"
        >
          Check the project
          <span className="text-brand-primary"> before it ships.</span>
        </h2>
      </div>

      <p className="max-w-lg text-[14px] leading-6 text-muted-foreground sm:text-[15px] lg:pb-1">
        Installation is only one part of a useful result. The generator checks
        the files and imports it created, builds the application, then runs
        only the additional checks that match your selected language and
        tooling.
      </p>
    </motion.header>
  );
}
