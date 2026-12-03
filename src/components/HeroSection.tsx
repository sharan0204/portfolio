import { ArrowRight, Download, Mail } from 'lucide-react';
import sharanProfile from '../assets/sharan-profile.jpg';
import { PROFILE } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle analytics-inspired structural background */}
      <div
        aria-hidden="true"
        className="analytics-grid-bg pointer-events-none absolute inset-0 opacity-75"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-56 w-full opacity-[0.08]"
      >
        <path
          d="M0,340 L140,290 L280,310 L420,230 L560,255 L700,175 L840,195 L980,115 L1200,75"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
        />
        <path
          d="M0,370 L180,335 L340,345 L500,295 L660,310 L820,245 L980,220 L1200,165"
          fill="none"
          stroke="var(--text-secondary)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            />
            <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] sm:text-xs">
              {PROFILE.eyebrow}
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
            {PROFILE.heroGreeting}
          </h1>

          <p className="mt-3 text-xl font-semibold tracking-tight text-[var(--accent)] sm:text-2xl">
            {PROFILE.heroTitle}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {PROFILE.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-text)] shadow-[var(--shadow-sm)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="theme-surface inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Get In Touch</span>
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="theme-surface inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="mt-7 flex items-center gap-4">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
              Connect
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-[var(--border-strong)]" />
            <SocialLinks />
          </div>
        </div>

        {/* Right Portrait Frame */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-[360px] sm:max-w-[390px]">
            {/* Restrained offset structural border */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 inset-0 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)]"
            />

            <figure className="theme-surface relative overflow-hidden rounded-2xl border p-2.5 shadow-[var(--shadow-lg)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--bg-surface-subtle)]">
                <img
                  src={sharanProfile}
                  alt="Portrait of Sharan N, aspiring Data Analyst and Data Scientist"
                  width={716}
                  height={1600}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_12%]"
                />
              </div>
              <figcaption className="flex items-center justify-between px-2 pb-1 pt-3 text-xs text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">
                  Sharan N
                </span>
                <span className="font-mono-label">Data &amp; BI · India</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
