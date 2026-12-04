import React, { useState } from 'react';
import { Trophy } from 'lucide-react';
import type { AchievementItem } from '../types/portfolio';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ achievements }) => {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  if (achievements.length === 0) return null;

  return (
    <section id="achievements" className="py-16 sm:py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            05. Achievements
          </h2>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-lg">
            Hackathon participation and competitive milestones applying software engineering under time constraints.
          </p>
        </div>

        <div className="space-y-6">
          {achievements.map((item, idx) => {
            const hasImageError = Boolean(imageErrors[`${item.event}-${idx}`]);

            return (
              <article
                key={`${item.event}-${item.project}-${idx}`}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60"
              >
                {/* Details Column */}
                <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <Trophy className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.award}
                      </span>
                      {item.date && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.date}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {item.event} — {item.project}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-xl">
                      {item.summary}
                    </p>
                  </div>

                  <dl className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                    <div>
                      <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        Event
                      </dt>
                      <dd className="mt-1 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                        {item.event}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        Project Built
                      </dt>
                      <dd className="mt-1 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                        {item.project}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        Placement
                      </dt>
                      <dd className="mt-1 font-display text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        {item.award}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Trophy Visual Column */}
                <div className="lg:col-span-5 bg-zinc-100 dark:bg-zinc-950 min-h-[220px] sm:min-h-[280px]">
                  {!hasImageError && item.image ? (
                    <img
                      src={item.image}
                      alt={`${item.event} ${item.award} trophy for ${item.project}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImageErrors((prev) => ({
                          ...prev,
                          [`${item.event}-${idx}`]: true,
                        }))
                      }
                      className="h-full w-full object-cover object-[50%_78%]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                      <Trophy className="h-10 w-10 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      <p className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.award}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {item.event} · {item.project}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
