import type { GitHubRepo } from '../types/portfolio';

export interface GitHubFetchResult {
  repos: GitHubRepo[];
  featuredLanguages: Record<string, string[]>;
  error: string | null;
  rateLimited: boolean;
}

const GITHUB_API_BASE = 'https://api.github.com';

export async function fetchPublicRepositories(
  username: string,
  featuredRepoNames: string[] = []
): Promise<GitHubFetchResult> {
  if (!username) {
    return { repos: [], featuredLanguages: {}, error: null, rateLimited: false };
  }

  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12&type=public`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    );

    if (response.status === 403 || response.status === 429) {
      return {
        repos: [],
        featuredLanguages: {},
        error: 'GitHub API rate limit reached. Showing curated project data.',
        rateLimited: true,
      };
    }

    if (!response.ok) {
      return {
        repos: [],
        featuredLanguages: {},
        error: 'Unable to reach GitHub right now. Showing curated project data.',
        rateLimited: false,
      };
    }

    const data: GitHubRepo[] = await response.json();
    const publicRepos = Array.isArray(data) ? data.filter((repo) => !repo.fork) : [];

    const featuredLanguages: Record<string, string[]> = {};
    await Promise.all(
      featuredRepoNames.map(async (repoName) => {
        const matched = publicRepos.find(
          (r) => r.name.toLowerCase() === repoName.toLowerCase()
        );
        if (!matched) return;

        try {
          const langRes = await fetch(
            `${GITHUB_API_BASE}/repos/${encodeURIComponent(username)}/${encodeURIComponent(matched.name)}/languages`,
            {
              headers: {
                Accept: 'application/vnd.github+json',
              },
            }
          );
          if (langRes.ok) {
            const langObj: Record<string, number> = await langRes.json();
            featuredLanguages[matched.name.toLowerCase()] = Object.keys(langObj);
          } else if (matched.language) {
            featuredLanguages[matched.name.toLowerCase()] = [matched.language];
          }
        } catch {
          if (matched.language) {
            featuredLanguages[matched.name.toLowerCase()] = [matched.language];
          }
        }
      })
    );

    return {
      repos: publicRepos,
      featuredLanguages,
      error: null,
      rateLimited: false,
    };
  } catch {
    return {
      repos: [],
      featuredLanguages: {},
      error: 'GitHub repositories could not be loaded. Showing curated project data.',
      rateLimited: false,
    };
  }
}
