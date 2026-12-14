import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { ScrambleText } from './ScrambleText';

const TECH_STACK_ITEMS = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'LLMs & RAG',
  'FastAPI',
  'React.js',
  'JavaScript',
  'Pandas / NumPy',
  'Scikit-learn',
  'PostgreSQL',
  'MongoDB',
  'Docker',
  'Git / GitHub',
];

export const TechStackSection: React.FC = () => {
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [itemStyles, setItemStyles] = useState<number[]>(() =>
    TECH_STACK_ITEMS.map(() => 0.85)
  );

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setItemStyles(TECH_STACK_ITEMS.map(() => 1));
      return;
    }

    let rafId = 0;

    const updateFocus = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const center = vh * 0.5;
      const maxDist = vh * 0.48;

      const nextOpacities = itemRefs.current.map((el) => {
        if (!el) return 0.45;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(elCenter - center);
        const norm = Math.min(1, dist / maxDist);
        return Number((1 - norm * 0.72).toFixed(3));
      });

      setItemStyles(nextOpacities);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFocus);
      }
    };

    updateFocus();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="relative rounded-[24px] border vcard-section-surface px-6 sm:px-10 lg:px-14 py-12 sm:py-16 overflow-x-clip">
      {/* Subtle architectural mesh backdrop */}
      <svg
        viewBox="0 0 800 420"
        className="pointer-events-none absolute right-0 bottom-0 w-[620px] max-w-full h-auto opacity-[0.08] dark:opacity-[0.07] text-zinc-700 dark:text-emerald-300"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 320 Q160 220 320 270 T640 210 T820 140 M0 350 Q180 250 340 300 T660 240 T820 180 M0 380 Q200 280 360 330 T680 270 T820 220 M80 410 Q240 180 420 240 T780 120"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M120 420 L220 250 L360 285 L490 215 L630 235 L770 140 M220 250 L310 210 L440 260 L580 190 L720 195"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Top Subtle Label Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4 mb-10 sm:mb-14">
        <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
          Tech Stack
        </span>
        <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-400">
          AI · ML · Web
        </span>
      </div>

      {/* Sticky Left + Scrolling Right Stack */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:py-8">
          <h2 className="font-[family-name:var(--ff-script)] text-[42px] sm:text-[50px] lg:text-[58px] font-bold text-zinc-950 dark:text-[#f4f2ec] tracking-normal leading-[1.1] mb-5">
            <ScrambleText text={'Technical\ntoolkit.'} />
          </h2>

          <p className="text-[15px] sm:text-[16px] font-light leading-[1.7] text-zinc-600 dark:text-zinc-300/85 mb-8 max-w-[440px]">
            A growing arsenal focused on AI, Machine Learning, LLMs &amp; RAG, and
            full-stack web development — Python, PyTorch, TensorFlow, FastAPI,
            React.js, and data engineering. Learn by building; every project is an
            opportunity to grow.
          </p>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 px-6 py-3.5 rounded-[4px] border border-zinc-900/25 dark:border-white/25 bg-zinc-900/[0.03] dark:bg-white/[0.02] hover:border-emerald-600 dark:hover:border-emerald-400 hover:bg-emerald-600/10 dark:hover:bg-emerald-400/10 text-[12px] font-semibold uppercase tracking-[0.22em] text-zinc-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-300 transition-all duration-200"
          >
            <span>View GitHub</span>
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
        </div>

        <div className="lg:col-span-7 py-4 sm:py-10">
          <ul className="space-y-4 sm:space-y-5">
            {TECH_STACK_ITEMS.map((item, idx) => {
              const opacity = itemStyles[idx] ?? 0.85;
              const isFocal = opacity > 0.78;
              return (
                <li
                  key={item}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  style={{ opacity }}
                  className={`font-[family-name:var(--ff-display)] text-[34px] sm:text-[48px] lg:text-[58px] font-bold tracking-[-0.025em] leading-[1.08] transition-[color,transform] duration-200 ${
                    isFocal
                      ? 'text-zinc-950 dark:text-[#f4f2ec]'
                      : 'text-zinc-400 dark:text-zinc-500'
                  }`}
                >
                  {item}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
