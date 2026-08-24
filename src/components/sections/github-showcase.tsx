import Image from "next/image";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { profile } from "@/data/profile";
import { getGithubRepos, githubContributionChartUrl, githubUsername } from "@/lib/github";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";

export async function GithubShowcase() {
  const repos = await getGithubRepos();

  return (
    <section id="github" className="relative py-16 sm:py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Open Source"
          title="Live from GitHub"
          description={`Contribution activity and pinned repositories, pulled live from github.com/${githubUsername}.`}
        />

        <Reveal className="mt-10">
          <div className="panel overflow-x-auto rounded-2xl p-6">
            <Image
              src={githubContributionChartUrl}
              alt={`${profile.name} GitHub contribution graph`}
              width={1200}
              height={160}
              unoptimized
              className="min-w-[720px] w-full"
            />
          </div>
        </Reveal>

        {repos.length > 0 ? (
          <RevealGroup className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <RevealItem key={repo.full_name}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel group flex h-full flex-col rounded-2xl p-5 transition-colors hover:border-foreground/20"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      <FaGithub className="h-3.5 w-3.5" />
                      {repo.name}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" />
                  </div>
                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                    {repo.description ?? "No description provided."}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    {repo.language ? (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        {repo.language}
                      </span>
                    ) : null}
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3 w-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <Reveal className="mt-6">
            <div className="panel rounded-2xl p-8 text-center text-sm text-muted-foreground">
              Repository data is momentarily unavailable —{" "}
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                view the profile directly on GitHub
              </a>
              .
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
