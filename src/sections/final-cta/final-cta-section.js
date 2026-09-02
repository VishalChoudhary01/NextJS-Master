"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { Container } from "@/components/common/container";
import { FinalCtaHeader } from "./final-cta-header";
import { CommandBlock } from "./command-block";
import { CtaActions } from "./cta-actions";
import { installCommand } from "./final-cta.data";

/* -- Component --------------------------------------------- */

export function FinalCtaSection({ npmVersion, downloadCount }) {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      id="get-started"
      aria-labelledby="cta-heading"
      className="relative scroll-mt-20 overflow-hidden bg-background py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <Container className="relative z-10 flex flex-col items-center text-center">
        <FinalCtaHeader
          prefersReduced={prefersReduced}
          npmVersion={npmVersion}
          downloadCount={downloadCount}
        />
        <CommandBlock
          copied={copied}
          onCopy={handleCopy}
          prefersReduced={prefersReduced}
        />
        <CtaActions
          copied={copied}
          onCopy={handleCopy}
          prefersReduced={prefersReduced}
        />
      </Container>
    </section>
  );
}
