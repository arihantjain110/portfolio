import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-16 sm:py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Testimonials"
          title="What colleagues say"
          description="A space reserved for real feedback from managers, teammates, and clients — currently sample content."
        />

        <RevealGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <RevealItem key={t.name + t.company}>
              <div className="panel relative flex h-full flex-col rounded-2xl p-6">
                {t.sample ? (
                  <span className="absolute right-4 top-4 rounded-full border border-border bg-muted px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Sample
                  </span>
                ) : null}
                <Quote className="h-6 w-6 text-accent" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
