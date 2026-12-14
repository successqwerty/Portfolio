import React from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './Icons';
import { RoleTypewriter } from './RoleTypewriter';
import { HeroNavTarget } from './TopNav';

interface HeroSectionProps {
  onNavigate: (target: HeroNavTarget) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const socialItems = [
    {
      id: 'github',
      label: 'GitHub',
      href: PROFILE.githubUrl,
      icon: <GitHubIcon />,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: PROFILE.linkedinUrl,
      icon: <LinkedInIcon />,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: PROFILE.instagramUrl,
      icon: <InstagramIcon />,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: PROFILE.whatsappUrl,
      icon: <WhatsAppIcon />,
    },
  ];

  return (
    <section className="relative min-h-[calc(100vh-76px)] flex items-center w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 pb-12 lg:py-8 overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
        {/* Left Column: Name, Animated Roles, About Link, Social Icons */}
        <div className="lg:col-span-7 flex flex-col justify-center z-10 pt-2 lg:pt-8">
          <h1 className="font-[family-name:var(--ff-display)] font-extrabold tracking-[-0.025em] leading-[1.08] mb-5">
            <span className="block text-[30px] sm:text-[38px] lg:text-[42px] text-zinc-900 dark:text-white/95 mb-1">
              I&apos;m
            </span>
            <span className="block text-[44px] sm:text-[60px] lg:text-[72px] vcard-hero-name-gradient">
              {PROFILE.name}
            </span>
          </h1>

          <div className="mb-6">
            <RoleTypewriter />
          </div>

          <div className="mb-14 sm:mb-20">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="group inline-flex items-center gap-2 text-[15px] sm:text-[16px] font-medium text-emerald-700 hover:text-rose-600 dark:text-emerald-400 dark:hover:text-rose-400 transition-colors"
            >
              <span>About Me</span>
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </button>
          </div>

          <ul className="flex items-center gap-5">
            {socialItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="text-[22px] text-zinc-800 hover:text-emerald-600 dark:text-white/90 dark:hover:text-emerald-400 transition-all duration-200 inline-flex items-center justify-center hover:-translate-y-0.5"
                >
                  {item.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Portrait with Midnight-Blue Ambient Glow */}
        <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end">
          <div
            className="pointer-events-none absolute inset-0 -inset-x-10 -inset-y-8 rounded-full vcard-hero-portrait-glow"
            aria-hidden="true"
          />

          <div className="relative w-[300px] sm:w-[370px] lg:w-[440px] h-[400px] sm:h-[490px] lg:h-[570px] rounded-t-[220px] rounded-b-[28px] overflow-hidden vcard-hero-portrait-frame">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="w-full h-full object-cover object-[47%_42%] scale-[1.28] origin-[47%_38%]"
              referrerPolicy="no-referrer"
            />
            <div
              className="pointer-events-none absolute inset-0 vcard-hero-portrait-vignette"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
