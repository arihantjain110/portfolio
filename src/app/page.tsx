import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { AboutPreview } from "@/components/sections/about-preview";
import { Skills } from "@/components/sections/skills";
import { ProjectsPreview } from "@/components/sections/projects-preview";
import { ProductsPreview } from "@/components/sections/products-preview";
import { AIShowcase } from "@/components/sections/ai-showcase";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />
      <Skills />
      <ProjectsPreview />
      <ProductsPreview />
      <AIShowcase limit={3} showCta />
      <CTA />
    </>
  );
}
