import type { Metadata } from "next";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.summary}`,
};

export default function AboutPage() {
  return (
    <>
      <section className="relative pb-12 pt-12 sm:pt-16">
        <div className="section-container">
          <Reveal>
            <span className="eyebrow">About</span>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              Architecture is a series of decisions that make the future cheaper
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
              {profile.summary}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative py-8 sm:py-12">
        <div className="section-container">
          <SectionHeading
            eyebrow="Engineering Philosophy"
            title="How I think about building mobile systems"
            align="left"
            className="items-start text-left"
          />
          <RevealGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {profile.philosophy.map((p, i) => (
              <RevealItem key={i}>
                <div className="panel h-full rounded-2xl p-6">
                  <span className="font-heading text-sm font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className="section-container">
          <SectionHeading
            eyebrow="Core Values"
            title="Non-negotiables in every codebase I own"
          />
          <RevealGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {profile.values.map((value) => {
              const Icon = (Icons[value.icon as keyof typeof Icons] ??
                Icons.Sparkles) as LucideIcon;
              return (
                <RevealItem key={value.title}>
                  <div className="panel group h-full rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <ExperienceTimeline />
    </>
  );
}
