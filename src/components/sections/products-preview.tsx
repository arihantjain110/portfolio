import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCard } from "@/components/shared/product-card";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";

export function ProductsPreview() {
  return (
    <section id="products" className="relative py-16 sm:py-20">
      <div className="section-container">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Products"
            title="AI SaaS products, built and shipped"
            align="left"
            className="items-start text-left"
          />
          <Link
            href="/products"
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            View all products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <RevealGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {products.map((product) => (
            <RevealItem key={product.slug}>
              <ProductCard product={product} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
