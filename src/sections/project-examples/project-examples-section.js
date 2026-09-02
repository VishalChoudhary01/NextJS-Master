"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ExamplesHeader } from "./examples-header";
import { ExampleCard } from "./example-card";
import { examples } from "./project-examples.data";

/* ── Main component ──────────────────────────────────────── */

export function ProjectExamplesSection() {
  const [selected, setSelected] = useState("marketing");
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="examples-heading"
      className="relative overflow-hidden bg-background py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <Container>
        <ExamplesHeader prefersReduced={prefersReduced} />

        {/* ── Example cards ───────────────────────── */}
        <div className="grid grid-rows-[1fr] gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {examples.map((example, i) => (
            <ExampleCard
              key={example.id}
              example={example}
              index={i}
              isActive={selected === example.id}
              onSelect={() => setSelected(example.id)}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
