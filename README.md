# Arihant Jain — Portfolio

A production-ready personal portfolio for a Staff iOS Developer / Senior Mobile Architect, built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

Live sections: Hero, animated stats, About (bio, philosophy, core values, experience timeline), Skills, Architecture diagram, Projects (grid + detail pages), Case Studies (deep-dive long-form pages), AI Work showcase, Testimonials, live GitHub activity, MDX Blog, Resume (embedded PDF + structured preview), and a Contact page with a working form.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Components, Turbopack)
- **UI:** React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui (Base UI + Radix primitives)
- **Animation:** Framer Motion (scroll reveals, magnetic buttons, page transitions), Three.js via `@react-three/fiber` (hero particle field — subtle only)
- **Content:** MDX blog via `next-mdx-remote/rsc`, `gray-matter`, `remark-gfm`, `rehype-highlight`
- **Email:** Resend (`/api/contact` route handler)
- **Icons:** `lucide-react` + `react-icons` (brand/logo icons — GitHub, LinkedIn)

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in values, see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

See `.env.example`. None are required to run the site locally — the contact form degrades gracefully (shows a "not configured" message) until `RESEND_API_KEY` is set.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No (defaults to a placeholder) | Used in metadata, `sitemap.xml`, `robots.txt`, Open Graph tags. **Set this to your real deployed domain before going live.** |
| `RESEND_API_KEY` | For the contact form to send email | Get one at [resend.com](https://resend.com) |
| `CONTACT_TO_EMAIL` | No | Overrides the recipient address (defaults to the email in `src/data/profile.ts`) |
| `CONTACT_FROM_EMAIL` | No | Must be a domain verified in Resend; falls back to Resend's sandbox sender |

## Content — where to edit

All real content lives in `src/data/*.ts` and `src/content/blog/*.mdx` — no hunting through JSX to update copy:

- `src/data/profile.ts` — name, title, summary, philosophy, core values, availability, social links, stats
- `src/data/experience.ts` — work history + education
- `src/data/skills.ts` — skill categories
- `src/data/projects.ts` — featured/all projects (problem, solution, architecture, metrics, challenges)
- `src/data/caseStudies.ts` — long-form case studies
- `src/data/aiShowcase.ts` — AI showcase cards + architecture diagram layers
- `src/data/testimonials.ts` — **currently sample/placeholder content, flagged with a "Sample" badge in the UI.** Replace with real, attributed quotes before shipping.
- `src/content/blog/*.mdx` — blog posts (frontmatter: `title`, `description`, `date`, `topics`)
- `public/resume/Arihant-Jain-Resume.pdf` — the file served by the Resume page's download/preview

The GitHub username used for the live contribution graph and pinned repos is set in `src/lib/github.ts`.

## Project Structure

```
src/
  app/            # Routes (App Router) — one folder per page, route handlers under app/api
  components/
    layout/       # Navbar, Footer
    sections/     # Page sections (Hero, Stats, Skills, Projects, AI Showcase, ...)
    shared/       # Reusable primitives (Reveal, AuroraBackground, ProjectCover, ...)
    three/        # React Three Fiber scene (hero particle field)
    ui/           # shadcn/ui components
  content/blog/   # MDX blog posts
  data/           # Typed content data (see above)
  hooks/          # Reserved for shared client hooks
  lib/            # mdx.ts, github.ts, utils.ts
  types/          # Shared TypeScript types
public/
  resume/         # Downloadable resume PDF
  images/         # Static image assets
```

## Scripts

```bash
npm run dev     # start dev server (Turbopack)
npm run build   # production build
npm run start   # run the production build
npm run lint    # ESLint (flat config)
```

## Deploying to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected).
4. Add environment variables from `.env.example` in the Vercel project settings (at minimum, set `NEXT_PUBLIC_SITE_URL` to your production domain).
5. Deploy. Subsequent pushes to the default branch auto-deploy.

No other configuration is required — `next.config.ts` already allows the remote image hosts used for the GitHub avatar/contribution-chart images, and `sitemap.ts` / `robots.ts` are generated dynamically from `NEXT_PUBLIC_SITE_URL`.

## SEO

- Per-page `metadata`/`generateMetadata` on every route
- `sitemap.ts` and `robots.ts` generate `sitemap.xml` / `robots.txt` dynamically from content data (including every project, case study, and blog post)
- `opengraph-image.tsx`, `icon.tsx`, and `apple-icon.tsx` generate branded social-preview and favicon images at build time via `next/og` — no static image files to keep in sync
- `Person` JSON-LD structured data injected in the root layout

## Notes on content honesty

This site was built from a real resume. A few sections are deliberately **not** filled with fabricated claims:
- **Testimonials** are sample placeholders (visibly flagged in the UI) — replace with real quotes.
- **AI skills** only list what's substantiated (locally hosted Mistral 7B inference, OCR, semantic extraction) rather than a generic list of every AI provider.
- **Project screenshots** use generated abstract gradient covers rather than fabricated product screenshots, since the underlying enterprise/healthcare products are proprietary and not publicly demoable.

## Known limitations

- Headless browsers without a PDF-viewer plugin will show the Resume page's "download instead" fallback rather than an inline preview; this renders correctly as an inline PDF preview in regular Chrome, Safari, Edge, and Firefox.
- The contact form requires a `RESEND_API_KEY` to actually send email (see Environment Variables above).
