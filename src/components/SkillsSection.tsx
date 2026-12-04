import React, { useState } from 'react';
import { TechIcon } from './TechIcon';
import type { SkillCategory } from '../types/portfolio';

interface SkillsSectionProps {
  categories: SkillCategory[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ categories }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? categories
      : categories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="py-16 sm:py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              03. Technical Skills
            </h2>
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-lg">
              Core languages, web frameworks, databases, and tooling used across coursework, personal builds, and hackathons.
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 p-1 border border-zinc-200/80 dark:border-zinc-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                activeCategory === 'all'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  activeCategory === cat.id
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {cat.name.replace(' and Development Services', '').replace(' Development', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Technology Cards */}
        <div className="space-y-10">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200 dark:border-zinc-800">
                <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {category.name}
                </h3>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {category.items.length} {category.items.length === 1 ? 'technology' : 'technologies'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-150"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors duration-150">
                      <TechIcon iconKey={skill.iconKey} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                        {skill.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {skill.level ? skill.level : category.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
