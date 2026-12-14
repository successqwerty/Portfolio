import React, { useEffect, useRef, useState } from 'react';
import {
  FILTER_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { GitHubIcon } from './Icons';
import { ScrambleText } from './ScrambleText';

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface ProjectTheme {
  cardSurface: string;
  topSheen: string;
  categoryColor: string;
  titleColor: string;
  accentBar: string;
  highlightColor: string;
  ctaHoverColor: string;
  githubBtn: string;
  dotActive: string;
}

const PROJECT_THEMES: Record<string, ProjectTheme> = {
  ragfoundry: {
    cardSurface:
      'bg-gradient-to-br from-white via-[#f3fbf7] to-[#e7f6ee] dark:from-[#15211c] dark:via-[#141b18] dark:to-[#0f1513] border-emerald-600/20 hover:border-emerald-500/60 dark:border-emerald-400/25 dark:hover:border-emerald-300/70',
    topSheen: 'via-emerald-500/60 dark:via-emerald-300/70',
    categoryColor: 'text-emerald-700 dark:text-emerald-300',
    titleColor:
      'text-emerald-950 group-hover:text-emerald-700 dark:text-emerald-50 dark:group-hover:text-emerald-200',
    accentBar: 'from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300',
    highlightColor: 'text-emerald-800 dark:text-emerald-300',
    ctaHoverColor: 'group-hover:text-emerald-700 dark:group-hover:text-emerald-300',
    githubBtn:
      'border-emerald-600/20 text-emerald-800 hover:text-emerald-600 hover:border-emerald-600/50 bg-emerald-500/[0.06] dark:border-emerald-400/25 dark:text-emerald-200 dark:hover:text-emerald-100 dark:bg-emerald-400/[0.08]',
    dotActive: 'bg-emerald-600 dark:bg-emerald-400',
  },
  'quant-terminal': {
    cardSurface:
      'bg-gradient-to-br from-white via-[#fdfaf2] to-[#f8f0dc] dark:from-[#221c12] dark:via-[#1a1711] dark:to-[#13110d] border-amber-600/20 hover:border-amber-500/60 dark:border-amber-400/25 dark:hover:border-amber-300/70',
    topSheen: 'via-amber-500/60 dark:via-amber-300/65',
    categoryColor: 'text-amber-700 dark:text-amber-300',
    titleColor:
      'text-amber-950 group-hover:text-amber-700 dark:text-amber-50 dark:group-hover:text-amber-200',
    accentBar: 'from-amber-600 to-orange-500 dark:from-amber-400 dark:to-orange-300',
    highlightColor: 'text-amber-800 dark:text-amber-300',
    ctaHoverColor: 'group-hover:text-amber-700 dark:group-hover:text-amber-300',
    githubBtn:
      'border-amber-600/20 text-amber-800 hover:text-amber-700 hover:border-amber-600/50 bg-amber-500/[0.06] dark:border-amber-400/25 dark:text-amber-200 dark:hover:text-amber-100 dark:bg-amber-400/[0.08]',
    dotActive: 'bg-amber-600 dark:bg-amber-400',
  },
  'credit-churn': {
    cardSurface:
      'bg-gradient-to-br from-white via-[#faf7ff] to-[#efe9fc] dark:from-[#1d1728] dark:via-[#17131f] dark:to-[#110e17] border-violet-600/20 hover:border-violet-500/60 dark:border-violet-400/25 dark:hover:border-violet-300/70',
    topSheen: 'via-violet-500/60 dark:via-violet-300/70',
    categoryColor: 'text-violet-700 dark:text-violet-300',
    titleColor:
      'text-violet-950 group-hover:text-violet-700 dark:text-violet-50 dark:group-hover:text-violet-200',
    accentBar: 'from-violet-600 to-fuchsia-500 dark:from-violet-400 dark:to-fuchsia-300',
    highlightColor: 'text-violet-800 dark:text-violet-300',
    ctaHoverColor: 'group-hover:text-violet-700 dark:group-hover:text-violet-300',
    githubBtn:
      'border-violet-600/20 text-violet-800 hover:text-violet-700 hover:border-violet-600/50 bg-violet-500/[0.06] dark:border-violet-400/25 dark:text-violet-200 dark:hover:text-violet-100 dark:bg-violet-400/[0.08]',
    dotActive: 'bg-violet-600 dark:bg-violet-400',
  },
  'fake-news-nlp': {
    cardSurface:
      'bg-gradient-to-br from-white via-[#fff6f8] to-[#fce8ee] dark:from-[#24161b] dark:via-[#1b1316] dark:to-[#130f10] border-rose-600/20 hover:border-rose-500/60 dark:border-rose-400/25 dark:hover:border-rose-300/70',
    topSheen: 'via-rose-500/60 dark:via-rose-300/70',
    categoryColor: 'text-rose-700 dark:text-rose-300',
    titleColor:
      'text-rose-950 group-hover:text-rose-700 dark:text-rose-50 dark:group-hover:text-rose-200',
    accentBar: 'from-rose-600 to-pink-500 dark:from-rose-400 dark:to-pink-300',
    highlightColor: 'text-rose-800 dark:text-rose-300',
    ctaHoverColor: 'group-hover:text-rose-700 dark:group-hover:text-rose-300',
    githubBtn:
      'border-rose-600/20 text-rose-800 hover:text-rose-700 hover:border-rose-600/50 bg-rose-500/[0.06] dark:border-rose-400/25 dark:text-rose-200 dark:hover:text-rose-100 dark:bg-rose-400/[0.08]',
    dotActive: 'bg-rose-600 dark:bg-rose-400',
  },
  railwaygo: {
    cardSurface:
      'bg-gradient-to-br from-white via-[#f3fbfa] to-[#e4f5f3] dark:from-[#142121] dark:via-[#121919] dark:to-[#0e1414] border-teal-600/20 hover:border-teal-500/60 dark:border-teal-400/25 dark:hover:border-teal-300/70',
    topSheen: 'via-teal-500/60 dark:via-teal-300/70',
    categoryColor: 'text-teal-700 dark:text-teal-300',
    titleColor:
      'text-teal-950 group-hover:text-teal-700 dark:text-teal-50 dark:group-hover:text-teal-200',
    accentBar: 'from-teal-600 to-emerald-500 dark:from-teal-400 dark:to-emerald-300',
    highlightColor: 'text-teal-800 dark:text-teal-300',
    ctaHoverColor: 'group-hover:text-teal-700 dark:group-hover:text-teal-300',
    githubBtn:
      'border-teal-600/20 text-teal-800 hover:text-teal-700 hover:border-teal-600/50 bg-teal-500/[0.06] dark:border-teal-400/25 dark:text-teal-200 dark:hover:text-teal-100 dark:bg-teal-400/[0.08]',
    dotActive: 'bg-teal-600 dark:bg-teal-400',
  },
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [activeIndexFloat, setActiveIndexFloat] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPrefersReducedMotion(media.matches);
    syncMotion();
    media.addEventListener('change', syncMotion);
    return () => media.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    setActiveIndexFloat(0);
  }, [activeCategory]);

  useEffect(() => {
    if (prefersReducedMotion || filteredProjects.length <= 1) {
      setActiveIndexFloat(0);
      return;
    }

    let rafId = 0;

    const updateStackProgress = () => {
      rafId = 0;
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const stickyOffset = 88;
      const scrollable = Math.max(
        1,
        wrapper.offsetHeight - window.innerHeight + stickyOffset
      );
      const raw = (stickyOffset - rect.top) / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setActiveIndexFloat(clamped * (filteredProjects.length - 1));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateStackProgress);
      }
    };

    updateStackProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [filteredProjects.length, prefersReducedMotion]);

  const activeRoundedIndex = Math.min(
    filteredProjects.length - 1,
    Math.max(0, Math.round(activeIndexFloat))
  );

  const jumpToCard = (targetIdx: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper || filteredProjects.length <= 1) return;

    const stickyOffset = 88;
    const scrollable = Math.max(
      1,
      wrapper.offsetHeight - window.innerHeight + stickyOffset
    );
    const ratio = targetIdx / (filteredProjects.length - 1);
    const wrapperTopDoc = window.scrollY + wrapper.getBoundingClientRect().top;
    const destination = wrapperTopDoc - stickyOffset + ratio * scrollable;

    window.scrollTo({
      top: Math.max(0, destination),
      behavior: 'smooth',
    });
  };

  const runwayVh = Math.max(165, filteredProjects.length * 56);

  return (
    <div
      ref={wrapperRef}
      style={
        !prefersReducedMotion && filteredProjects.length > 1
          ? { minHeight: `${runwayVh}vh` }
          : undefined
      }
      className="relative"
    >
      <div className="md:sticky md:top-20 rounded-[24px] border vcard-section-surface px-6 sm:px-10 lg:px-12 py-8 sm:py-10 overflow-hidden">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <h2 className="font-[family-name:var(--ff-script)] text-[38px] sm:text-[46px] font-bold tracking-normal leading-[1.12] text-zinc-950 dark:text-[#f4f2ec]">
              <ScrambleText text="Projects" />
            </h2>
            <p className="mt-1.5 text-[14px] text-zinc-600 dark:text-zinc-400 max-w-xl">
              Scroll to move through the project stack forward or backward, then click any card to inspect architecture and repository links.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-zinc-100/90 dark:bg-white/[0.05] border border-black/5 dark:border-white/[0.08] shrink-0"
            role="tablist"
            aria-label="Filter projects"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-zinc-900 text-white dark:bg-[#f4f2ec] dark:text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Scroll-Driven Stacked Card Deck */}
        {!prefersReducedMotion ? (
          <div className="hidden md:block">
            <div className="relative h-[380px] w-full max-w-[920px] mx-auto select-none">
              {filteredProjects.map((project, idx) => {
                const theme =
                  PROJECT_THEMES[project.id] ?? PROJECT_THEMES.ragfoundry;

                const offset = idx - activeIndexFloat;
                const isReceding = offset <= 0;
                const depth = Math.abs(offset);

                const translateY = isReceding
                  ? -Math.min(depth * 24, 62)
                  : offset <= 1
                  ? offset * 276
                  : 276 + (offset - 1) * 165;

                const scale = isReceding
                  ? Math.max(0.86, 1 - depth * 0.05)
                  : Math.max(0.92, 1 - offset * 0.03);

                const opacity = isReceding
                  ? depth > 2.4
                    ? 0
                    : Math.max(0, 1 - depth * 0.34)
                  : offset > 1.35
                  ? 0
                  : Math.max(0.28, 1 - offset * 0.42);

                const blurPx = isReceding ? Math.min(2.2, depth * 1.1) : 0;
                const zIndex = 20 + idx;
                const isClickable = opacity > 0.2 && offset <= 1.15;

                return (
                  <div
                    key={project.id}
                    style={{
                      transform: `translate3d(0, ${translateY.toFixed(
                        1
                      )}px, 0) scale(${scale.toFixed(4)})`,
                      opacity: Number(opacity.toFixed(3)),
                      filter: blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
                      zIndex,
                      pointerEvents: isClickable ? 'auto' : 'none',
                    }}
                    className="absolute inset-x-0 top-0 origin-top will-change-transform"
                  >
                    <article
                      className={`group relative overflow-hidden rounded-[20px] border p-7 sm:p-8 shadow-[0_20px_46px_rgba(15,23,42,0.1)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.68)] transition-colors duration-200 ${theme.cardSurface}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent ${theme.topSheen} to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                      />

                      <div className="flex items-center justify-between gap-4 mb-3.5">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${theme.categoryColor}`}
                        >
                          {project.categoryLabel}
                        </span>
                        <span className="font-mono text-[12px] tabular-nums text-zinc-500 dark:text-zinc-400">
                          {String(idx + 1).padStart(2, '0')} /{' '}
                          {String(filteredProjects.length).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-4 min-w-0">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left flex-1 min-w-0 group/btn focus-visible:outline-none"
                          aria-label={`Open project details for ${project.title}`}
                        >
                          <h3
                            className={`font-[family-name:var(--ff-display)] text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] transition-colors leading-snug ${theme.titleColor}`}
                          >
                            {project.title}
                          </h3>

                          <span
                            aria-hidden="true"
                            className={`block mt-2 mb-3 h-[2px] w-10 group-hover:w-20 rounded-full bg-gradient-to-r ${theme.accentBar} transition-all duration-300`}
                          />

                          <p className="text-[14px] sm:text-[15px] text-zinc-600 dark:text-zinc-300/90 leading-relaxed line-clamp-2 mb-5">
                            {project.summary}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-zinc-500 dark:text-zinc-400 mb-5">
                            {project.technologies.slice(0, 5).map((tech, tIdx) => (
                              <React.Fragment key={tech}>
                                {tIdx > 0 && <span aria-hidden="true">·</span>}
                                <span>{tech}</span>
                              </React.Fragment>
                            ))}
                          </div>

                          <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-4 text-[13px] min-w-0">
                            <span
                              className={`${theme.highlightColor} font-medium truncate min-w-0 flex-1`}
                            >
                              {project.highlights[0] ?? project.subtitle}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-white ${theme.ctaHoverColor} shrink-0 whitespace-nowrap`}
                            >
                              <span>Open project</span>
                              <span
                                aria-hidden="true"
                                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              >
                                ↗
                              </span>
                            </span>
                          </div>
                        </button>

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} on GitHub`}
                          title="View GitHub repository"
                          className={`mt-1 p-2.5 rounded-xl border transition-colors shrink-0 ${theme.githubBtn}`}
                        >
                          <GitHubIcon className="w-4 h-4" />
                        </a>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            {/* Stack Position Indicator */}
            {filteredProjects.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-2">
                {filteredProjects.map((project, idx) => {
                  const isActive = idx === activeRoundedIndex;
                  const theme =
                    PROJECT_THEMES[project.id] ?? PROJECT_THEMES.ragfoundry;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => jumpToCard(idx)}
                      aria-label={`Jump to ${project.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? `w-8 ${theme.dotActive}`
                          : 'w-2.5 bg-zinc-300 hover:bg-zinc-400 dark:bg-white/20 dark:hover:bg-white/40'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        ) : null}

        {/* Mobile / Reduced Motion Clean Card Stack */}
        <div className={prefersReducedMotion ? 'block space-y-4' : 'md:hidden space-y-4'}>
          {filteredProjects.map((project, idx) => {
            const theme =
              PROJECT_THEMES[project.id] ?? PROJECT_THEMES.ragfoundry;

            return (
              <article
                key={project.id}
                className={`group overflow-hidden rounded-[18px] border p-5 transition-colors duration-200 ${theme.cardSurface}`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${theme.categoryColor}`}
                  >
                    {project.categoryLabel}
                  </span>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                      {String(idx + 1).padStart(2, '0')} /{' '}
                      {String(filteredProjects.length).padStart(2, '0')}
                    </span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      title="View GitHub repository"
                      className={`p-1.5 rounded-lg border transition-colors ${theme.githubBtn}`}
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full min-w-0 text-left"
                >
                  <h3
                    className={`font-[family-name:var(--ff-display)] text-[19px] font-bold mb-1.5 transition-colors ${theme.titleColor}`}
                  >
                    {project.title}
                  </h3>
                  <p className="text-[13.5px] text-zinc-600 dark:text-zinc-300/90 leading-relaxed mb-3">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-zinc-500 dark:text-zinc-400 mb-3">
                    {project.technologies.slice(0, 4).map((tech, tIdx) => (
                      <React.Fragment key={tech}>
                        {tIdx > 0 && <span aria-hidden="true">·</span>}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold ${theme.highlightColor}`}
                  >
                    <span>Open project</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
