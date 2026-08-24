import { Briefcase, MapPin } from "lucide-react";
import { experience, education } from "@/data/experience";
import { Reveal } from "@/components/shared/reveal";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="relative py-16 sm:py-20">
      <div className="section-container">
        <Reveal>
          <span className="eyebrow">Experience</span>
          <h2 className="mt-6 max-w-2xl text-balance text-3xl font-semibold text-foreground sm:text-4xl">
            Twelve years, three companies, one architectural discipline
          </h2>
        </Reveal>

        <div className="relative mt-16 border-l border-border pl-8 sm:pl-10">
          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.05} className="relative pb-16 last:pb-0">
              <span className="absolute -left-[2.55rem] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background bg-accent sm:-left-[3.05rem]" />

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-heading text-xl font-semibold text-foreground">{job.role}</h3>
                <span className="text-sm font-medium text-accent">
                  {job.startDate} – {job.endDate}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5" />
                  {job.company}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {job.summary}
              </p>
              <ul className="mt-4 space-y-2">
                {job.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {achievement}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}

          <Reveal delay={experience.length * 0.05} className="relative">
            <span className="absolute -left-[2.55rem] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background bg-border sm:-left-[3.05rem]" />
            <h3 className="font-heading text-lg font-semibold text-foreground">{education.degree}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {education.institution} · {education.period}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
