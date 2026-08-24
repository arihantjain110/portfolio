import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { ProjectCard } from "@/components/shared/project-card";

export const metadata: Metadata = {
  title: "Projects",
  description: `Enterprise iOS and mobile projects delivered by ${profile.name} across healthcare, fintech-style security, retail, and AI.`,
};

export default function ProjectsPage() {
  return (
    <section className="relative pb-14 pt-12 sm:pt-16">
      <div className="section-container">
        <Reveal>
          <span className="eyebrow">Projects</span>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            {projects.length} enterprise mobile systems, end to end
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
            Healthcare RCM, enterprise authentication, AI document extraction, POS ecosystems,
            and more — architected and delivered as an individual contributor.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <RevealItem key={project.slug}>
              <ProjectCard project={project} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
