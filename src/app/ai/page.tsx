import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/shared/reveal";
import { AIShowcase } from "@/components/sections/ai-showcase";
import { Architecture } from "@/components/sections/architecture";

export const metadata: Metadata = {
  title: "AI Work",
  description:
    "Privacy-first AI engineering: locally hosted LLM inference, OCR pipelines, and HIPAA-aligned data extraction.",
};

export default function AIPage() {
  return (
    <>
      <section className="relative pb-8 pt-12 sm:pt-16">
        <div className="section-container">
          <Reveal>
            <span className="eyebrow">AI Work</span>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              AI that never leaves the building
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
              {profile.name} designs AI pipelines around a simple constraint: sensitive data
              stays inside the private network. Locally hosted LLM inference, OCR, and
              semantic extraction — built for HIPAA and privacy-first requirements from day one.
            </p>
          </Reveal>
        </div>
      </section>

      <AIShowcase showHeading={false} />
      <Architecture />
    </>
  );
}
