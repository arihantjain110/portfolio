import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, getProjectBySlug } from "@/data/projects";
import { ProjectCover } from "@/components/shared/project-cover";
import { Reveal } from "@/components/shared/reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="relative pb-14 pt-12 sm:pt-16">
      <div className="relative h-64 w-full overflow-hidden sm:h-80">
        <ProjectCover variant={project.cover} seed={project.slug} className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="section-container -mt-24 relative sm:-mt-32">
        <Reveal>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All projects
          </Link>

          <div className="panel mt-6 rounded-3xl p-8 sm:p-12">
            <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              {project.domain}
            </span>
            <h1 className="mt-5 text-balance font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
              {project.name}
            </h1>
            <p className="mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
              {project.tagline}
            </p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">{project.period}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.caseStudySlug ? (
                <Link
                  href={`/case-studies/${project.links.caseStudySlug}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
                >
                  <BookOpen className="h-4 w-4" />
                  Read full case study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ) : null}
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
                >
                  <FaGithub className="h-4 w-4" />
                  GitHub
                </a>
              ) : null}
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <Section title="Problem" body={project.problem} />
            <Section title="Solution" body={project.solution} />
            <Section title="Architecture" body={project.architecture} />
            <ListSection title="Responsibilities" items={project.responsibilities} />
            <ListSection title="Challenges" items={project.challenges} />
          </div>

          <div className="space-y-6">
            <div className="panel rounded-2xl p-6">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Performance &amp; Impact
              </h3>
              <dl className="mt-4 space-y-4">
                {project.performance.map((metric) => (
                  <div key={metric.label} className="flex flex-col gap-0.5">
                    <dt className="text-xs text-muted-foreground">{metric.label}</dt>
                    <dd className="font-heading text-xl font-bold text-accent">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <Reveal>
      <h2 className="font-heading text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
    </Reveal>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal>
      <h2 className="font-heading text-xl font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 leading-relaxed text-muted-foreground">
            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
