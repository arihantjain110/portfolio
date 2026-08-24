import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowDown } from "lucide-react";
import { caseStudies, getCaseStudyBySlug } from "@/data/caseStudies";
import { ProjectCover } from "@/components/shared/project-cover";
import { Reveal } from "@/components/shared/reveal";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};
  return { title: cs.title, description: cs.subtitle };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return (
    <article className="relative pb-14 pt-12 sm:pt-16">
      <div className="relative h-64 w-full overflow-hidden sm:h-80">
        <ProjectCover variant={cs.cover} seed={cs.slug} className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="section-container relative -mt-24 sm:-mt-32">
        <Reveal>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All case studies
          </Link>

          <div className="panel mt-6 rounded-3xl p-8 sm:p-12">
            <h1 className="text-balance font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
              {cs.title}
            </h1>
            <p className="mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
              {cs.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl space-y-16">
          <Block title="Business Problem" body={cs.businessProblem} />
          <ListBlock title="Technical Challenges" items={cs.technicalChallenges} />

          <Reveal>
            <h2 className="font-heading text-2xl font-semibold text-foreground">Architecture</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{cs.architecture.overview}</p>
            <div className="mt-8 flex flex-col items-center gap-2">
              {cs.architecture.layers.map((layer, i) => (
                <div key={layer.name} className="flex w-full flex-col items-center">
                  <div className="panel w-full rounded-xl px-5 py-4">
                    <p className="font-heading text-sm font-semibold text-foreground">{layer.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {layer.description}
                    </p>
                  </div>
                  {i < cs.architecture.layers.length - 1 ? (
                    <div className="flex h-8 items-center text-muted-foreground">
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </Reveal>

          <ListBlock title="Code Structure" items={cs.codeStructure} />
          <ListBlock title="Performance Optimization" items={cs.performanceOptimization} />
          <ListBlock title="Testing Strategy" items={cs.testingStrategy} />
          <ListBlock title="Deployment" items={cs.deployment} />
          <ListBlock title="Lessons Learned" items={cs.lessonsLearned} />
        </div>
      </div>
    </article>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <Reveal>
      <h2 className="font-heading text-2xl font-semibold text-foreground">{title}</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
    </Reveal>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal>
      <h2 className="font-heading text-2xl font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
