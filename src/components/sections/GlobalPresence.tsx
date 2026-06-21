import { Globe, HeadphonesIcon, Shield, type LucideIcon } from "lucide-react";
import { GLOBAL_PRESENCE_FEATURES } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

const ICONS: Record<string, LucideIcon> = { Globe, Shield, HeadphonesIcon };

export function GlobalPresence() {
  return (
    <section className="bg-brand-offwhite px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">Global Operations</span>
          <h2 className="section-title mx-auto mt-4 mb-4">Global Presence, Local Service</h2>
          <p className="mx-auto max-w-[560px] text-[17px] text-[#666]">
            USA-based operations with support infrastructure in Bangladesh — enabling us to deliver
            cost-effective, high-quality service.
          </p>
        </ScrollReveal>

        {/* Two-column locations */}
        <StaggerGroup className="mb-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <StaggerItem>
            <div className="h-full rounded-2xl bg-gradient-to-br from-brand-blue to-brand-blue-light p-10 text-white">
              <div className="mb-4 text-4xl">🇺🇸</div>
              <h3 className="mb-2 font-display text-[22px] font-bold">United States</h3>
              <p className="mb-5 text-[15px] leading-relaxed text-white/85">
                Primary operations hub with on-site technicians serving Texas metro areas for
                enterprise and SMB clients.
              </p>
              <div className="flex flex-col gap-2">
                {["Dallas / Plano, TX", "Houston / Bellaire, TX"].map((loc) => (
                  <div key={loc} className="flex items-center gap-2 text-sm text-white/90">
                    <span className="text-brand-orange">●</span>
                    {loc}
                  </div>
                ))}
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-2xl bg-gradient-to-br from-brand-teal to-brand-teal-dark p-10 text-white">
              <div className="mb-4 text-4xl">🇧🇩</div>
              <h3 className="mb-2 font-display text-[22px] font-bold">Bangladesh</h3>
              <p className="mb-5 text-[15px] leading-relaxed text-white/85">
                Support and coordination hub providing 24-hour coverage capabilities and
                specialized technical resources.
              </p>
              <div className="flex flex-col gap-2">
                {["Banani, Dhaka", "Greater Dhaka Metro"].map((loc) => (
                  <div key={loc} className="flex items-center gap-2 text-sm text-white/90">
                    <span className="text-brand-orange">●</span>
                    {loc}
                  </div>
                ))}
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>

        {/* 3 Feature boxes */}
        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GLOBAL_PRESENCE_FEATURES.map((feature) => {
            const Icon = ICONS[feature.iconName];
            return (
              <StaggerItem key={feature.title}>
                <div className="flex h-full items-start gap-4 rounded-xl border border-[#E5E7EB] bg-white p-7">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[10px] bg-brand-teal/10">
                    <Icon size={22} className="text-brand-teal" />
                  </div>
                  <div>
                    <h4 className="mb-2 font-display text-base font-bold text-brand-blue">
                      {feature.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#666]">{feature.description}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
