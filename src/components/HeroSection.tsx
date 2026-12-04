import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Download, FileText, User } from 'lucide-react';
import { useTypingEffect } from '../hooks/useTypingEffect';
import type { ProfileData } from '../types/portfolio';

interface HeroSectionProps {
  profile: ProfileData;
  onDownloadResume: () => void;
  onPreviewResume: () => void;
  resumeDownloaded: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  onDownloadResume,
  onPreviewResume,
  resumeDownloaded,
}) => {
  const { text: typedRole, isReducedMotion } = useTypingEffect(profile.typingRoles);
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-14">
          {/* Left Column: Identity & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 tracking-tight mb-3">
                {profile.title}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.08]"
                style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4rem)', textWrap: 'balance' }}
              >
                {profile.name}
              </h1>

              {/* Animated Typing Role Line */}
              <div
                className="mt-4 flex items-center gap-2 min-h-[2rem] text-lg sm:text-xl font-medium text-[#2563EB] dark:text-[#60A5FA]"
                aria-live="polite"
              >
                <span>{typedRole}</span>
                {!isReducedMotion && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-5 w-[2px] bg-[#2563EB] dark:bg-[#60A5FA] animate-pulse"
                  />
                )}
              </div>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-zinc-600 dark:text-zinc-300 max-w-2xl">
                {profile.introduction}
              </p>

              {/* Primary CTA, Preview Resume & GitHub Link */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {resumeDownloaded ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Resume Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Resume</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onPreviewResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-5 py-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <FileText className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                  <span>View Resume</span>
                </button>

                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-5 py-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Subtle Scroll Indicator */}
            <div className="mt-10 lg:mt-12 pt-2">
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Scroll to explore</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Container */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[340px] sm:min-h-[420px] lg:h-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
              {!imageError && profile.portraitImage ? (
                <img
                  src={profile.portraitImage}
                  alt="Portrait of Rockey Patel, Aspiring Software Engineer"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-800">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300">
                    <User className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {profile.name}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {profile.title}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Factual Summary Strip Below Split */}
        <div className="mt-14 border-y border-zinc-200 dark:border-zinc-800 py-6">
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Institution
              </dt>
              <dd className="mt-1 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                Oxford College of Management and Engineering
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Academic Program
              </dt>
              <dd className="mt-1 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                Bachelor&apos;s in Electronics Engineering · First Year
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Academic Standing
              </dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-zinc-950 dark:text-zinc-50 tabular-nums">
                GPA 3.14
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Hackathon Recognition
              </dt>
              <dd className="mt-1 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                NEXUS 1.0 · 1st Runner Up
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};
