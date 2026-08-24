import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Product } from "@/types";

export function ProductCard({
  product,
  showHighlights = false,
}: {
  product: Product;
  showHighlights?: boolean;
}) {
  return (
    <a
      href={product.links.live}
      target="_blank"
      rel="noopener noreferrer"
      className="panel group flex h-full flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative h-40 overflow-hidden bg-muted">
        <Image
          src={product.screenshot}
          alt={`${product.name} homepage screenshot`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full border border-border bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur">
          {product.domain}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold text-foreground">{product.name}</h3>
          <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>
        <p className="mt-1 text-xs font-medium text-accent">{product.role}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>

        {showHighlights ? (
          <ul className="mt-4 space-y-2">
            {product.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          {product.technologies.slice(0, showHighlights ? undefined : 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <p className="mt-auto pt-5 text-xs font-medium text-muted-foreground">
          {product.links.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </p>
      </div>
    </a>
  );
}
