import { useState } from "react";
import { Building2, Heart, Hotel, Network, ShoppingBag, Warehouse, type LucideIcon } from "lucide-react";
import { WHO_WE_SUPPORT } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

const ICONS: Record<string, LucideIcon> = { Building2, ShoppingBag, Heart, Network, Warehouse, Hotel };

export function WhoWeSupport() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="bg-white px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">Industries</span>
          <h2 className="section-title mx-auto mt-4 mb-4">Who We Support</h2>
          <p className="mx-auto max-w-[540px] text-[17px] text-[#666]">
            We've built infrastructure for businesses across a range of industries. Here's who we
            work with.
          </p>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHO_WE_SUPPORT.map((item, i) => {
            const Icon = ICONS[item.iconName];
            const isHovered = hovered === i;
            return (
              <StaggerItem key={item.title}>
                <div
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className={`h-full rounded-xl border border-[#E5E7EB] p-7 transition-all duration-300 ${
                    isHovered ? "-translate-y-1 bg-brand-blue shadow-[0_12px_32px_rgba(0,51,102,0.15)]" : "bg-brand-offwhite"
                  }`}
                >
                  <div
                    className={`mb-[18px] flex h-[52px] w-[52px] items-center justify-center rounded-xl transition-all duration-300 ${
                      isHovered ? "bg-white/15" : "bg-brand-blue"
                    }`}
                  >
                    <Icon size={24} color={isHovered ? "#FF9900" : "#fff"} />
                  </div>
                  <h3 className={`mb-2.5 font-display text-[17px] font-bold transition-colors duration-300 ${isHovered ? "text-white" : "text-brand-blue"}`}>
                    {item.title}
                  </h3>
                  <p className={`text-sm leading-relaxed transition-colors duration-300 ${isHovered ? "text-white/80" : "text-[#666]"}`}>
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
