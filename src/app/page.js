import { getNpmStats } from "@/lib/npm/downloads";
import {
  Navbar,
  HeroSection,
  ProblemSection,
  ComparisonSection,
  ProofSection,
  ConditionalGenerationSection,
  ProjectExamplesSection,
  CapabilitiesSection,
  ShadcnSection,
  ValidationSection,
  ReliabilitySection,
  WorkflowSection,
  FinalCtaSection,
  FooterSection,
} from "@/sections";
import { NpmActivitySection } from "@/sections/npm-activity/npm-activity-section";

export const pageMetadata = {
  title: "Build the Next.js project you need",
  description:
    "Choose your project type, language, styling and capabilities. Generate a focused Next.js foundation with only the architecture your choices require.",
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
      <ConditionalGenerationSection />
      <CapabilitiesSection />
      <ProjectExamplesSection />
      <ShadcnSection />
      <ProofSection />
      <ValidationSection />
      <ReliabilitySection />
      <FinalCtaSection npmVersion={version} downloadCount={downloads} />
      <FooterSection />
    </>
  );
}
