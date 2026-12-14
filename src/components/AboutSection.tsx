import React from 'react';
import {
  ABOUT_PARAGRAPHS,
  CORE_TECH_STACK,
  HIGHLIGHTS,
  HighlightItem,
  SERVICES,
} from '../data/portfolioData';
import {
  AiNeuralIcon,
  DsaTreeIcon,
  LlmRagIcon,
  WebCodeIcon,
} from './Icons';
import { ScrambleText } from './ScrambleText';

interface AboutSectionProps {
  onSelectHighlight: (highlight: HighlightItem) => void;
  onNavigatePortfolio: () => void;
}

interface ServiceCardTheme {
  cardSurface: string;
  spotlightVar: string;
  topSheen: string;
  iconShell: string;
  headingColor: string;
  headingAccentBar: string;
  Icon: React.FC<{ className?: string }>;
}

const SERVICE_THEMES: Record<string, ServiceCardTheme> = {
  'ai-ml': {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] via-[#f6fbf9] to-[#eef7f3] dark:from-[#161c1a] dark:via-[#141716] dark:to-[#101312] border border-emerald-600/20 hover:border-emerald-600/55 dark:border-emerald-400/25 dark:hover:border-emerald-300/65 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_42px_-12px_rgba(16,185,129,0.22)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_20px_44px_-12px_rgba(52,211,153,0.26)]',
    spotlightVar: '[--card-spotlight:rgba(16,185,129,0.14)] dark:[--card-spotlight:rgba(52,211,153,0.2)]',
    topSheen: 'via-emerald-500/50 dark:via-emerald-300/60',
    iconShell:
      'bg-emerald-500/10 border-emerald-600/25 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-400/35 dark:text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.14)] group-hover:border-emerald-500/60 dark:group-hover:border-emerald-300/70',
    headingColor: 'text-emerald-950 group-hover:text-emerald-700 dark:text-emerald-200 dark:group-hover:text-emerald-100',
    headingAccentBar: 'from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300',
    Icon: AiNeuralIcon,
  },
  'llm-rag': {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] via-[#faf8ff] to-[#f3effc] dark:from-[#1b1724] dark:via-[#16141c] dark:to-[#111016] border border-violet-600/20 hover:border-violet-600/55 dark:border-violet-400/25 dark:hover:border-violet-300/65 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_42px_-12px_rgba(139,92,246,0.22)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_20px_44px_-12px_rgba(167,139,250,0.28)]',
    spotlightVar: '[--card-spotlight:rgba(139,92,246,0.14)] dark:[--card-spotlight:rgba(167,139,250,0.2)]',
    topSheen: 'via-violet-500/50 dark:via-violet-300/60',
    iconShell:
      'bg-violet-500/10 border-violet-600/25 text-violet-700 dark:bg-violet-500/15 dark:border-violet-400/35 dark:text-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.14)] group-hover:border-violet-500/60 dark:group-hover:border-violet-300/70',
    headingColor: 'text-violet-950 group-hover:text-violet-700 dark:text-violet-200 dark:group-hover:text-violet-100',
    headingAccentBar: 'from-violet-600 to-fuchsia-500 dark:from-violet-400 dark:to-fuchsia-300',
    Icon: LlmRagIcon,
  },
  'web-development': {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] via-[#fff7f9] to-[#fcedf1] dark:from-[#21161a] dark:via-[#191416] dark:to-[#131011] border border-rose-600/20 hover:border-rose-600/55 dark:border-rose-400/25 dark:hover:border-rose-300/65 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_42px_-12px_rgba(244,63,94,0.2)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_20px_44px_-12px_rgba(251,113,133,0.26)]',
    spotlightVar: '[--card-spotlight:rgba(244,63,94,0.13)] dark:[--card-spotlight:rgba(251,113,133,0.19)]',
    topSheen: 'via-rose-500/50 dark:via-rose-300/60',
    iconShell:
      'bg-rose-500/10 border-rose-600/25 text-rose-700 dark:bg-rose-500/15 dark:border-rose-400/35 dark:text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.14)] group-hover:border-rose-500/60 dark:group-hover:border-rose-300/70',
    headingColor: 'text-rose-950 group-hover:text-rose-700 dark:text-rose-200 dark:group-hover:text-rose-100',
    headingAccentBar: 'from-rose-600 to-pink-500 dark:from-rose-400 dark:to-pink-300',
    Icon: WebCodeIcon,
  },
  'dsa-cs': {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] via-[#fcfaf4] to-[#f7f2e6] dark:from-[#1f1c15] dark:via-[#181612] dark:to-[#12110f] border border-amber-600/20 hover:border-amber-600/55 dark:border-amber-400/25 dark:hover:border-amber-300/65 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_42px_-12px_rgba(245,158,11,0.2)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_20px_44px_-12px_rgba(251,191,36,0.22)]',
    spotlightVar: '[--card-spotlight:rgba(217,119,6,0.13)] dark:[--card-spotlight:rgba(251,191,36,0.17)]',
    topSheen: 'via-amber-500/50 dark:via-amber-300/55',
    iconShell:
      'bg-amber-500/10 border-amber-600/25 text-amber-700 dark:bg-amber-500/15 dark:border-amber-400/35 dark:text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.14)] group-hover:border-amber-500/60 dark:group-hover:border-amber-300/70',
    headingColor: 'text-amber-950 group-hover:text-amber-800 dark:text-amber-200 dark:group-hover:text-amber-100',
    headingAccentBar: 'from-amber-600 to-orange-500 dark:from-amber-400 dark:to-orange-300',
    Icon: DsaTreeIcon,
  },
};

interface HighlightTheme {
  cardSurface: string;
  spotlightVar: string;
  topSheen: string;
  metaColor: string;
  headingColor: string;
  accentBar: string;
  ctaColor: string;
}

const HIGHLIGHT_THEMES: Record<string, HighlightTheme> = {
  'leetcode-350': {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] via-[#f6fbf9] to-[#eef7f3] dark:from-[#161c1a] dark:via-[#141716] dark:to-[#101312] border border-emerald-600/20 hover:border-emerald-600/55 dark:border-emerald-400/25 dark:hover:border-emerald-300/65 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_42px_-12px_rgba(16,185,129,0.22)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_20px_44px_-12px_rgba(52,211,153,0.26)]',
    spotlightVar: '[--card-spotlight:rgba(16,185,129,0.14)] dark:[--card-spotlight:rgba(52,211,153,0.2)]',
    topSheen: 'via-emerald-500/50 dark:via-emerald-300/60',
    metaColor: 'text-emerald-700 dark:text-emerald-300/85',
    headingColor: 'text-emerald-950 group-hover:text-emerald-700 dark:text-emerald-200 dark:group-hover:text-emerald-100',
    accentBar: 'from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300',
    ctaColor: 'text-emerald-700 dark:text-emerald-300',
  },
  'asme-sric': {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] via-[#faf8ff] to-[#f3effc] dark:from-[#1b1724] dark:via-[#16141c] dark:to-[#111016] border border-violet-600/20 hover:border-violet-600/55 dark:border-violet-400/25 dark:hover:border-violet-300/65 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_42px_-12px_rgba(139,92,246,0.22)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_20px_44px_-12px_rgba(167,139,250,0.28)]',
    spotlightVar: '[--card-spotlight:rgba(139,92,246,0.14)] dark:[--card-spotlight:rgba(167,139,250,0.2)]',
    topSheen: 'via-violet-500/50 dark:via-violet-300/60',
    metaColor: 'text-violet-700 dark:text-violet-300/85',
    headingColor: 'text-violet-950 group-hover:text-violet-700 dark:text-violet-200 dark:group-hover:text-violet-100',
    accentBar: 'from-violet-600 to-fuchsia-500 dark:from-violet-400 dark:to-fuchsia-300',
    ctaColor: 'text-violet-700 dark:text-violet-300',
  },
  'viit-cgpa': {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] via-[#fff7f9] to-[#fcedf1] dark:from-[#21161a] dark:via-[#191416] dark:to-[#131011] border border-rose-600/20 hover:border-rose-600/55 dark:border-rose-400/25 dark:hover:border-rose-300/65 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_42px_-12px_rgba(244,63,94,0.2)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_20px_44px_-12px_rgba(251,113,133,0.26)]',
    spotlightVar: '[--card-spotlight:rgba(244,63,94,0.13)] dark:[--card-spotlight:rgba(251,113,133,0.19)]',
    topSheen: 'via-rose-500/50 dark:via-rose-300/60',
    metaColor: 'text-rose-700 dark:text-rose-300/85',
    headingColor: 'text-rose-950 group-hover:text-rose-700 dark:text-rose-200 dark:group-hover:text-rose-100',
    accentBar: 'from-rose-600 to-pink-500 dark:from-rose-400 dark:to-pink-300',
    ctaColor: 'text-rose-700 dark:text-rose-300',
  },
  'ey-microsoft': {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] via-[#fcfaf4] to-[#f7f2e6] dark:from-[#1f1c15] dark:via-[#181612] dark:to-[#12110f] border border-amber-600/20 hover:border-amber-600/55 dark:border-amber-400/25 dark:hover:border-amber-300/65 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_20px_42px_-12px_rgba(245,158,11,0.2)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_20px_44px_-12px_rgba(251,191,36,0.22)]',
    spotlightVar: '[--card-spotlight:rgba(217,119,6,0.13)] dark:[--card-spotlight:rgba(251,191,36,0.17)]',
    topSheen: 'via-amber-500/50 dark:via-amber-300/55',
    metaColor: 'text-amber-700 dark:text-amber-300/85',
    headingColor: 'text-amber-950 group-hover:text-amber-800 dark:text-amber-200 dark:group-hover:text-amber-100',
    accentBar: 'from-amber-600 to-orange-500 dark:from-amber-400 dark:to-orange-300',
    ctaColor: 'text-amber-700 dark:text-amber-300',
  },
};

const STACK_THEMES = [
  {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] to-[#eef7f3] dark:from-[#161c1a] dark:to-[#101312] border border-emerald-600/20 hover:border-emerald-600/55 dark:border-emerald-400/25 dark:hover:border-emerald-300/65 hover:shadow-[0_16px_34px_-12px_rgba(16,185,129,0.22)]',
    spotlightVar: '[--card-spotlight:rgba(16,185,129,0.14)] dark:[--card-spotlight:rgba(52,211,153,0.2)]',
    topSheen: 'via-emerald-500/50 dark:via-emerald-300/55',
    titleColor: 'text-emerald-950 group-hover:text-emerald-700 dark:text-emerald-200 dark:group-hover:text-emerald-100',
    accentBar: 'from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300',
    arrowColor: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] to-[#f3effc] dark:from-[#1b1724] dark:to-[#111016] border border-violet-600/20 hover:border-violet-600/55 dark:border-violet-400/25 dark:hover:border-violet-300/65 hover:shadow-[0_16px_34px_-12px_rgba(139,92,246,0.22)]',
    spotlightVar: '[--card-spotlight:rgba(139,92,246,0.14)] dark:[--card-spotlight:rgba(167,139,250,0.2)]',
    topSheen: 'via-violet-500/50 dark:via-violet-300/55',
    titleColor: 'text-violet-950 group-hover:text-violet-700 dark:text-violet-200 dark:group-hover:text-violet-100',
    accentBar: 'from-violet-600 to-fuchsia-500 dark:from-violet-400 dark:to-fuchsia-300',
    arrowColor: 'text-violet-700 dark:text-violet-300',
  },
  {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] to-[#fcedf1] dark:from-[#21161a] dark:to-[#131011] border border-rose-600/20 hover:border-rose-600/55 dark:border-rose-400/25 dark:hover:border-rose-300/65 hover:shadow-[0_16px_34px_-12px_rgba(244,63,94,0.2)]',
    spotlightVar: '[--card-spotlight:rgba(244,63,94,0.13)] dark:[--card-spotlight:rgba(251,113,133,0.19)]',
    topSheen: 'via-rose-500/50 dark:via-rose-300/55',
    titleColor: 'text-rose-950 group-hover:text-rose-700 dark:text-rose-200 dark:group-hover:text-rose-100',
    accentBar: 'from-rose-600 to-pink-500 dark:from-rose-400 dark:to-pink-300',
    arrowColor: 'text-rose-700 dark:text-rose-300',
  },
  {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] to-[#f7f2e6] dark:from-[#1f1c15] dark:to-[#12110f] border border-amber-600/20 hover:border-amber-600/55 dark:border-amber-400/25 dark:hover:border-amber-300/65 hover:shadow-[0_16px_34px_-12px_rgba(245,158,11,0.2)]',
    spotlightVar: '[--card-spotlight:rgba(217,119,6,0.13)] dark:[--card-spotlight:rgba(251,191,36,0.17)]',
    topSheen: 'via-amber-500/50 dark:via-amber-300/55',
    titleColor: 'text-amber-950 group-hover:text-amber-800 dark:text-amber-200 dark:group-hover:text-amber-100',
    accentBar: 'from-amber-600 to-orange-500 dark:from-amber-400 dark:to-orange-300',
    arrowColor: 'text-amber-700 dark:text-amber-300',
  },
  {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] to-[#eef7f6] dark:from-[#151e1e] dark:to-[#101414] border border-teal-600/20 hover:border-teal-600/55 dark:border-teal-400/25 dark:hover:border-teal-300/65 hover:shadow-[0_16px_34px_-12px_rgba(20,184,166,0.2)]',
    spotlightVar: '[--card-spotlight:rgba(20,184,166,0.14)] dark:[--card-spotlight:rgba(45,212,191,0.19)]',
    topSheen: 'via-teal-500/50 dark:via-teal-300/55',
    titleColor: 'text-teal-950 group-hover:text-teal-700 dark:text-teal-200 dark:group-hover:text-teal-100',
    accentBar: 'from-teal-600 to-emerald-500 dark:from-teal-400 dark:to-emerald-300',
    arrowColor: 'text-teal-700 dark:text-teal-300',
  },
  {
    cardSurface:
      'bg-gradient-to-br from-[#ffffff] to-[#faf0f9] dark:from-[#1e1620] dark:to-[#120f14] border border-fuchsia-600/20 hover:border-fuchsia-600/55 dark:border-fuchsia-400/25 dark:hover:border-fuchsia-300/65 hover:shadow-[0_16px_34px_-12px_rgba(217,70,239,0.2)]',
    spotlightVar: '[--card-spotlight:rgba(217,70,239,0.13)] dark:[--card-spotlight:rgba(232,121,249,0.18)]',
    topSheen: 'via-fuchsia-500/50 dark:via-fuchsia-300/55',
    titleColor: 'text-fuchsia-950 group-hover:text-fuchsia-700 dark:text-fuchsia-200 dark:group-hover:text-fuchsia-100',
    accentBar: 'from-fuchsia-600 to-rose-500 dark:from-fuchsia-400 dark:to-rose-300',
    arrowColor: 'text-fuchsia-700 dark:text-fuchsia-300',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  onSelectHighlight,
  onNavigatePortfolio,
}) => {
  const handleCardMouseMove = <T extends HTMLElement>(
    event: React.MouseEvent<T>
  ) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    const rotateX = (-py * 11).toFixed(2);
    const rotateY = (px * 12).toFixed(2);

    card.style.setProperty('--tilt-x', `${rotateX}deg`);
    card.style.setProperty('--tilt-y', `${rotateY}deg`);
    card.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
    card.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
  };

  const handleCardMouseLeave = <T extends HTMLElement>(
    event: React.MouseEvent<T>
  ) => {
    const card = event.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--spot-x', '50%');
    card.style.setProperty('--spot-y', '50%');
  };

  return (
    <article className="vcard-article vcard-about">
      <header>
        <h2 className="vcard-h2 vcard-article-title">
          <ScrambleText text="About Me" />
        </h2>
      </header>

      <section className="vcard-about-text">
        {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </section>

      <section className="vcard-service">
        <h3 className="vcard-h3 vcard-service-title">
          <ScrambleText text="What I'm Doing" />
        </h3>

        <ul className="vcard-service-list">
          {SERVICES.map((service) => {
            const theme = SERVICE_THEMES[service.id] ?? SERVICE_THEMES['ai-ml'];
            const ServiceIcon = theme.Icon;

            return (
              <li
                key={service.id}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                className={`group vcard-service-tilt-card ${theme.cardSurface} ${theme.spotlightVar}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-8 top-0 h-[1px] z-[1] bg-gradient-to-r from-transparent ${theme.topSheen} to-transparent opacity-45 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div
                  className={`vcard-service-tilt-icon mx-auto sm:mx-0 mb-4 sm:mb-0 sm:mt-0.5 w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 ${theme.iconShell}`}
                >
                  <ServiceIcon className="w-8 h-8" />
                </div>

                <div className="vcard-service-content-box">
                  <h4
                    className={`vcard-service-tilt-heading font-[family-name:var(--ff-display)] text-[19px] sm:text-[20px] font-bold tracking-[-0.015em] ${theme.headingColor}`}
                  >
                    {service.title}
                  </h4>
                  <span
                    aria-hidden="true"
                    className={`block mx-auto sm:mx-0 mt-1.5 mb-2.5 h-[2px] w-9 group-hover:w-20 rounded-full bg-gradient-to-r ${theme.headingAccentBar} transition-all duration-300`}
                  />
                  <p className="text-[14px] sm:text-[15px] font-normal leading-relaxed text-zinc-600 dark:text-zinc-300/90">
                    {service.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="vcard-testimonials">
        <h3 className="vcard-h3 vcard-testimonials-title">
          <ScrambleText text="Highlights" />
        </h3>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {HIGHLIGHTS.map((item) => {
            const theme =
              HIGHLIGHT_THEMES[item.id] ?? HIGHLIGHT_THEMES['leetcode-350'];

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  className={`group vcard-interactive-tilt w-full h-full rounded-[16px] p-6 text-left flex flex-col justify-between ${theme.cardSurface} ${theme.spotlightVar}`}
                  onClick={() => onSelectHighlight(item)}
                  aria-label={`Read highlight: ${item.title}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-8 top-0 h-[1px] z-[1] bg-gradient-to-r from-transparent ${theme.topSheen} to-transparent opacity-45 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div>
                    <div
                      className={`flex items-center gap-2 text-[12px] font-medium tracking-wide mb-2 ${theme.metaColor}`}
                    >
                      <span>{item.subtitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.dateTime}</span>
                    </div>

                    <h4
                      className={`font-[family-name:var(--ff-display)] text-[19px] sm:text-[20px] font-bold tracking-[-0.015em] ${theme.headingColor} transition-colors duration-200`}
                    >
                      {item.title}
                    </h4>

                    <span
                      aria-hidden="true"
                      className={`block mt-1.5 mb-3 h-[2px] w-9 group-hover:w-20 rounded-full bg-gradient-to-r ${theme.accentBar} transition-all duration-300`}
                    />

                    <p className="text-[14px] sm:text-[15px] font-normal leading-relaxed text-zinc-600 dark:text-zinc-300/90 line-clamp-3">
                      {item.text}
                    </p>
                  </div>

                  <div
                    className={`mt-4 pt-1 flex items-center gap-1.5 text-[12px] font-medium ${theme.ctaColor} opacity-85 group-hover:opacity-100 transition-all duration-300`}
                  >
                    <span>Read highlight</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="vcard-clients">
        <h3 className="vcard-h3 vcard-clients-title">
          <ScrambleText text="Core Stack" />
        </h3>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CORE_TECH_STACK.map((item, idx) => {
            const theme = STACK_THEMES[idx % STACK_THEMES.length];

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  className={`group vcard-interactive-tilt w-full h-full rounded-[15px] p-5 text-left shadow-[0_12px_28px_-14px_rgba(15,23,42,0.12)] dark:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.65)] ${theme.cardSurface} ${theme.spotlightVar}`}
                  onClick={onNavigatePortfolio}
                  aria-label={`Explore ${item.name} projects`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-6 top-0 h-[1px] z-[1] bg-gradient-to-r from-transparent ${theme.topSheen} to-transparent opacity-45 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p
                        className={`font-[family-name:var(--ff-display)] text-[16px] font-bold tracking-[-0.01em] ${theme.titleColor} transition-colors whitespace-nowrap`}
                      >
                        {item.name}
                      </p>
                      <span
                        aria-hidden="true"
                        className={`block mt-1.5 mb-2 h-[2px] w-7 group-hover:w-14 rounded-full bg-gradient-to-r ${theme.accentBar} transition-all duration-300`}
                      />
                      <p className="text-[13px] font-normal text-zinc-600 dark:text-zinc-300/80 whitespace-nowrap">
                        {item.focus}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`text-[15px] font-semibold ${theme.arrowColor} opacity-70 group-hover:opacity-100 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
                    >
                      ↗
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </article>
  );
};
