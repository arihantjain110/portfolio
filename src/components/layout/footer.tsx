import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/profile";
import { navItems } from "@/data/nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-border">
      <div className="section-container flex flex-col gap-12 py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5 font-heading text-lg font-semibold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                {profile.initials}
              </span>
              {profile.name}
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {profile.title} based in {profile.location}. Building scalable, offline-first,
              privacy-conscious mobile systems for {profile.yearsExperience}+ years.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialIcon href={profile.social.github} label="GitHub">
                <FaGithub className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href={profile.social.linkedin} label="LinkedIn">
                <FaLinkedin className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href={`mailto:${profile.social.email}`} label="Email">
                <Mail className="h-4 w-4" />
              </SocialIcon>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-foreground">Quick Links</p>
              <ul className="mt-4 space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Get in Touch</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <a href={`mailto:${profile.social.email}`} className="hover:text-foreground">
                    {profile.social.email}
                  </a>
                </li>
                <li>{profile.social.phone}</li>
                <li>{profile.location}</li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Availability</p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34c759]" />
                {profile.availability.message}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1">
            Built with Next.js, Tailwind CSS &amp; Framer Motion
            <ArrowUpRight className="h-3 w-3" />
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
    >
      {children}
    </a>
  );
}
