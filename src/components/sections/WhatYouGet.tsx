import { Award, LifeBuoy, Lock, type LucideIcon } from "lucide-react";
import { WHAT_YOU_GET } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

const ICONS: Record<string, LucideIcon> = { Award, Lock, LifeBuoy };

export function WhatYouGet() {
  return (
    <section className="bg-white px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">Our Promise</span>
          <h2 className="section-title mx-auto mt-4 mb-4">What You Get with Fame IT</h2>
          <p className="mx-auto max-w-[540px] text-[17px] text-[#666]">
            Three non-negotiables on every project we take on.
          </p>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {WHAT_YOU_GET.map((item) => {
            const Icon = ICONS[item.iconName];
            return (
              <StaggerItem key={item.title}>
                <div
                  className="relative h-full overflow-hidden rounded-2xl border p-10"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}08 0%, ${item.color}12 100%)`,
                    borderColor: `${item.color}20`,
                  }}
                >
                  <div
                    className="absolute -right-5 -top-5 h-[100px] w-[100px] rounded-full"
                    style={{ backgroundColor: `${item.color}08` }}
                  />

                  <div
                    className="mb-6 flex h-[60px] w-[60px] items-center justify-center rounded-[14px]"
                    style={{ backgroundColor: item.color }}
                  >
                    <Icon size={28} className="text-white" />
                  </div>

                  <h3 className="mb-4 font-display text-xl font-bold text-brand-blue">{item.title}</h3>

                  <p className="mb-7 text-[15px] leading-relaxed text-[#555]">{item.description}</p>

                  <div
                    className="flex items-center gap-3 border-t pt-5"
                    style={{ borderColor: `${item.color}20` }}
                  >
                    <span className="font-display text-[28px] font-extrabold" style={{ color: item.color }}>
                      {item.stat}
                    </span>
                    <span className="text-[13px] font-medium text-[#666]">{item.statLabel}</span>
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
