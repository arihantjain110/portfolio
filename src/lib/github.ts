import type { GithubRepo } from "@/types";

const GITHUB_USERNAME = "arihant-jain08";

export async function getGithubRepos(): Promise<GithubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const repos = (await res.json()) as GithubRepo[];
    return repos
      .filter((r) => !r.name.startsWith(GITHUB_USERNAME))
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6);
  } catch {
    return [];
  }
}

export const githubUsername = GITHUB_USERNAME;
export const githubContributionChartUrl = `https://ghchart.rshah.org/6D5FFD/${GITHUB_USERNAME}`;
