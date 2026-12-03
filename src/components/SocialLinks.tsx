import { Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface SocialLinksProps {
  variant?: 'icon' | 'button';
  className?: string;
}

export function SocialLinks({ variant = 'icon', className = '' }: SocialLinksProps) {
  const hasGithub = Boolean(PROFILE.social.github.trim());

  if (variant === 'button') {
    return (
      <div className={`flex flex-wrap items-center gap-3 ${className}`}>
        <a
          href={PROFILE.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="theme-surface inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>

        {hasGithub ? (
          <a
            href={PROFILE.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="theme-surface inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        ) : (
          <span
            className="theme-surface inline-flex cursor-not-allowed items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] opacity-75"
            title="GitHub URL can be configured in src/data/portfolioData.ts"
            aria-label="GitHub profile (URL not yet configured)"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <a
        href={PROFILE.social.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Sharan N on LinkedIn"
        title="LinkedIn"
        className="theme-surface inline-flex h-10 w-10 items-center justify-center rounded-lg border text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
      </a>

      {hasGithub ? (
        <a
          href={PROFILE.social.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Sharan N on GitHub"
          title="GitHub"
          className="theme-surface inline-flex h-10 w-10 items-center justify-center rounded-lg border text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Github className="h-[18px] w-[18px]" aria-hidden="true" />
        </a>
      ) : (
        <span
          aria-label="GitHub profile (URL not yet configured)"
          title="GitHub URL can be configured in src/data/portfolioData.ts"
          className="theme-surface inline-flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-lg border text-[var(--text-secondary)] opacity-70"
        >
          <Github className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
      )}
    </div>
  );
}
