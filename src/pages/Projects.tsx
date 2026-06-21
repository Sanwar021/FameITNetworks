import { PageHero } from "@/components/PageHero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ProjectPatterns } from "@/components/sections/ProjectPatterns";

export default function Projects() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Projects"
        description="Real installs, real outcomes — a look at the work we've delivered and the patterns we follow."
      />
      <FeaturedProjects />
      <ProjectPatterns />
    </>
  );
}
