import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="education-heading"
          eyebrow="Academic Foundation"
          title="Education"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="theme-surface flex flex-col justify-between rounded-2xl border p-6 shadow-[var(--shadow-sm)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)] sm:p-7"
            >
              <div>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold leading-snug text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-base font-medium text-[var(--text-secondary)]">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border)] pt-4">
                <span className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {edu.statusOrYear}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
