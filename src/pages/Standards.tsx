import { PageHero } from "@/components/PageHero";
import { Standards as StandardsSection } from "@/components/sections/Standards";

export default function Standards() {
  return (
    <>
      <PageHero
        eyebrow="Certifications"
        title="Standards"
        description="Every installation follows recognized industry vendors and compliance frameworks."
      />
      <StandardsSection />
    </>
  );
}
