import { Building2, Globe, Wrench, type LucideIcon } from "lucide-react";
import { QUICK_FACTS } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

const ICONS: Record<string, LucideIcon> = { Building2, Wrench, Globe };

export function QuickFacts() {
  return (
    <section className="bg-white px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <h2 className="section-title mx-auto mb-4">Quick Facts</h2>
          <p className="mx-auto max-w-[500px] text-[17px] text-[#666]">
            A snapshot of how we operate and who we serve.
          </p>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_FACTS.map((fact) => {
            const Icon = ICONS[fact.iconName];
            return (
              <StaggerItem key={fact.title}>
                <div className="h-full rounded-2xl border border-[#E5E7EB] bg-brand-offwhite p-9">
                  <div className="mb-6 flex items-center gap-3.5">
                    <div className="flex h-[50px] w-[50px] items-center justify-center rounded-xl bg-brand-blue">
                      <Icon size={24} className="text-white" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-brand-blue">{fact.title}</h3>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {fact.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-[15px] text-[#444]">
                        <span className="h-2 w-2 flex-shrink-0 rounded-full bg-brand-teal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
