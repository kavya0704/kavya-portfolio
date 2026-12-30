import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { GithubIcon } from './ui/SocialIcons';
import { portfolioData } from '../data/portfolio';
import WireCard from './WireCard';

function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080607]">
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          loading="lazy"
          className="w-full h-full object-contain bg-[#080607]"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#080607]/90 border border-crimson/55 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
          {project.metricLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0607] p-6 sm:p-8 flex flex-col justify-between">
      <div
        className="pointer-events-none absolute -bottom-12 -right-12 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.28),transparent_68%)]"
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-crimson-coral">
        <span>{project.metricLabel}</span>
        <span>{project.number} / 03</span>
      </div>
      <div className="relative z-10">
        <p className="font-display text-3xl sm:text-5xl uppercase tracking-wide text-ink leading-[0.94]">
          {project.title}
        </p>
        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] text-muted mt-2">
          {project.coverAccent}
        </p>
      </div>
    </div>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const [active, setActive] = useState(0);
  const count = projects.length;

  const prev = () => setActive((i) => (i - 1 + count) % count);
  const next = () => setActive((i) => (i + 1) % count);

  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-[#080607] border-t border-white/10 overflow-hidden"
    >
      {/* Ambient red glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.18),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="editorial-container relative z-10 space-y-12">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-6xl sm:text-7xl md:text-[5.5rem] uppercase leading-[0.88] tracking-wide text-crimson-coral drop-shadow-[0_0_24px_rgba(239,68,68,0.28)]">
            BUILT<span className="text-ink">.</span>
          </h2>
          <div className="flex items-center gap-4">
            <p className="text-xs sm:text-sm text-muted max-w-xs hidden sm:block">
              Click any side card or use arrows to rotate projects.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous project"
                className="w-10 h-10 rounded-full border border-white/15 bg-[#140c0e] hover:border-crimson hover:bg-crimson/15 text-ink flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next project"
                className="w-10 h-10 rounded-full border border-white/15 bg-[#140c0e] hover:border-crimson hover:bg-crimson/15 text-ink flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 3D Perspective Fan Carousel (matching video 00:16–00:18) */}
        <div
          className="relative h-[400px] sm:h-[450px] md:h-[470px] flex items-center justify-center"
          style={{ perspective: '1300px' }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects carousel"
        >
          {projects.map((project, idx) => {
            const offset = getOffset(idx);
            const isActive = offset === 0;
            const translateX = offset * 58; // percentage offset
            const rotateY = offset * -22;
            const scale = isActive ? 1 : 0.78;
            const opacity = isActive ? 1 : 0.34;
            const zIndex = isActive ? 30 : 10;

            return (
              <div
                key={project.id}
                onClick={() => !isActive && setActive(idx)}
                style={{
                  transform: `translateX(${translateX}%) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  filter: isActive ? 'none' : 'brightness(0.75)',
                  transition:
                    'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease, filter 0.5s ease'
                }}
                className={`absolute w-[90%] sm:w-[70%] md:w-[60%] max-w-[600px] rounded-xl overflow-hidden border bg-[#140c0e] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.95)] ${
                  isActive
                    ? 'border-crimson/70 shadow-[0_30px_80px_-20px_rgba(220,38,38,0.48)]'
                    : 'border-white/10 cursor-pointer hover:opacity-70'
                }`}
              >
                <div className="bg-[#0b0607]">
                  <ProjectVisual project={project} />
                </div>
                <div className="p-5 sm:p-6 border-t border-white/10 bg-[#140c0e] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-crimson-coral">
                      {project.number} · {project.category}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-ink leading-none">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs px-3.5 py-2 min-h-[38px]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="w-9 h-9 rounded border border-white/15 bg-[#0b0607] hover:border-crimson text-ink flex items-center justify-center transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dot selectors */}
        <div className="flex justify-center gap-2 -mt-4">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Show ${p.title}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === active
                  ? 'w-8 bg-crimson-bright'
                  : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Full Project Specs Strip (matching video 00:20) */}
        <div className="pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <WireCard
              key={`grid-${project.id}`}
              delay={idx * 90}
              className="rounded-xl border border-white/10 hover:border-crimson/55 bg-[#120b0c] p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-4">
                <div>
                  <span className="font-display text-5xl sm:text-6xl leading-none text-crimson-coral block">
                    {project.shortMetric}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-dim mt-1 block">
                    {project.metricLabel}
                  </span>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-white/10">
                  <h3 className="text-lg font-bold text-ink">{project.title}</h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded border border-white/10 bg-[#080607] font-mono text-[10px] text-ink/85"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-[11px] px-3 py-1.5 min-h-[36px]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-[11px] px-3 py-1.5 min-h-[36px]"
                >
                  <GithubIcon className="w-3 h-3" />
                  <span>GitHub</span>
                </a>
                {project.caseStudyUrl && (
                  <Link
                    href={project.caseStudyUrl}
                    className="inline-flex items-center gap-1 px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted hover:text-ink transition-colors"
                  >
                    <BookOpen className="w-3 h-3 text-crimson-coral" aria-hidden="true" />
                    <span>Details</span>
                  </Link>
                )}
              </div>
            </WireCard>
          ))}
        </div>
      </div>
    </section>
  );
}
