"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { ShadcnHeader } from "./shadcn-header";
import { ShadcnProcess } from "./shadcn-process";
import { ShadcnOutput } from "./shadcn-output";

export function ShadcnSection() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState("button");
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState("you@example.com");

  return (
    <section
      aria-labelledby="shadcn-heading"
      className="bg-background py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <ShadcnHeader prefersReduced={prefersReduced} />

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          <ShadcnProcess />
          <ShadcnOutput
            activeId={activeId}
            onActiveChange={setActiveId}
            saved={saved}
            onToggleSaved={() => setSaved((value) => !value)}
            email={email}
            onEmailChange={setEmail}
            prefersReduced={prefersReduced}
          />
        </div>
      </Container>
    </section>
  );
}
