import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Clock, ArrowUpRight } from "lucide-react";
import { getAllPosts } from "@/lib/mdx";
import { profile } from "@/data/profile";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Blog",
  description: `Notes on iOS architecture, performance, and privacy-first AI from ${profile.name}.`,
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="relative pb-14 pt-12 sm:pt-16">
      <div className="section-container">
        <Reveal>
          <span className="eyebrow">Blog</span>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Notes from the field
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
            SwiftUI, performance, architecture, CoreData, and privacy-first AI — written from
            production experience, not theory.
          </p>
        </Reveal>

        <RevealGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {posts.map((post) => (
            <RevealItem key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="panel group flex h-full flex-col rounded-2xl p-7 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex flex-wrap gap-2">
                  {post.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-medium text-accent"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <h2 className="mt-4 flex items-start justify-between gap-3 font-heading text-xl font-semibold text-foreground">
                  {post.title}
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
                <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readingTime}
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
