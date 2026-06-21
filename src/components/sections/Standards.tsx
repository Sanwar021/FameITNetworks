import { useState } from "react";
import { STANDARDS } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

export function Standards() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="bg-brand-offwhite px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">Certifications &amp; Standards</span>
          <h2 className="section-title mx-auto mt-4 mb-4">We Work to Industry Standards</h2>
          <p className="mx-auto max-w-[540px] text-[17px] text-[#666]">
            Our installations align with recognized industry vendors and compliance frameworks.
          </p>
        </ScrollReveal>

        <StaggerGroup className="flex flex-wrap justify-center gap-7">
          {STANDARDS.map((s, i) => {
            const isHovered = hovered === i;
            return (
              <StaggerItem key={s.name}>
                <div
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="flex w-[126px] flex-col items-center gap-3 text-center transition-transform duration-300"
                  style={{ transform: isHovered ? "translateY(-6px)" : "translateY(0)" }}
                >
                  <div
                    className="flex h-[90px] w-[90px] items-center justify-center overflow-hidden rounded-full border-[3px] transition-all duration-300"
                    style={{
                      borderColor: s.color,
                      backgroundColor: isHovered ? s.color : "#fff",
                      boxShadow: isHovered ? `0 10px 24px ${s.color}33` : "0 6px 16px rgba(15, 23, 42, 0.08)",
                      transform: isHovered ? "scale(1.03)" : "scale(1)",
                    }}
                  >
                    <img
                      src={s.logoSrc}
                      alt={`${s.name} logo`}
                      className="h-[52px] w-[52px] object-contain transition-all duration-300"
                      style={{ filter: isHovered ? "brightness(0) invert(1)" : "none" }}
                    />
                  </div>
                  <div className="text-center">
                    <div className="text-[15px] font-extrabold leading-tight text-brand-blue">{s.name}</div>
                    <div className="mt-0.5 text-[13px] leading-snug text-[#7f7f7f]">{s.description}</div>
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
