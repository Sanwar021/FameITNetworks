import { PageHero } from "@/components/PageHero";
import { WhatYouGet } from "@/components/sections/WhatYouGet";
import { FAQ } from "@/components/sections/FAQ";

export default function WhyUs() {
  return (
    <>
      <PageHero
        eyebrow="Our Promise"
        title="Why Us"
        description="Three non-negotiables on every project, and answers to the questions we hear most."
      />
      <WhatYouGet />
      <FAQ />
    </>
  );
}
