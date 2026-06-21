import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/lib/data";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/ScrollReveal";

export function FeaturedProjects() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="bg-white px-6 py-20 font-body">
      <div className="container-page !px-0">
        <ScrollReveal className="mb-14 text-center">
          <span className="eyebrow mb-4">Our Work</span>
          <h2 className="section-title mx-auto mt-4 mb-4">Featured Projects</h2>
          <p className="mx-auto max-w-[540px] text-[17px] text-[#666]">
            Real projects. Real outcomes. Here's a sample of what we've delivered.
          </p>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, i) => {
            const isHovered = hovered === i;
            return (
              <StaggerItem key={project.title}>
                <div
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="card-hover h-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white"
                >
                  <div className="h-[240px] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-[400ms] ease-out"
                      style={{ transform: isHovered ? "scale(1.05)" : "scale(1)" }}
                    />
                  </div>
                  <div className="p-7">
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-brand-teal/10 px-2.5 py-1 text-xs font-semibold text-brand-teal"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="mb-3 font-display text-xl font-bold leading-snug text-brand-blue">
                      {project.title}
                    </h3>
                    <p className="mb-5 text-[15px] leading-relaxed text-[#666]">{project.description}</p>
                    <Link
                      to="/contact"
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal"
                    >
                      Learn more
                      <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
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
