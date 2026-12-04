import React from 'react';
import { ArrowUpRight, Check, Download, Globe, Mail } from 'lucide-react';
import { TechIcon } from './TechIcon';
import type { ProfileData } from '../types/portfolio';

interface ContactSectionProps {
  profile: ProfileData;
  sectionNumber: string;
  onDownloadResume: () => void;
  resumeDownloaded: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  sectionNumber,
  onDownloadResume,
  resumeDownloaded,
}) => {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              {sectionNumber}. Contact &amp; Links
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
              Open to software engineering internships, hackathon collaborations, and technical conversations.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* GitHub Profile */}
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                  <TechIcon iconKey="github" className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    GitHub
                  </p>
                  <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    @{profile.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors" aria-hidden="true" />
            </a>

            {/* Resume Download */}
            <button
              type="button"
              onClick={onDownloadResume}
              className="group flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 text-left hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                  {resumeDownloaded ? (
                    <Check className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  ) : (
                    <Download className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Resume
                  </p>
                  <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    {resumeDownloaded ? 'Downloaded PDF' : 'Download PDF'}
                  </p>
                </div>
              </div>
              {resumeDownloaded ? (
                <Check className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors" aria-hidden="true" />
              )}
            </button>

            {/* Domain */}
            {profile.domain && (
              <div className="flex items-center gap-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Portfolio Domain
                  </p>
                  <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    {profile.domain}
                  </p>
                </div>
              </div>
            )}

            {/* Conditional LinkedIn (only shown when supplied in profile.json) */}
            {profile.links.linkedin && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-150"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    LinkedIn
                  </p>
                  <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    Connect on LinkedIn
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>
            )}

            {/* Conditional Email (only shown when supplied in profile.json) */}
            {profile.links.email && (
              <a
                href={`mailto:${profile.links.email}`}
                className="group flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-150"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Email
                    </p>
                    <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                      {profile.links.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
