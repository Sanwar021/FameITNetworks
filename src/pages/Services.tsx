import { PageHero } from "@/components/PageHero";
import { CoreServices } from "@/components/sections/CoreServices";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Services"
        description="Managed IT, structured cabling, and CCTV — delivered to the same standard, every time."
      />
      <CoreServices />
    </>
  );
}
