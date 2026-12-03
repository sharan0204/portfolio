import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import starbucksDashboard from '../assets/starbucks-dashboard.webp';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { MarketingDashboardPreview } from './MarketingDashboardPreview';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './SectionHeader';

const PROJECT_LIST: ProjectItem[] = PROJECTS.map((project) =>
  project.id === 'starbucks-sales-insights'
    ? { ...project, image: starbucksDashboard }
    : project
);

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="projects-heading"
          eyebrow="Portfolio"
          title="Selected Projects"
          description="Practical business intelligence and analytics work focused on data preparation, KPI design, and actionable storytelling."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECT_LIST.map((project) => {
            const hasGithub = Boolean(project.githubUrl.trim());
            const hasLiveDemo = Boolean(project.liveDemoUrl.trim());

            return (
              <article
                key={project.id}
                className="theme-surface group flex flex-col overflow-hidden rounded-2xl border shadow-[var(--shadow-sm)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]"
              >
                {/* Project Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-surface-subtle)]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={1536}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.01]">
                      <MarketingDashboardPreview />
                    </div>
                  )}
                </div>

                {/* Editorial Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                      Project {project.number}
                    </span>
                    <span className="font-mono-label text-xs text-[var(--text-secondary)]">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold leading-snug text-[var(--text-primary)]">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.9375rem]">
                    {project.shortDescription}
                  </p>

                  <ul
                    aria-label={`Technologies used in ${project.title}`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-text)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {(hasGithub || hasLiveDemo) && (
                      <div className="flex items-center gap-2">
                        {hasGithub && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} on GitHub`}
                            title="GitHub Repository"
                            className="theme-surface inline-flex h-9 w-9 items-center justify-center rounded-lg border text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                        {hasLiveDemo && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} Live Demo`}
                            title="Live Demo"
                            className="theme-surface inline-flex h-9 w-9 items-center justify-center rounded-lg border text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
