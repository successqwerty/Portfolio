import React, { useEffect, useState } from 'react';

const ROLES = [
  'AI Engineer',
  'ML Engineer',
  'Frontend Developer',
  'Web Developer',
];

export const RoleTypewriter: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayedText(ROLES[0]);
      return;
    }

    const currentRole = ROLES[roleIndex];

    let delay = isDeleting ? 48 : 88;
    if (!isDeleting && displayedText === currentRole) {
      delay = 1450;
    } else if (isDeleting && displayedText === '') {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayedText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else if (isDeleting) {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      } else {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <div
      className="min-h-[42px] sm:min-h-[50px] flex items-center"
      aria-live="polite"
      aria-label={`Role: ${ROLES[roleIndex]}`}
    >
      <p className="font-[family-name:var(--ff-serif)] italic text-[24px] sm:text-[32px] lg:text-[36px] font-semibold tracking-[0.01em] text-zinc-800 dark:text-[#eef2ed] leading-tight">
        <span>{displayedText}</span>
        <span
          className="inline-block w-[3px] h-[0.92em] ml-1.5 align-middle rounded-full bg-gradient-to-b from-[#ff3b5c] to-[#10b981] vcard-type-cursor"
          aria-hidden="true"
        />
      </p>
    </div>
  );
};
