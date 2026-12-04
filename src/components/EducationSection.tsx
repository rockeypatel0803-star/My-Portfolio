import React from 'react';
import { GraduationCap } from 'lucide-react';
import type { EducationItem } from '../types/portfolio';

interface EducationSectionProps {
  items: EducationItem[];
}

export const EducationSection: React.FC<EducationSectionProps> = ({ items }) => {
  return (
    <section id="education" className="py-16 sm:py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              02. Education
            </h2>
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xs">
              Academic foundation in engineering principles, analytical problem-solving, and software fundamentals.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {items.map((item, idx) => (
              <article
                key={`${item.institution}-${idx}`}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 transition-colors duration-150"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                        {item.degree}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {item.institution}
                      </p>
                    </div>
                  </div>

                  {/* Unboxed Metadata with Typographic Separators (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:text-right shrink-0">
                    <span>{item.academicYear}</span>
                    {item.status && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.status}</span>
                      </>
                    )}
                    {item.gpa && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                          GPA {item.gpa}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-zinc-100 dark:border-zinc-800/80 pt-4 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="leading-relaxed">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
