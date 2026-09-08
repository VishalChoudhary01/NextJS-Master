import { getNpmStats } from "@/lib/npm/downloads";
import { Navbar,HeroSection,ProblemSection,ComparisonSection,ProofSection,ConditionalGenerationSection ,ProjectExamplesSection,CapabilitiesSection,ShadcnSection,ValidationSection,ReliabilitySection,WorkflowSection,FinalCtaSection,FooterSection} from "@/sections";
import { NpmActivitySection } from "@/sections/npm-activity/npm-activity-section";

export const pageMetadata = {
  title: "Build the Next.js project you actually need",
  description:
    "Choose your project type, stack, and capabilities. Generate a validated Next.js foundation with TypeScript, Tailwind CSS, shadcn/ui, and more.",
};

export default async function Home() {
  const { downloads, version } = await getNpmStats();

  return (
    <>
      <Navbar npmVersion={version} />
      <HeroSection downloadCount={downloads} npmVersion={version} />
      <NpmActivitySection/>
      <ProblemSection />
      <ComparisonSection />
      <ProofSection />
      <ConditionalGenerationSection />
      <ProjectExamplesSection />
      <CapabilitiesSection />
      <ShadcnSection />
      <ValidationSection />
      <ReliabilitySection />
      <WorkflowSection />
      <FinalCtaSection npmVersion={version} downloadCount={downloads} />
      <FooterSection />
    </>
  );
}
