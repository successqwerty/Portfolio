import React, { useState } from 'react';
import { CloseOutlineIcon } from './Icons';

export type HeroNavTarget =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'skills'
  | 'credentials'
  | 'contact'
  | 'resume';

interface TopNavProps {
  activePage: HeroNavTarget;
  onSelectPage: (page: HeroNavTarget) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface NavLinkConfig {
  id: Exclude<HeroNavTarget, 'resume'>;
  label: string;
  hoverTextColor: string;
  hoverUnderlineColor: string;
}

const NAV_LINKS: NavLinkConfig[] = [
  {
    id: 'home',
    label: 'Home',
    hoverTextColor: 'hover:!text-emerald-700 dark:hover:!text-emerald-300',
    hoverUnderlineColor: 'group-hover:!bg-emerald-600 dark:group-hover:!bg-emerald-400',
  },
  {
    id: 'about',
    label: 'About Me',
    hoverTextColor: 'hover:!text-violet-700 dark:hover:!text-violet-300',
    hoverUnderlineColor: 'group-hover:!bg-violet-600 dark:group-hover:!bg-violet-400',
  },
  {
    id: 'portfolio',
    label: 'Projects',
    hoverTextColor: 'hover:!text-rose-700 dark:hover:!text-rose-300',
    hoverUnderlineColor: 'group-hover:!bg-rose-600 dark:group-hover:!bg-rose-400',
  },
  {
    id: 'skills',
    label: 'Tech Stack',
    hoverTextColor: 'hover:!text-amber-700 dark:hover:!text-amber-300',
    hoverUnderlineColor: 'group-hover:!bg-amber-600 dark:group-hover:!bg-amber-400',
  },
  {
    id: 'credentials',
    label: 'Credentials',
    hoverTextColor: 'hover:!text-teal-700 dark:hover:!text-teal-300',
    hoverUnderlineColor: 'group-hover:!bg-teal-600 dark:group-hover:!bg-teal-400',
  },
  {
    id: 'contact',
    label: 'Contact Me',
    hoverTextColor: 'hover:!text-fuchsia-700 dark:hover:!text-fuchsia-300',
    hoverUnderlineColor: 'group-hover:!bg-fuchsia-600 dark:group-hover:!bg-fuchsia-400',
  },
];

const ThemeSymbolIcon: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) =>
  theme === 'dark' ? (
    <svg
      viewBox="0 0 24 24"
      className="w-[21px] h-[21px] text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.35)] transition-transform duration-300 ease-out group-hover:rotate-45 group-hover:scale-110"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      className="w-[20px] h-[20px] text-zinc-900 transition-transform duration-300 ease-out group-hover:-rotate-12 group-hover:scale-110"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );

export const TopNav: React.FC<TopNavProps> = ({
  activePage,
  onSelectPage,
  theme,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: HeroNavTarget) => {
    onSelectPage(id);
    setMobileOpen(false);
  };

  const toggleAriaLabel =
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className="sticky top-0 z-30 w-full bg-[#faf9f6]/80 dark:bg-[#0c0d0d]/85 backdrop-blur-md border-b border-black/[0.07] dark:border-white/[0.08] transition-colors duration-200">
      <div className="w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 py-4 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="vcard-logo-hover font-[family-name:var(--ff-script)] text-[32px] sm:text-[36px] font-bold tracking-normal leading-none transition-transform duration-200 hover:scale-[1.05] whitespace-nowrap shrink-0"
          aria-label="Balla Gayathri Home"
        >
          <span className="vcard-logo-text inline-block px-1 py-0.5 text-zinc-900 dark:text-white transition-all duration-200">
            BG<span className="vcard-logo-dot text-[#ff3b5c] transition-colors duration-200">.</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`group relative py-1 text-[15px] font-semibold tracking-[-0.01em] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.04] whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-700 dark:text-zinc-300/85'
                } ${link.hoverTextColor}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="relative z-10">{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full origin-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] bg-zinc-900/75 dark:bg-white/80 ${link.hoverUnderlineColor} ${
                    isActive
                      ? 'scale-x-100 opacity-100'
                      : 'scale-x-0 opacity-85 group-hover:scale-x-100 group-hover:opacity-100'
                  }`}
                />
              </button>
            );
          })}

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={toggleAriaLabel}
              title={toggleAriaLabel}
              className="group inline-flex items-center justify-center p-1.5 bg-transparent border-0 focus-visible:outline-2 focus-visible:outline-offset-4 shrink-0"
            >
              <ThemeSymbolIcon theme={theme} />
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('resume')}
              className={`group relative overflow-hidden px-5 py-2.5 rounded-[12px] text-[15px] font-semibold tracking-[-0.01em] border transition-all duration-250 ease-out hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${
                activePage === 'resume'
                  ? 'bg-gradient-to-br from-[#ffe2eb] via-[#ffd0df] to-[#ffbdd1] dark:from-[#562033] dark:via-[#411a28] dark:to-[#2e141d] border-rose-500/70 dark:border-rose-300/75 text-rose-950 dark:text-rose-50 shadow-[inset_0_1px_16px_rgba(244,63,94,0.18),0_10px_26px_-8px_rgba(244,63,94,0.3)] dark:shadow-[inset_0_1px_18px_rgba(251,113,133,0.28),0_12px_28px_-8px_rgba(251,113,133,0.34)]'
                  : 'bg-gradient-to-br from-[#fff0f4] via-[#ffe2eb] to-[#ffd3e1] hover:from-[#ffe3ec] hover:via-[#ffd0df] hover:to-[#ffbdd1] dark:from-[#421927] dark:via-[#321520] dark:to-[#241118] dark:hover:from-[#562033] dark:hover:via-[#411a28] dark:hover:to-[#2e141d] border-rose-500/35 hover:border-rose-500/70 dark:border-rose-400/45 dark:hover:border-rose-300/75 text-rose-950 dark:text-rose-100 dark:hover:text-white shadow-[inset_0_1px_14px_rgba(244,63,94,0.12),0_6px_18px_-8px_rgba(244,63,94,0.18)] hover:shadow-[inset_0_1px_18px_rgba(244,63,94,0.2),0_12px_26px_-8px_rgba(244,63,94,0.28)] dark:shadow-[inset_0_1px_16px_rgba(244,63,94,0.2),0_8px_22px_-8px_rgba(244,63,94,0.22)] dark:hover:shadow-[inset_0_1px_20px_rgba(251,113,133,0.3),0_14px_28px_-8px_rgba(251,113,133,0.32)]'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(244,63,94,0.14),transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_38%,rgba(251,113,133,0.22),transparent_72%)] opacity-85 group-hover:opacity-100 transition-opacity duration-250"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-rose-500/55 dark:via-rose-300/65 to-transparent opacity-75 group-hover:opacity-100 transition-opacity duration-250"
              />
              <span className="relative z-10">Resume</span>
            </button>
          </div>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={toggleAriaLabel}
            title={toggleAriaLabel}
            className="group inline-flex items-center justify-center p-1.5 bg-transparent border-0"
          >
            <ThemeSymbolIcon theme={theme} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-black/12 dark:border-white/15 bg-black/5 dark:bg-white/5 text-zinc-900 dark:text-white"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? (
              <CloseOutlineIcon />
            ) : (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden mx-4 mb-4 p-4 rounded-2xl border border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#161817]/95 backdrop-blur-md flex flex-col gap-2"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-2.5 rounded-lg text-[15px] font-semibold text-left transition-all duration-200 hover:translate-x-1 ${
                  isActive
                    ? 'bg-black/5 dark:bg-white/10 text-zinc-950 dark:text-white'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                } ${link.hoverTextColor}`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavClick('resume')}
            className={`group relative overflow-hidden mt-1 px-4 py-2.5 rounded-[12px] text-[15px] font-semibold tracking-[-0.01em] text-center border transition-all duration-250 ${
              activePage === 'resume'
                ? 'bg-gradient-to-br from-[#ffe2eb] via-[#ffd0df] to-[#ffbdd1] dark:from-[#562033] dark:via-[#411a28] dark:to-[#2e141d] border-rose-500/70 dark:border-rose-300/75 text-rose-950 dark:text-rose-50'
                : 'bg-gradient-to-br from-[#fff0f4] via-[#ffe2eb] to-[#ffd3e1] hover:from-[#ffe3ec] hover:via-[#ffd0df] hover:to-[#ffbdd1] dark:from-[#421927] dark:via-[#321520] dark:to-[#241118] dark:hover:from-[#562033] dark:hover:via-[#411a28] dark:hover:to-[#2e141d] border-rose-500/35 hover:border-rose-500/70 dark:border-rose-400/45 dark:hover:border-rose-300/75 text-rose-950 dark:text-rose-100 dark:hover:text-white'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(244,63,94,0.14),transparent_72%)] dark:bg-[radial-gradient(circle_at_50%_38%,rgba(251,113,133,0.22),transparent_72%)] opacity-85 group-hover:opacity-100 transition-opacity duration-250"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-rose-500/55 dark:via-rose-300/65 to-transparent opacity-75 group-hover:opacity-100 transition-opacity duration-250"
            />
            <span className="relative z-10">Resume</span>
          </button>
        </nav>
      )}
    </header>
  );
};
