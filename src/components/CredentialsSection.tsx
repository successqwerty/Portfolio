import React from 'react';
import { CREDENTIALS, CredentialItem } from '../data/portfolioData';
import { CredentialBanner } from './ProjectThumbnail';
import { ScrambleText } from './ScrambleText';

interface CredentialsSectionProps {
  onSelectCredential: (credential: CredentialItem) => void;
}

interface CredentialTheme {
  cardSurface: string;
  spotlightVar: string;
  topSheen: string;
  metaColor: string;
  titleColor: string;
  accentBar: string;
  ctaColor: string;
}

const CREDENTIAL_THEMES: Record<string, CredentialTheme> = {
  'cert-ey-ms': {
    cardSurface:
      'bg-gradient-to-br from-white via-[#f6fbf9] to-[#edf7f2] dark:from-[#151e1a] dark:via-[#131816] dark:to-[#101312] border border-emerald-600/20 hover:border-emerald-500/60 dark:border-emerald-400/25 dark:hover:border-emerald-300/70 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_46px_-12px_rgba(16,185,129,0.22)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_22px_48px_-12px_rgba(52,211,153,0.26)]',
    spotlightVar:
      '[--card-spotlight:rgba(16,185,129,0.14)] dark:[--card-spotlight:rgba(52,211,153,0.2)]',
    topSheen: 'via-emerald-500/55 dark:via-emerald-300/65',
    metaColor: 'text-emerald-700 dark:text-emerald-300',
    titleColor:
      'text-emerald-950 group-hover:text-emerald-700 dark:text-emerald-100 dark:group-hover:text-emerald-200',
    accentBar: 'from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300',
    ctaColor: 'text-emerald-700 dark:text-emerald-300',
  },
  'cert-coursera': {
    cardSurface:
      'bg-gradient-to-br from-white via-[#f9f7ff] to-[#f1ecfc] dark:from-[#1b1625] dark:via-[#16131d] dark:to-[#110f16] border border-violet-600/20 hover:border-violet-500/60 dark:border-violet-400/25 dark:hover:border-violet-300/70 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_46px_-12px_rgba(139,92,246,0.22)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_22px_48px_-12px_rgba(167,139,250,0.26)]',
    spotlightVar:
      '[--card-spotlight:rgba(139,92,246,0.14)] dark:[--card-spotlight:rgba(167,139,250,0.2)]',
    topSheen: 'via-violet-500/55 dark:via-violet-300/65',
    metaColor: 'text-violet-700 dark:text-violet-300',
    titleColor:
      'text-violet-950 group-hover:text-violet-700 dark:text-violet-100 dark:group-hover:text-violet-200',
    accentBar: 'from-violet-600 to-fuchsia-500 dark:from-violet-400 dark:to-fuchsia-300',
    ctaColor: 'text-violet-700 dark:text-violet-300',
  },
  'cert-nptel': {
    cardSurface:
      'bg-gradient-to-br from-white via-[#fff7f9] to-[#fcedf1] dark:from-[#221519] dark:via-[#191315] dark:to-[#120f10] border border-rose-600/20 hover:border-rose-500/60 dark:border-rose-400/25 dark:hover:border-rose-300/70 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_46px_-12px_rgba(244,63,94,0.2)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_22px_48px_-12px_rgba(251,113,133,0.24)]',
    spotlightVar:
      '[--card-spotlight:rgba(244,63,94,0.13)] dark:[--card-spotlight:rgba(251,113,133,0.19)]',
    topSheen: 'via-rose-500/55 dark:via-rose-300/65',
    metaColor: 'text-rose-700 dark:text-rose-300',
    titleColor:
      'text-rose-950 group-hover:text-rose-700 dark:text-rose-100 dark:group-hover:text-rose-200',
    accentBar: 'from-rose-600 to-pink-500 dark:from-rose-400 dark:to-pink-300',
    ctaColor: 'text-rose-700 dark:text-rose-300',
  },
  'cert-cisco': {
    cardSurface:
      'bg-gradient-to-br from-white via-[#fcfaf3] to-[#f7f0df] dark:from-[#201c13] dark:via-[#181611] dark:to-[#12100d] border border-amber-600/20 hover:border-amber-500/60 dark:border-amber-400/25 dark:hover:border-amber-300/70 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_46px_-12px_rgba(245,158,11,0.2)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_22px_48px_-12px_rgba(251,191,36,0.22)]',
    spotlightVar:
      '[--card-spotlight:rgba(217,119,6,0.13)] dark:[--card-spotlight:rgba(251,191,36,0.18)]',
    topSheen: 'via-amber-500/55 dark:via-amber-300/60',
    metaColor: 'text-amber-700 dark:text-amber-300',
    titleColor:
      'text-amber-950 group-hover:text-amber-800 dark:text-amber-100 dark:group-hover:text-amber-200',
    accentBar: 'from-amber-600 to-orange-500 dark:from-amber-400 dark:to-orange-300',
    ctaColor: 'text-amber-700 dark:text-amber-300',
  },
  'cert-sololearn': {
    cardSurface:
      'bg-gradient-to-br from-white via-[#f3fbfa] to-[#e7f6f4] dark:from-[#131e1e] dark:via-[#121818] dark:to-[#0f1313] border border-teal-600/20 hover:border-teal-500/60 dark:border-teal-400/25 dark:hover:border-teal-300/70 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_46px_-12px_rgba(20,184,166,0.2)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_22px_48px_-12px_rgba(45,212,191,0.24)]',
    spotlightVar:
      '[--card-spotlight:rgba(20,184,166,0.14)] dark:[--card-spotlight:rgba(45,212,191,0.19)]',
    topSheen: 'via-teal-500/55 dark:via-teal-300/65',
    metaColor: 'text-teal-700 dark:text-teal-300',
    titleColor:
      'text-teal-950 group-hover:text-teal-700 dark:text-teal-100 dark:group-hover:text-teal-200',
    accentBar: 'from-teal-600 to-emerald-500 dark:from-teal-400 dark:to-emerald-300',
    ctaColor: 'text-teal-700 dark:text-teal-300',
  },
  'ach-leetcode-asme': {
    cardSurface:
      'bg-gradient-to-br from-white via-[#fcf6fb] to-[#f7eaf5] dark:from-[#211623] dark:via-[#18121a] dark:to-[#120e13] border border-fuchsia-600/20 hover:border-fuchsia-500/60 dark:border-fuchsia-400/25 dark:hover:border-fuchsia-300/70 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_46px_-12px_rgba(217,70,239,0.2)] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.65)] dark:hover:shadow-[0_22px_48px_-12px_rgba(232,121,249,0.24)]',
    spotlightVar:
      '[--card-spotlight:rgba(217,70,239,0.13)] dark:[--card-spotlight:rgba(232,121,249,0.18)]',
    topSheen: 'via-fuchsia-500/55 dark:via-fuchsia-300/65',
    metaColor: 'text-fuchsia-700 dark:text-fuchsia-300',
    titleColor:
      'text-fuchsia-950 group-hover:text-fuchsia-700 dark:text-fuchsia-100 dark:group-hover:text-fuchsia-200',
    accentBar: 'from-fuchsia-600 to-rose-500 dark:from-fuchsia-400 dark:to-rose-300',
    ctaColor: 'text-fuchsia-700 dark:text-fuchsia-300',
  },
};

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
  onSelectCredential,
}) => {
  const handleCardMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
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

    card.style.setProperty('--tilt-x', `${(-py * 10).toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${(px * 11).toFixed(2)}deg`);
    card.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
    card.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
  };

  const handleCardMouseLeave = (event: React.MouseEvent<HTMLButtonElement>) => {
    const card = event.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--spot-x', '50%');
    card.style.setProperty('--spot-y', '50%');
  };

  return (
    <article className="vcard-article">
      <header>
        <h2 className="vcard-h2 vcard-article-title">
          <ScrambleText text="Credentials" />
        </h2>
      </header>

      <section className="vcard-blog-posts">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CREDENTIALS.map((item) => {
            const theme =
              CREDENTIAL_THEMES[item.id] ?? CREDENTIAL_THEMES['cert-ey-ms'];

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  className={`group vcard-interactive-tilt w-full h-full rounded-[18px] overflow-hidden text-left flex flex-col ${theme.cardSurface} ${theme.spotlightVar}`}
                  onClick={() => onSelectCredential(item)}
                  aria-label={`View credential: ${item.title}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-8 top-0 h-[1px] z-[2] bg-gradient-to-r from-transparent ${theme.topSheen} to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <figure className="w-full h-[185px] sm:h-[195px] shrink-0 overflow-hidden">
                    <CredentialBanner
                      visualKey={item.visualKey}
                      issuer={item.issuer}
                      title={item.title}
                    />
                  </figure>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className={`flex items-center gap-2 text-[12px] font-semibold tracking-wide mb-2 ${theme.metaColor}`}>
                        <span>{item.kind}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.issuer}</span>
                      </div>

                      <h3 className={`font-[family-name:var(--ff-display)] text-[19px] sm:text-[20px] font-bold tracking-[-0.015em] leading-snug transition-colors duration-200 ${theme.titleColor}`}>
                        {item.title}
                      </h3>

                      <span
                        aria-hidden="true"
                        className={`block mt-2 mb-3 h-[2px] w-9 group-hover:w-20 rounded-full bg-gradient-to-r ${theme.accentBar} transition-all duration-300`}
                      />

                      <p className="text-[14px] font-normal leading-relaxed text-zinc-600 dark:text-zinc-300/90">
                        {item.summary}
                      </p>
                    </div>

                    <div className={`mt-5 pt-1 flex items-center gap-1.5 text-[12.5px] font-semibold ${theme.ctaColor} opacity-85 group-hover:opacity-100 transition-all duration-300`}>
                      <span>View credential</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </div>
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
