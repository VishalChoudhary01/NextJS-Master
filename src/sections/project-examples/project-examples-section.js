"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import {
  cardReveal,
  eyebrowReveal,
  headingReveal,
  listItemReveal,
  paragraphReveal,
  sceneReveal,
  sectionStagger,
} from "@/lib/motion";
import { ExamplesHeader } from "./examples-header";
import { FolderPreview } from "./folder-preview";
import { examples, generatorSnapshot } from "./project-examples.data";

const primaryExample = examples[0];
const supportingExamples = examples.slice(1);

const primaryTreePathOrder = [
  "src/app/layout.tsx",
  "src/app/page.tsx",
  "src/app/providers.tsx",
  "src/components/shared/navbar.tsx",
  "src/lib/motion/variants.ts",
  "src/lib/lenis/lenis-provider.tsx",
  "src/sections/hero/index.tsx",
  "src/sections/features/index.tsx",
  "src/sections/cta/index.tsx",
];

const supportingPathOrder = {
  website: [
    "src/app/about/page.jsx",
    "src/app/contact/page.jsx",
    "src/config/site.js",
  ],
  dashboard: [
    "src/app/(dashboard)/layout.tsx",
    "src/app/(dashboard)/overview/page.tsx",
    "src/store/store.ts",
  ],
};

const sectionNames = ["Hero", "Features", "CTA"];
const sharedSelectionNames = [
  "Navbar",
  "Motion",
  "Lenis",
  "Theme",
  "React Icons",
  "React Compiler",
  "tailwind-merge",
];

function SupportingExample({ example, index, prefersReduced }) {
  const selectedPaths = (supportingPathOrder[example.id] ?? []).filter((path) =>
    example.paths.includes(path),
  );
  const selectedPages = example.selections.filter((item) =>
    ["About", "Contact", "Overview", "Users", "Settings"].includes(item),
  );
  const additionalSelections = example.selections.filter(
    (item) => !selectedPages.includes(item) && item !== example.styling,
  );
  const isWebsite = example.id === "website";
  const summary = isWebsite
    ? "Separate App Router routes for About and Contact, with a shared Navbar."
    : "A grouped dashboard layout with dedicated Overview, Users and Settings routes.";

  return (
    <motion.article
      initial={prefersReduced ? false : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.25 }}
      variants={cardReveal}
      custom={prefersReduced ? 0 : index * 0.065}
      className={
        "min-w-0 py-5 sm:py-6 " +
        (index === 0
          ? "md:pr-7 lg:pr-9"
          : "border-t border-border/70 md:border-t-0 md:border-l md:pl-7 lg:pl-9")
      }
    >
      <motion.div variants={sectionStagger}>
      <motion.div variants={eyebrowReveal} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
          {example.label}
        </p>
        <span className="text-[10px] text-muted">{example.type}</span>
      </div>

      <motion.p variants={paragraphReveal} className="mt-2 max-w-[440px] text-[12px] leading-[1.7] text-foreground/85 sm:text-[13px]">
        {summary}
      </motion.p>

      <motion.p variants={paragraphReveal} className="mt-2 text-[10px] leading-relaxed text-muted">
        {example.language} <span aria-hidden="true">·</span> {example.styling}{" "}
        <span aria-hidden="true">·</span> {example.quality}
      </motion.p>

      <motion.div variants={listItemReveal} className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[10px] leading-relaxed">
        <span className="font-medium text-foreground">
          {isWebsite ? "Included pages" : "Included features"}:
        </span>
        <span className="text-muted">{selectedPages.join(" · ")}</span>
      </motion.div>

      <motion.div variants={listItemReveal} className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[10px] leading-relaxed">
        <span className="font-medium text-foreground">Also included:</span>
        <span className="text-muted">{additionalSelections.join(" · ")}</span>
      </motion.div>

      <motion.p variants={paragraphReveal} className="mt-3 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[9px] leading-[1.7] text-muted/75">
        {selectedPaths.map((path, pathIndex) => (
          <span key={path}>
            {path}
            {pathIndex < selectedPaths.length - 1 ? (
              <span aria-hidden="true"> · </span>
            ) : null}
          </span>
        ))}
      </motion.p>
      </motion.div>
      </motion.div>
    </motion.article>
  );
}

export function ProjectExamplesSection() {
  const prefersReduced = useReducedMotion();
  const primaryTreePaths = primaryTreePathOrder.filter((path) =>
    primaryExample.paths.includes(path),
  );
  const selectedSections = primaryExample.selections.filter((item) =>
    sectionNames.includes(item),
  );
  const additionalSelections = primaryExample.selections.filter((item) =>
    sharedSelectionNames.includes(item),
  );

  return (
    <section
      aria-labelledby="examples-heading"
      className="bg-background py-16 sm:py-18 lg:py-22"
    >
      <Container>
        <ExamplesHeader prefersReduced={prefersReduced} />

        <motion.div
          initial={prefersReduced ? false : "hidden"}
          whileInView={prefersReduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.12 }}
          variants={sceneReveal}
          className="overflow-hidden rounded-[4px] border border-border/75 bg-surface-raised"
        >
          <div className="grid min-w-0 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <motion.div variants={sectionStagger} className="min-w-0 p-5 sm:p-7 lg:p-8">
              <motion.div variants={eyebrowReveal} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-primary">
                  Landing page configuration
                </span>
                <span className="text-[10px] text-muted">
                  {primaryExample.type}
                </span>
              </motion.div>

              <motion.h3 variants={headingReveal} className="mt-3 max-w-[430px] text-[clamp(1.35rem,2.1vw,1.9rem)] font-semibold leading-[1.13] tracking-[-0.045em] text-foreground">
                {primaryExample.headline}
              </motion.h3>

              <motion.p variants={paragraphReveal} className="mt-3 max-w-[440px] text-[12px] leading-[1.75] text-muted sm:text-[13px]">
                Hero, Features and CTA are generated as separate sections, then
                imported into the root page.
              </motion.p>

              <motion.p variants={paragraphReveal} className="mt-5 border-y border-border/65 py-3 text-[10px] font-medium leading-relaxed text-foreground/85 sm:text-[11px]">
                {primaryExample.language}
                <span className="px-2 text-muted/65" aria-hidden="true">
                  ·
                </span>
                {primaryExample.styling}
                <span className="px-2 text-muted/65" aria-hidden="true">
                  ·
                </span>
                {primaryExample.quality}
              </motion.p>

              <motion.div variants={listItemReveal} className="mt-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted/75">
                  Included sections
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-foreground/85">
                  {selectedSections.join(" · ")}
                </p>
              </motion.div>

              <motion.div variants={listItemReveal} className="mt-3">
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted/75">
                  Also included
                </p>
                <p className="mt-1.5 max-w-[440px] text-[11px] leading-[1.8] text-muted">
                  {additionalSelections.join(" · ")}
                </p>
              </motion.div>

              <motion.p variants={paragraphReveal} className="mt-5 text-[9px] leading-relaxed text-muted/65">
                Generated file example from NextJS Master Setup v
                {generatorSnapshot.packageVersion}.
              </motion.p>
            </motion.div>

            <motion.div variants={sceneReveal} className="min-w-0 border-t border-border/70 bg-background/35 p-5 sm:p-7 lg:border-l lg:border-t-0 lg:p-8">
              <FolderPreview
                example={primaryExample}
                paths={primaryTreePaths}
                prefersReduced={prefersReduced}
              />
            </motion.div>
          </div>

          <div className="border-t border-border/75 px-5 sm:px-7 lg:px-8">
            <div className="grid gap-0 md:grid-cols-2">
              {supportingExamples.map((example, index) => (
                <SupportingExample
                  key={example.id}
                  example={example}
                  index={index}
                  prefersReduced={prefersReduced}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
