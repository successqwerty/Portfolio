import React, { useEffect } from 'react';
import {
  CredentialItem,
  HighlightItem,
  ProjectItem,
} from '../data/portfolioData';
import { CloseOutlineIcon, ExternalLinkIcon, GitHubIcon } from './Icons';
import { CredentialBanner, ProjectThumbnail } from './ProjectThumbnail';

interface ModalShellProps {
  onClose: () => void;
  ariaLabel: string;
  children: React.ReactNode;
  variant?: 'testimonial' | 'detail';
}

const ModalShell: React.FC<ModalShellProps> = ({
  onClose,
  ariaLabel,
  children,
  variant = 'detail',
}) => {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="vcard-modal-container"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
    >
      <div className="vcard-overlay" onClick={onClose} aria-hidden="true" />
      <section
        className={`vcard-modal-card ${
          variant === 'testimonial' ? 'vcard-testimonials-modal' : 'p-6 sm:p-8'
        }`}
      >
        <div className="sticky top-0 z-20 flex justify-end pointer-events-none h-0">
          <button
            type="button"
            className="vcard-modal-close-btn pointer-events-auto"
            onClick={onClose}
            aria-label="Close modal"
            title="Close (Esc)"
          >
            <CloseOutlineIcon />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
};

export const HighlightModal: React.FC<{
  highlight: HighlightItem | null;
  onClose: () => void;
}> = ({ highlight, onClose }) => {
  if (!highlight) return null;

  return (
    <ModalShell
      onClose={onClose}
      ariaLabel={highlight.title}
      variant="testimonial"
    >
      <div className="vcard-modal-img-wrapper">
        <img
          src="/assets/images/icon-quote.svg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="vcard-modal-content">
        <h4 className="vcard-h3 vcard-modal-title pr-8">
          {highlight.title}
        </h4>
        <time dateTime={highlight.dateTime}>{highlight.subtitle}</time>
        <p>{highlight.text}</p>
      </div>
    </ModalShell>
  );
};

export const ProjectModal: React.FC<{
  project: ProjectItem | null;
  onClose: () => void;
}> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <ModalShell onClose={onClose} ariaLabel={`${project.title} project details`}>
      <div className="space-y-5">
        <figure className="w-full h-[220px] sm:h-[260px] overflow-hidden rounded-[14px] border border-[var(--jet)] bg-[var(--onyx)]">
          <ProjectThumbnail visualKey={project.visualKey} title={project.title} />
        </figure>

        <div>
          <p className="text-[13px] font-light text-[var(--orange-yellow-crayola)] mb-1">
            {project.categoryLabel} · {project.subtitle}
          </p>
          <h4 className="vcard-h3 mb-3 pr-8">
            {project.title}
          </h4>
          <p className="text-[14px] sm:text-[15px] font-light leading-[1.6] text-[var(--light-gray)] mb-4">
            {project.summary}
          </p>

          <ul className="space-y-1.5 mb-4">
            {project.highlights.map((bullet, idx) => (
              <li
                key={idx}
                className="text-[13px] sm:text-[14px] font-light leading-[1.6] text-[var(--light-gray)]"
              >
                · {bullet}
              </li>
            ))}
          </ul>

          <p className="text-[13px] font-light text-[var(--vegas-gold)] mb-5">
            {project.technologies.join(' · ')}
          </p>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[12px] border border-[var(--jet)] bg-[var(--onyx)] text-[14px] font-medium text-[var(--orange-yellow-crayola)] hover:border-[var(--orange-yellow-crayola)] transition-colors whitespace-nowrap"
          >
            <GitHubIcon className="text-[16px]" />
            <span>View on GitHub</span>
            <ExternalLinkIcon className="text-[14px]" />
          </a>
        </div>
      </div>
    </ModalShell>
  );
};

export const CredentialModal: React.FC<{
  credential: CredentialItem | null;
  onClose: () => void;
}> = ({ credential, onClose }) => {
  if (!credential) return null;

  return (
    <ModalShell onClose={onClose} ariaLabel={credential.title}>
      <div className="space-y-5">
        <figure className="w-full h-[180px] sm:h-[210px] overflow-hidden rounded-[14px] border border-[var(--jet)] bg-[var(--onyx)]">
          <CredentialBanner
            visualKey={credential.visualKey}
            issuer={credential.issuer}
            title={credential.title}
          />
        </figure>

        <div>
          <div className="vcard-blog-meta">
            <span className="vcard-blog-category">{credential.kind}</span>
            <span className="dot" aria-hidden="true" />
            <span>{credential.issuer}</span>
          </div>
          <h4 className="vcard-h3 mb-3 pr-8">
            {credential.title}
          </h4>
          <p className="text-[14px] sm:text-[15px] font-light leading-[1.6] text-[var(--light-gray)] mb-4">
            {credential.summary}
          </p>
          <ul className="space-y-1.5">
            {credential.details.map((detail, idx) => (
              <li
                key={idx}
                className="text-[13px] sm:text-[14px] font-light leading-[1.6] text-[var(--light-gray)]"
              >
                · {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ModalShell>
  );
};
