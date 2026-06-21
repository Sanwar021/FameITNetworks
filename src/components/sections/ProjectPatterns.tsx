import { ArrowRight } from "lucide-react";
import { PROJECT_PATTERNS } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

export function ProjectPatterns() {
  return (
    <section className="bg-brand-offwhite px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">Before &amp; After</span>
          <h2 className="section-title mx-auto mt-4 mb-4">Project Patterns</h2>
          <p className="mx-auto max-w-[540px] text-[17px] text-[#666]">
            Common scenarios we encounter — and how we resolve them.
          </p>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {PROJECT_PATTERNS.map((pattern) => (
            <StaggerItem key={pattern.title}>
              <div className="h-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
                <div className="px-6 py-5" style={{ backgroundColor: pattern.color }}>
                  <h3 className="font-display text-[17px] font-bold leading-snug text-white">
                    {pattern.title}
                  </h3>
                </div>

                <div className="p-6">
                  {/* Before */}
                  <div className="mb-3 rounded-lg border-l-[3px] border-[#e74c3c] bg-[#FFF3F3] px-4 py-3.5">
                    <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-[#e74c3c]">
                      Before
                    </div>
                    <p className="m-0 text-[13px] leading-relaxed text-[#555]">{pattern.before}</p>
                  </div>

                  <div className="mb-3 flex justify-center">
                    <ArrowRight size={20} style={{ color: pattern.color }} />
                  </div>

                  {/* After */}
                  <div className="mb-4 rounded-lg border-l-[3px] border-[#27ae60] bg-[#F0FFF4] px-4 py-3.5">
                    <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-[#27ae60]">
                      After
                    </div>
                    <p className="m-0 text-[13px] leading-relaxed text-[#555]">{pattern.after}</p>
                  </div>

                  {/* Outcome */}
                  <div
                    className="flex items-start gap-2 rounded-lg px-4 py-3"
                    style={{ backgroundColor: `${pattern.color}10` }}
                  >
                    <span className="text-sm font-bold" style={{ color: pattern.color }}>
                      ★
                    </span>
                    <p className="m-0 text-[13px] font-semibold leading-snug text-[#333]">
                      {pattern.outcome}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
