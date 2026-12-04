import React, { useEffect, useState } from 'react';
import { ArrowUpRight, FolderGit2, Maximize2, Star } from 'lucide-react';
import { fetchPublicRepositories } from '../services/githubService';
import type { GitHubRepo, ProjectItem } from '../types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  githubUsername: string;
  onInspectProject: (project: ProjectItem, technologies: string[]) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  githubUsername,
  onInspectProject,
}) => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [featuredLanguages, setFeaturedLanguages] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    const featuredNames = projects.map((p) => p.repoName).filter(Boolean);

    fetchPublicRepositories(githubUsername, featuredNames).then((result) => {
      if (!active) return;
      setRepos(result.repos);
      setFeaturedLanguages(result.featuredLanguages);
      setNotice(result.error);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [githubUsername, projects]);

  const featuredRepoSet = new Set(projects.map((p) => p.repoName.toLowerCase()));
  const additionalRepos = repos.filter(
    (repo) => !featuredRepoSet.has(repo.name.toLowerCase())
  );

  return (
    <section id="projects" className="py-16 sm:py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              04. Projects
            </h2>
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-lg">
              Practical software builds focused on community problem-solving, paired with live public repositories from GitHub.
            </p>
          </div>

          <a
            href={`https://github.com/${githubUsername}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all on GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Featured Projects */}
        <div className="space-y-8">
          {projects.map((project) => {
            const matchedRepo = repos.find(
              (r) => r.name.toLowerCase() === project.repoName.toLowerCase()
            );
            const liveLangs = featuredLanguages[project.repoName.toLowerCase()] || [];
            const displayTechnologies =
              project.technologies.length > 0 ? project.technologies : liveLangs;
            const hasImageError = Boolean(imageErrors[project.name]);

            return (
              <article
                key={project.name}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60"
              >
                {/* Media Column */}
                <div className="lg:col-span-6 relative bg-zinc-100 dark:bg-zinc-950 min-h-[240px] sm:min-h-[300px]">
                  {!hasImageError && project.image ? (
                    <button
                      type="button"
                      onClick={() => onInspectProject(project, displayTechnologies)}
                      aria-label={`Preview ${project.name} showcase`}
                      className="group relative block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <img
                        src={project.image}
                        alt={`${project.name} healthcare workspace preview`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImageErrors((prev) => ({ ...prev, [project.name]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-zinc-950/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Expand preview</span>
                      </span>
                    </button>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-8 text-center">
                      <FolderGit2 className="h-8 w-8 text-zinc-400 dark:text-zinc-600" aria-hidden="true" />
                      <p className="font-display text-base font-semibold text-zinc-800 dark:text-zinc-200">
                        {project.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {project.repoName}
                      </p>
                    </div>
                  )}
                </div>

                {/* Details Column */}
                <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <span className="text-[#2563EB] dark:text-[#60A5FA]">Featured Project</span>
                      {matchedRepo && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {matchedRepo.stargazers_count} stars
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {project.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800">
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        Technologies
                      </p>
                      {displayTechnologies.length > 0 ? (
                        <p className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                          {displayTechnologies.join(' · ')}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                          Stack documented in the GitHub repository
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 px-5 py-2.5 text-sm font-medium text-white dark:text-zinc-950 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    {matchedRepo?.homepage && (
                      <a
                        href={matchedRepo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <span>Live Link</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Public Repositories from GitHub REST API */}
        <div className="mt-12 pt-10 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Public GitHub Repositories
            </h3>
            {notice && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {notice}
              </p>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-busy="true">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-36 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/60 dark:bg-zinc-900/40 animate-pulse p-5"
                />
              ))}
            </div>
          ) : additionalRepos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {additionalRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors truncate">
                        {repo.name}
                      </h4>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors" aria-hidden="true" />
                    </div>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{repo.language || 'Repository'}</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Additional public repositories added on GitHub will appear here automatically.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
