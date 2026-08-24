import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/shared/reveal";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} for Staff/Principal iOS and mobile architecture engagements.`,
};

const MAP_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=77.2810%2C28.4550%2C77.5010%2C28.6350&layer=mapnik&marker=28.5355%2C77.3910";

export default function ContactPage() {
  return (
    <section className="relative pb-14 pt-12 sm:pt-16">
      <div className="section-container">
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-foreground">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34c759]" />
            {profile.availability.message}
          </div>
          <h1 className="max-w-2xl text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Let&apos;s build something that has to work
          </h1>
          <p className="max-w-xl text-balance text-lg leading-relaxed text-muted-foreground">
            Staff/Principal iOS roles, mobile architecture consulting, or privacy-first AI
            integration — reach out directly.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal delay={0.05} className="lg:col-span-3">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="space-y-6 lg:col-span-2">
            <div className="panel rounded-2xl p-6">
              <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Direct Contact
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${profile.social.email}`}
                    className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground"
                  >
                    <Mail className="h-4 w-4" />
                    {profile.social.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {profile.social.phone}
                </li>
                <li className="flex items-center gap-2.5 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {profile.location}
                </li>
              </ul>
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                >
                  <FaGithub className="h-4 w-4" />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                >
                  <FaLinkedin className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="panel overflow-hidden rounded-2xl">
              <iframe
                title="Location map"
                src={MAP_SRC}
                className="h-64 w-full grayscale"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
