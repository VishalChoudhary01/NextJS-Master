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

export const pageMetadata = {
  title: "Build the Next.js project you need",
  description:
    "Choose a project shape and the capabilities it needs. Generate a focused Next.js foundation with selected dependencies, architecture and validation.",
};

export default async function Home() {
  const { downloads, version } = await getNpmStats();

  return (
    <>
      <Navbar npmVersion={version} />
      <HeroSection downloadCount={downloads} npmVersion={version} />
      <NpmActivitySection npmVersion={version} downloadCount={downloads} />
      <ProblemSection />
      <ComparisonSection />
      <WorkflowSection />
      <ProjectExamplesSection />
      <WhatShapesOutputSection />
      <ShadcnSection />
      <ProofSection />
      <ValidationSection />
      <FinalCtaSection npmVersion={version} downloadCount={downloads} />
      <FooterSection />
    </>
  );
}
