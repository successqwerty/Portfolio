import React from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './Icons';

interface SocialButtonsProps {
  centered?: boolean;
}

export const SocialButtons: React.FC<SocialButtonsProps> = ({
  centered = false,
}) => {
  const links = [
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
    <ul
      className={`flex items-center gap-3 flex-wrap ${
        centered ? 'justify-center' : 'justify-start'
      }`}
    >
      {links.map((item) => (
        <li key={item.id}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className="w-10 h-10 rounded-full bg-[var(--white-2)] text-[var(--eerie-black-2)] flex items-center justify-center text-[18px] shadow-[var(--shadow-1)] transition-transform duration-200 hover:scale-105 hover:bg-[var(--orange-yellow-crayola)] focus-visible:ring-2 focus-visible:ring-[var(--orange-yellow-crayola)]"
          >
            {item.icon}
          </a>
        </li>
      ))}
    </ul>
  );
};
