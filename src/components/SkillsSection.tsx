import { BarChart2, BrainCircuit, Code2, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICON_MAP: Record<string, typeof Code2> = {
  programming: Code2,
  'data-analytics': BarChart2,
  'data-science': BrainCircuit,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="skills-heading"
          eyebrow="Capabilities"
          title="Technical Skills"
          description="Core technologies, analytical methods, and business intelligence tools applied across academic projects and internship work."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICON_MAP[category.id] ?? Code2;
            return (
              <div
                key={category.id}
                className="theme-surface flex flex-col rounded-2xl border p-6 shadow-[var(--shadow-sm)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                      {category.description}
                    </p>
                  </div>
                </div>

                <ul
                  aria-label={`${category.title} skills`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface-subtle)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
