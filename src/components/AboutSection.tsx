import React from 'react';
import type { ProfileData } from '../types/portfolio';

interface AboutSectionProps {
  profile: ProfileData;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section id="about" className="py-16 sm:py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Section Heading */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              01. About Me
            </h2>
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xs">
              {profile.coreMessage}
            </p>
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-8 space-y-6">
            <p className="text-base sm:text-[17px] leading-[1.7] text-zinc-700 dark:text-zinc-300">
              {profile.introduction}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <div>
                <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  Career Objective
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {profile.careerObjective}
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  Engineering Focus
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Combining first-year Electronics Engineering studies at Oxford College of Management and Engineering with hands-on software development, AI exploration, and rapid hackathon prototyping.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
