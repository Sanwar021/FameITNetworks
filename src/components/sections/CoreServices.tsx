import { Link } from "react-router-dom";
import { Cable, Camera, Check, Monitor, type LucideIcon } from "lucide-react";
import { CORE_SERVICES } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

const ICONS: Record<string, LucideIcon> = { Monitor, Cable, Camera };

export function CoreServices() {
  return (
    <section className="bg-brand-offwhite px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">What We Do</span>
          <h2 className="section-title mx-auto mt-4 mb-4">Core Services</h2>
          <p className="mx-auto max-w-[540px] text-[17px] text-[#666]">
            Three core disciplines, delivered with the same standard every time.
          </p>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {CORE_SERVICES.map((service) => {
            const Icon = ICONS[service.iconName];
            const isFeatured = service.featured;
            return (
              <StaggerItem key={service.title}>
                <div
                  className={`card-hover relative h-full overflow-hidden rounded-2xl p-9 ${
                    isFeatured ? "text-white shadow-[0_8px_32px_rgba(0,153,204,0.3)]" : "border border-[#E5E7EB] bg-white"
                  }`}
                  style={isFeatured ? { backgroundColor: service.color } : undefined}
                >
                  {isFeatured && (
                    <div className="absolute right-4 top-4 rounded-full bg-brand-orange px-2.5 py-1 text-[11px] font-bold tracking-wide text-white">
                      Most Popular
                    </div>
                  )}

                  <div
                    className="mb-5 flex h-[60px] w-[60px] items-center justify-center rounded-[14px]"
                    style={{ backgroundColor: isFeatured ? "rgba(255,255,255,0.15)" : `${service.color}15` }}
                  >
                    <Icon size={28} color={isFeatured ? "#fff" : service.color} />
                  </div>

                  <h3 className={`mb-3 font-display text-xl font-bold ${isFeatured ? "text-white" : "text-brand-blue"}`}>
                    {service.title}
                  </h3>

                  <p className={`mb-6 text-[15px] leading-relaxed ${isFeatured ? "text-white/85" : "text-[#666]"}`}>
                    {service.description}
                  </p>

                  <ul className="flex flex-col gap-2.5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <div
                          className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                          style={{ backgroundColor: isFeatured ? "rgba(255,255,255,0.2)" : `${service.color}15` }}
                        >
                          <Check size={12} color={isFeatured ? "#fff" : service.color} />
                        </div>
                        <span className={`text-sm ${isFeatured ? "text-white/90" : "text-[#444]"}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="mt-7 inline-block rounded-lg px-6 py-3 text-sm font-bold text-white transition-transform duration-200 hover:scale-[1.03]"
                    style={{ backgroundColor: isFeatured ? "#FF9900" : service.color }}
                  >
                    Get a Quote
                  </Link>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
