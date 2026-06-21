import { Camera, CheckSquare, Server, Shield, type LucideIcon } from "lucide-react";
import { FEATURE_CARDS } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

const ICONS: Record<string, LucideIcon> = { Server, Shield, Camera, CheckSquare };

export function FeatureCards() {
  return (
    <section className="bg-white px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">Why Choose Us</span>
          <h2 className="section-title mx-auto mt-4 mb-4">The Standard We Hold Ourselves To</h2>
          <p className="mx-auto max-w-[560px] text-[17px] text-[#666]">
            Every project delivers the same level of care — clean, documented, and built to last.
          </p>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_CARDS.map((feature) => {
            const Icon = ICONS[feature.iconName];
            return (
              <StaggerItem key={feature.title}>
                <div className="card-hover group h-full rounded-xl border border-[#E5E7EB] border-t-[3px] border-t-transparent bg-white p-8 hover:border-t-brand-teal">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-teal/10 transition-colors duration-300 group-hover:bg-brand-teal">
                    <Icon size={26} className="text-brand-teal transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mb-2.5 font-display text-[18px] font-bold text-brand-blue">
                    {feature.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#666]">{feature.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
