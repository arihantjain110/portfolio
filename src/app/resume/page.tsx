import type { Metadata } from "next";
import { Download, Mail, Phone, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { experience, education } from "@/data/experience";
import { skills } from "@/data/skills";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Resume",
  description: `Download the resume of ${profile.name}, ${profile.title}.`,
};

const RESUME_PATH = "/resume/Arihant-Jain-Resume.pdf";

export default function ResumePage() {
  return (
    <section className="relative pb-14 pt-12 sm:pt-16">
      <div className="section-container">
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <span className="eyebrow">Resume</span>
          <h1 className="max-w-2xl text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            {profile.name}
          </h1>
          <p className="text-lg text-muted-foreground">{profile.title}</p>
          <a
            href={RESUME_PATH}
            download
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
          >
            <Download className="h-4 w-4" />
            Download PDF Resume
          </a>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <div className="panel overflow-hidden rounded-3xl">
            <object
              data={RESUME_PATH}
              type="application/pdf"
              className="h-[75vh] w-full"
              aria-label={`${profile.name} resume PDF preview`}
            >
              <div className="flex h-64 flex-col items-center justify-center gap-4 p-8 text-center text-muted-foreground">
                <p>Your browser can&apos;t preview PDFs inline.</p>
                <a
                  href={RESUME_PATH}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background"
                >
                  <Download className="h-4 w-4" />
                  Download instead
                </a>
              </div>
            </object>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto mt-16 max-w-4xl">
          <div className="panel rounded-3xl p-8 sm:p-12">
            <div className="flex flex-col gap-3 border-b border-border pb-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground">{profile.name}</h2>
                <p className="text-accent">{profile.title}</p>
              </div>
              <div className="flex flex-col gap-1.5 text-sm text-muted-foreground sm:items-end">
                <span className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" />
                  {profile.social.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" />
                  {profile.social.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </span>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Summary
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{profile.summary}</p>
            </div>

            <div className="mt-10">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Experience
              </h3>
              <div className="mt-4 space-y-8">
                {experience.map((job) => (
                  <div key={job.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-foreground">
                        {job.role} · {job.company}
                      </p>
                      <span className="text-xs text-muted-foreground">
                        {job.startDate} – {job.endDate}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {job.achievements.slice(0, 4).map((a) => (
                        <li key={a} className="flex gap-2 text-sm text-muted-foreground">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Skills
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.flatMap((s) => s.skills).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Education
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                {education.degree} · {education.institution} · {education.period}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
