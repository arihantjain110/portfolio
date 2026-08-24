import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/shared/reveal";

export function AboutPreview() {
  return (
    <section id="about" className="relative py-16 sm:py-20">
      <div className="section-container grid grid-cols-1 items-center gap-12 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <span className="eyebrow">About</span>
          <h2 className="mt-6 text-balance text-3xl font-semibold text-foreground sm:text-4xl">
            Engineering judgment over trend-chasing
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {profile.summary}
          </p>
          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-1.5 rounded-full bg-muted px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-border/60"
          >
            More about my approach
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {profile.values.slice(0, 4).map((value) => (
              <div key={value.title} className="panel rounded-2xl p-6">
                <h3 className="font-heading text-base font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
