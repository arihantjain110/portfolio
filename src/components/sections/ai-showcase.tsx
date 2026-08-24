import Link from "next/link";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { aiShowcase } from "@/data/aiShowcase";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";

export function AIShowcase({
  limit,
  showHeading = true,
  showCta = false,
}: {
  limit?: number;
  showHeading?: boolean;
  showCta?: boolean;
}) {
  const items = limit ? aiShowcase.slice(0, limit) : aiShowcase;

  return (
    <section id="ai-work" className="relative py-16 sm:py-20">
      <div className="section-container">
        {showHeading ? (
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
            <SectionHeading
              eyebrow="AI Innovation"
              title="Privacy-first AI, built for regulated data"
              align="left"
              className="items-start text-left"
            />
            {showCta ? (
              <Link
                href="/ai"
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                See AI Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : null}
          </div>
        ) : null}

        <RevealGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = (Icons[item.icon as keyof typeof Icons] ??
              Icons.Sparkles) as LucideIcon;
            return (
              <RevealItem key={item.title}>
                <div className="panel group h-full rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-foreground text-background">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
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
