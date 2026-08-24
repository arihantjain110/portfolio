import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { profile } from "@/data/profile";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { ProjectCover } from "@/components/shared/project-cover";

export const metadata: Metadata = {
  title: "Case Studies",
  description: `In-depth engineering case studies from ${profile.name}'s enterprise mobile and AI projects.`,
};

export default function CaseStudiesPage() {
  return (
    <section className="relative pb-14 pt-12 sm:pt-16">
      <div className="section-container">
        <Reveal>
          <span className="eyebrow">Case Studies</span>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Deep dives into the hardest engineering decisions
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
            Business problem, architecture, testing strategy, deployment, and lessons learned —
            the full story behind select projects.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <RevealItem key={cs.slug}>
              <Link
                href={`/case-studies/${cs.slug}`}
                className="panel group flex h-full flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-40 overflow-hidden">
                  <ProjectCover
                    variant={cs.cover}
                    seed={cs.slug}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-lg font-semibold text-foreground">{cs.title}</h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cs.subtitle}</p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
