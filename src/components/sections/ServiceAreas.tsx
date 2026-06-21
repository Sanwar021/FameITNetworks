import { MapPin } from "lucide-react";
import { SERVICE_AREAS } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

export function ServiceAreas() {
  return (
    <section className="bg-brand-offwhite px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">Where We Operate</span>
          <h2 className="section-title mx-auto mt-4 mb-4">Service Areas</h2>
          <p className="mx-auto max-w-[540px] text-[17px] text-[#666]">
            On-site service in the USA with global coordination through our Bangladesh operations.
          </p>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {SERVICE_AREAS.map((area) => (
            <StaggerItem key={area.country}>
              <div className="card-hover h-full rounded-2xl border border-[#E5E7EB] bg-white p-10 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
                <div
                  className="mb-7 flex items-center gap-3 border-b-2 pb-5"
                  style={{ borderColor: area.color }}
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-[10px]"
                    style={{ backgroundColor: area.color }}
                  >
                    <MapPin size={22} className="text-white" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-brand-blue">{area.country}</h3>
                </div>
                <div className="flex flex-col gap-3">
                  {area.locations.map((loc) => (
                    <div
                      key={loc}
                      className="flex items-center gap-2.5 rounded-lg bg-brand-offwhite px-3.5 py-2.5"
                    >
                      <MapPin size={15} style={{ color: area.color }} />
                      <span className="text-[15px] font-medium text-[#333]">{loc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
