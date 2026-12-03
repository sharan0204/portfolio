import { BarChart3, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_CARDS, ABOUT_PARAGRAPHS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CARD_ICONS = [GraduationCap, BarChart3, Briefcase, MapPin];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-heading"
          eyebrow="Background"
          title="About Me"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem] lg:col-span-7">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {ABOUT_CARDS.map((card, index) => {
              const Icon = CARD_ICONS[index] ?? GraduationCap;
              return (
                <div
                  key={card.value}
                  className="theme-surface rounded-xl border p-5 shadow-[var(--shadow-sm)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]"
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                    {card.label}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                    {card.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
