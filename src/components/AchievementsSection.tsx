import { Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const ACHIEVEMENT_ICONS = [Users, Trophy];

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="achievements-heading"
          eyebrow="Leadership & Activities"
          title="Achievements"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((achievement, index) => {
            const Icon = ACHIEVEMENT_ICONS[index] ?? Trophy;
            return (
              <div
                key={achievement.id}
                className="theme-surface flex items-start gap-4 rounded-2xl border p-6 shadow-[var(--shadow-sm)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {achievement.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.9375rem]">
                    {achievement.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
