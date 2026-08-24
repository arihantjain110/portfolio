import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skills } from "@/data/skills";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";

export function Skills() {
  return (
    <section id="skills" className="relative py-16 sm:py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="A full-stack mobile toolkit, hardened in production"
          description="Twelve years of enterprise iOS delivery, distilled into the languages, architectures, and tools used every day."
        />

        <RevealGroup className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => {
            const Icon = (Icons[group.icon as keyof typeof Icons] ??
              Icons.Code2) as LucideIcon;
            return (
              <RevealItem key={group.category}>
                <div className="panel group h-full rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{group.category}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
