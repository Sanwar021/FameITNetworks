import { PageHero } from "@/components/PageHero";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { WhoWeSupport } from "@/components/sections/WhoWeSupport";
import { QuickFacts } from "@/components/sections/QuickFacts";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="About Fame IT Networks"
        description="USA-based operations with support infrastructure in Bangladesh — built for standards-based, supportable IT."
      />
      <GlobalPresence />
      <WhoWeSupport />
      <QuickFacts />
    </>
  );
}
