import { Suspense } from "react";
import { getNpmStats } from "@/lib/npm/downloads";
import {
  Navbar,
  HeroSection,
  ProblemSection,
  ComparisonSection,
  WorkflowSection,
  ProjectExamplesSection,
  WhatShapesOutputSection,
  ShadcnSection,
  ProofSection,
  ValidationSection,
  FinalCtaSection,
  FooterSection,
} from "@/sections";
import { NpmActivitySection } from "@/sections/npm-activity/npm-activity-section";
import { ProductFaqSection } from "@/sections/seo/product-faq-section";

export const metadata = {
  title: "Custom Next.js Project Generator",
  description:
    "Choose a landing page, website or dashboard, then select JavaScript or TypeScript, styling, state management, animation and UI integrations. Generate and validate the matching Next.js foundation.",
  alternates: {
    canonical: "/",
  },
};

async function NpmActivityWithStats({ statsPromise }) {
  const { downloads, version } = await statsPromise;
  return <NpmActivitySection npmVersion={version} downloadCount={downloads} />;
}

async function FinalCtaWithStats({ statsPromise }) {
  const { downloads, version } = await statsPromise;
  return <FinalCtaSection npmVersion={version} downloadCount={downloads} />;
}

export default function Home() {
  // Start the npm request immediately, but let the page and brand intro stream
  // without waiting for this optional social-proof data.
  const statsPromise = getNpmStats();

  return (
    <>
      <Navbar />
      <HeroSection />
      <Suspense fallback={<NpmActivitySection />}>
        <NpmActivityWithStats statsPromise={statsPromise} />
      </Suspense>
      <ProblemSection />
      <ComparisonSection />
      <WorkflowSection />
      <ProjectExamplesSection />
      <WhatShapesOutputSection />
      <ShadcnSection />
      <ProofSection />
      <ValidationSection />
      <ProductFaqSection />
      <Suspense fallback={<FinalCtaSection npmVersion={null} downloadCount={null} />}>
        <FinalCtaWithStats statsPromise={statsPromise} />
      </Suspense>
      <FooterSection />
    </>
  );
}
