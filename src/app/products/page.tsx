import type { Metadata } from "next";
import { products } from "@/data/products";
import { profile } from "@/data/profile";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { ProductCard } from "@/components/shared/product-card";

export const metadata: Metadata = {
  title: "Products",
  description: `AI SaaS products founded and built by ${profile.name}.`,
};

export default function ProductsPage() {
  return (
    <section className="relative pb-14 pt-12 sm:pt-16">
      <div className="section-container">
        <Reveal>
          <span className="eyebrow">Products</span>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Live products, shipped and running
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
            Outside of client and employer work, I design and build AI SaaS products end to end —
            architecture, backend, payments, and production hardening included.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {products.map((product) => (
            <RevealItem key={product.slug}>
              <ProductCard product={product} showHighlights />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
