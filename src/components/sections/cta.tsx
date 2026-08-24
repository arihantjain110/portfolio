import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/shared/reveal";

export function CTA() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="section-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-foreground px-8 py-16 text-center sm:px-16">
            <div className="relative mx-auto inline-flex items-center gap-2 rounded-full border border-background/15 bg-background/10 px-4 py-1.5 text-xs font-medium text-background/90">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34c759]" />
              {profile.availability.message}
            </div>
            <h2 className="relative mx-auto mt-6 max-w-2xl text-balance text-3xl font-semibold text-background sm:text-4xl md:text-5xl">
              Have a mobile architecture challenge worth solving?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-balance text-background/70">
              Whether it&apos;s a greenfield enterprise app, an offline-first rebuild, or a
              privacy-first AI integration — let&apos;s talk.
            </p>
            <Link
              href="/contact"
              className="group relative mt-8 inline-flex items-center gap-1.5 rounded-full bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-85"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
