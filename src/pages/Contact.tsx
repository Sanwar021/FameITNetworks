import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { ServiceAreas } from "@/components/sections/ServiceAreas";

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact"
        description="Tell us about your project and we'll get back to you within one business day."
      />
      <ContactForm />
      <ServiceAreas />
    </>
  );
}
