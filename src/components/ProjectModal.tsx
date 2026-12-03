import { useEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { MarketingDashboardPreview } from './MarketingDashboardPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  if (!project) return null;

  const hasGithub = Boolean(project.githubUrl.trim());
  const hasLiveDemo = Boolean(project.liveDemoUrl.trim());

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="project-modal-title"
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-[var(--shadow-lg)] backdrop:bg-slate-950/60 backdrop:backdrop-blur-xs"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-surface)] px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="font-mono-label rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]">
            Project {project.number}
          </span>
          <span className="font-mono-label text-xs text-[var(--text-secondary)]">
            {project.year}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="theme-surface inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="p-6 sm:p-8">
        <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface-subtle)]">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-auto w-full object-contain"
            />
          ) : (
            <div className="aspect-[16/9] w-full">
              <MarketingDashboardPreview />
            </div>
          )}
        </div>

        <h3
          id="project-modal-title"
          className="mt-6 text-2xl font-bold text-[var(--text-primary)]"
        >
          {project.title}
        </h3>

        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {project.shortDescription}
        </p>

        <div className="mt-6">
          <h4 className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Key Scope &amp; Deliverables
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
            {project.highlights.map((point) => (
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

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border)] bg-[var(--bg-surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {(hasGithub || hasLiveDemo) && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border)] pt-5">
            {hasLiveDemo && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-text)] hover:bg-[var(--accent-hover)]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-surface inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Source Repository</span>
              </a>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
}
