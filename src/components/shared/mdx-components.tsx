import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-12 mb-4 font-heading text-2xl font-semibold text-foreground" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 mb-3 font-heading text-xl font-semibold text-foreground" {...props} />
  ),
  p: (props) => <p className="mb-5 leading-relaxed text-muted-foreground" {...props} />,
  ul: (props) => (
    <ul className="mb-5 ml-5 list-disc space-y-2 text-muted-foreground" {...props} />
  ),
  ol: (props) => (
    <ol className="mb-5 ml-5 list-decimal space-y-2 text-muted-foreground" {...props} />
  ),
  li: (props) => <li className="leading-relaxed" {...props} />,
  a: ({ href, ...props }) => (
    <Link
      href={href ?? "#"}
      className="text-accent underline underline-offset-4 hover:opacity-80"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l-2 border-accent/50 pl-4 italic text-muted-foreground"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-accent"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="panel mb-6 overflow-x-auto rounded-xl p-5 text-sm [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-border" />,
};
