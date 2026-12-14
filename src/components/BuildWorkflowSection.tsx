import React, { useEffect, useRef, useState } from 'react';
import { ScrambleText } from './ScrambleText';

interface BuildWorkflowSectionProps {
  onNavigateProjects: () => void;
}

interface WorkflowStep {
  num: string;
  label: string;
  description: string;
  threshold: number;
  positionClass: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    num: '1',
    label: 'Define',
    description: 'Understand the problem, dataset, users, and core scope.',
    threshold: 0,
    positionClass: 'left-[10%] top-[25.6%]',
  },
  {
    num: '2',
    label: 'Design',
    description: 'Plan the model pipeline, API architecture, and interface.',
    threshold: 0.22,
    positionClass: 'left-[30%] top-[74.4%]',
  },
  {
    num: '3',
    label: 'Build',
    description: 'Implement ML models, FastAPI services, and React UI cleanly.',
    threshold: 0.47,
    positionClass: 'left-[50%] top-[25.6%]',
  },
  {
    num: '4',
    label: 'Review',
    description: 'Evaluate metrics, test edge cases, debug, and refine code.',
    threshold: 0.72,
    positionClass: 'left-[70%] top-[74.4%]',
  },
  {
    num: '5',
    label: 'Launch',
    description: 'Containerize, deploy live builds, and verify performance.',
    threshold: 0.94,
    positionClass: 'left-[90%] top-[25.6%]',
  },
];

const WORKFLOW_STACK = [
  { name: 'Python & FastAPI', note: 'CORE BACKEND' },
  { name: 'PyTorch & Keras', note: 'DEEP LEARNING' },
  { name: 'LLMs · RAG · FAISS', note: 'GEN AI SYSTEMS' },
  { name: 'React & JavaScript', note: 'FRONTEND UI' },
  { name: 'Docker & Git', note: 'SHIP & DEPLOY' },
];

const WAVE_PATH =
  'M 100 82 C 190 82, 210 238, 300 238 C 390 238, 410 82, 500 82 C 590 82, 610 238, 700 238 C 790 238, 810 82, 900 82';

export const BuildWorkflowSection: React.FC<BuildWorkflowSectionProps> = ({
  onNavigateProjects,
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const activePathRef = useRef<SVGPathElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [dotPos, setDotPos] = useState<{ x: number; y: number }>({ x: 100, y: 82 });

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setProgress(1);
      setDotPos({ x: 900, y: 82 });
      return;
    }

    let rafId = 0;

    const updateScrollProgress = () => {
      rafId = 0;
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const stickyOffset = 88;
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight + stickyOffset);
      const raw = (stickyOffset - rect.top) / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));

      setProgress(clamped);

      const pathEl = activePathRef.current;
      if (pathEl) {
        const total = pathEl.getTotalLength();
        const pt = pathEl.getPointAtLength(clamped * total);
        setDotPos({ x: pt.x, y: pt.y });
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScrollProgress);
      }
    };

    updateScrollProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const strokeOffset = Number((100 - progress * 100).toFixed(2));

  return (
    <div ref={wrapperRef} className="relative lg:min-h-[195vh]">
      <div className="lg:sticky lg:top-20 relative rounded-[28px] border vcard-section-surface overflow-hidden">
        {/* Organic Curved Top Wave Mask matching the page Light / Dark background */}
        <div className="w-full overflow-hidden leading-none pointer-events-none select-none">
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="block w-full h-12 sm:h-16 md:h-20 text-[#faf9f6] dark:text-[#0c0d0d] transition-colors duration-300"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,36 C260,96 540,-8 820,40 C1080,86 1280,20 1440,52 L1440,0 L0,0 Z"
            />
          </svg>
        </div>

        <div className="px-6 sm:px-10 lg:px-14 pt-4 pb-10 sm:pb-12">
          {/* Eyebrow + Two-Line Editorial Heading */}
          <div className="relative z-10 mb-8 lg:mb-6">
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="w-2 h-2 rounded-full bg-[#65a30d] dark:bg-[#84cc16] shadow-[0_0_8px_rgba(101,163,13,0.55)] dark:shadow-[0_0_8px_rgba(132,204,22,0.7)]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-600 dark:text-[#d6d3cb]/80">
                How I Build
              </span>
            </div>

            <h2 className="font-[family-name:var(--ff-script)] text-[36px] sm:text-[46px] lg:text-[54px] xl:text-[60px] font-bold tracking-normal leading-[1.1] text-zinc-950 dark:text-[#f5f2eb]">
              <ScrambleText text={'AI-assisted builds. Hands-on\ncoding.'} />
            </h2>
          </div>

          {/* Desktop Sinusoidal Wave + Alternating Cards */}
          <div className="relative z-10 hidden lg:block w-full h-[320px] mb-6 select-none">
            <svg
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              className="w-full h-full block overflow-visible"
              aria-hidden="true"
            >
              {/* Base Wave Track */}
              <path
                d={WAVE_PATH}
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                className="text-zinc-900/15 dark:text-white/15"
              />

              {/* Illuminated Scroll-Progress Wave */}
              <path
                ref={activePathRef}
                d={WAVE_PATH}
                pathLength={100}
                fill="none"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray="100"
                strokeDashoffset={strokeOffset}
                className="stroke-[#65a30d] dark:stroke-[#84cc16] drop-shadow-[0_0_8px_rgba(101,163,13,0.38)] dark:drop-shadow-[0_0_8px_rgba(132,204,22,0.5)]"
              />

              {/* Glowing Path Head Dot */}
              <circle
                cx={dotPos.x}
                cy={dotPos.y}
                r="7"
                strokeWidth="3"
                className="fill-white dark:fill-[#f7fee7] stroke-[#65a30d] dark:stroke-[#84cc16] drop-shadow-[0_0_10px_rgba(101,163,13,0.7)] dark:drop-shadow-[0_0_10px_rgba(132,204,22,0.85)]"
              />
            </svg>

            {WORKFLOW_STEPS.map((step) => {
              const isUnlocked = progress >= step.threshold;
              return (
                <div
                  key={step.num}
                  className={`absolute ${step.positionClass} -translate-x-1/2 -translate-y-1/2 w-[184px] rounded-[16px] px-4 py-3.5 text-center transition-all duration-300 ${
                    isUnlocked
                      ? 'bg-[#111312] text-[#f5f2eb] border border-[#111312] opacity-100 scale-100 shadow-[0_14px_34px_rgba(0,0,0,0.24)] dark:bg-[#f8f7f3] dark:text-[#141615] dark:border-white dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
                      : 'bg-zinc-900/[0.08] text-zinc-600 border border-black/15 opacity-55 scale-95 dark:bg-white/[0.05] dark:text-white/35 dark:border-white/10 dark:opacity-35'
                  }`}
                >
                  <p
                    className={`text-[13px] font-bold mb-1 ${
                      isUnlocked ? 'text-white dark:text-[#141615]' : 'text-zinc-600 dark:text-white/40'
                    }`}
                  >
                    {step.num} · {step.label}
                  </p>
                  <p
                    className={`text-[10.5px] uppercase tracking-[0.06em] leading-[1.45] font-medium ${
                      isUnlocked ? 'text-zinc-300 dark:text-[#475569]' : 'text-zinc-500 dark:text-white/35'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet Vertical Timeline Path */}
          <div className="relative z-10 lg:hidden pl-7 space-y-4 mb-8">
            <div className="absolute left-2.5 top-3 bottom-3 w-[3px] rounded-full bg-zinc-900/10 dark:bg-white/10 overflow-hidden">
              <div
                className="w-full h-full origin-top bg-[#65a30d] dark:bg-[#84cc16] rounded-full transition-transform duration-150"
                style={{ transform: `scaleY(${progress})` }}
              />
            </div>

            {WORKFLOW_STEPS.map((step) => {
              const isUnlocked = progress >= step.threshold;
              return (
                <div
                  key={step.num}
                  className={`relative rounded-[14px] px-4 py-3.5 transition-all duration-300 ${
                    isUnlocked
                      ? 'bg-[#111312] text-[#f5f2eb] border border-[#111312] opacity-100 shadow-[0_12px_28px_rgba(0,0,0,0.22)] dark:bg-[#f8f7f3] dark:text-[#141615] dark:border-white dark:shadow-lg'
                      : 'bg-zinc-900/[0.08] text-zinc-600 border border-black/15 opacity-60 dark:bg-white/[0.05] dark:text-white/50 dark:border-white/10 dark:opacity-50'
                  }`}
                >
                  <span
                    className={`absolute -left-[22px] top-5 w-3 h-3 rounded-full border-2 ${
                      isUnlocked
                        ? 'bg-[#65a30d] dark:bg-[#84cc16] border-white dark:border-[#f7fee7] shadow-[0_0_8px_#65a30d] dark:shadow-[0_0_8px_#84cc16]'
                        : 'bg-zinc-200 border-zinc-400 dark:bg-[#262928] dark:border-white/25'
                    }`}
                    aria-hidden="true"
                  />
                  <p className={`text-[14px] font-bold mb-0.5 ${isUnlocked ? 'text-white dark:text-[#141615]' : ''}`}>
                    {step.num} · {step.label}
                  </p>
                  <p
                    className={`text-[11px] uppercase tracking-[0.05em] leading-[1.45] ${
                      isUnlocked ? 'text-zinc-300 dark:text-[#475569]' : 'text-zinc-500 dark:text-white/45'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Stack Badges & CTA Button */}
          <div className="relative z-10 border-t border-black/10 dark:border-white/10 pt-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {WORKFLOW_STACK.map((item) => (
                <div
                  key={item.name}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] border border-black/10 bg-white/80 text-[12px] hover:border-black/25 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/25 transition-colors"
                >
                  <span className="font-semibold text-zinc-950 dark:text-[#f5f2eb]">{item.name}</span>
                  <span aria-hidden="true" className="text-zinc-400 dark:text-white/40">
                    ·
                  </span>
                  <span className="text-[10px] tracking-[0.1em] text-zinc-500 dark:text-[#a8a29e]">
                    {item.note}
                  </span>
                </div>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={onNavigateProjects}
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#84cc16] hover:bg-[#9ae024] text-[#141615] text-[13px] font-bold transition-colors shadow-[0_8px_24px_rgba(101,163,13,0.24)] dark:shadow-[0_8px_24px_rgba(132,204,22,0.28)]"
              >
                <span>5+ projects</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
