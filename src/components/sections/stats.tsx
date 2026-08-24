import * as Icons from "lucide-react";
import { stats } from "@/data/profile";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import type { LucideIcon } from "lucide-react";

export function Stats() {
  return (
    <section className="relative border-t border-border py-20 sm:py-24">
      <div className="section-container">
        <RevealGroup className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => {
            const Icon = (Icons[stat.icon as keyof typeof Icons] ??
              Icons.Sparkles) as LucideIcon;
            return (
              <RevealItem key={stat.label}>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-border p-5 transition-colors hover:border-foreground/20 sm:p-6">
                  <Icon className="h-5 w-5 text-accent" />
                  <div className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-xs leading-snug text-muted-foreground sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
