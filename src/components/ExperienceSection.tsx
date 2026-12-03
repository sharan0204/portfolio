import { Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          eyebrow="Experience"
          title="Work Experience & Internships"
        />

        <ol className="relative space-y-8 border-l border-[var(--border-strong)] pl-6 sm:pl-8">
          {EXPERIENCES.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-page)] sm:-left-[39px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </span>

              <div className="theme-surface rounded-2xl border p-6 shadow-[var(--shadow-sm)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)] sm:p-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <span className="font-mono-label inline-block rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--accent)]">
                      {item.type}
                    </span>
                    <h3 className="mt-2.5 text-xl font-bold text-[var(--text-primary)]">
                      {item.role} – {item.organization}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-1 text-sm text-[var(--text-secondary)] sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                      <Calendar className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 grid gap-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.9375rem]">
                  {item.responsibilities.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
