import React from 'react';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILLS,
  TECHNICAL_SKILL_GROUPS,
} from '../data/portfolioData';
import {
  BookOutlineIcon,
  BriefcaseOutlineIcon,
  DocumentOutlineIcon,
} from './Icons';

export const ResumeSection: React.FC = () => {
  return (
    <article className="vcard-article">
      <header className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="vcard-h2 vcard-article-title !mb-0">
          Resume
        </h2>
        <a
          href={PROFILE.resumePdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] border border-[var(--jet)] bg-[var(--onyx)] text-[13px] font-medium text-[var(--orange-yellow-crayola)] hover:border-[var(--orange-yellow-crayola)] transition-colors whitespace-nowrap shrink-0"
        >
          <DocumentOutlineIcon />
          <span>View Resume PDF</span>
        </a>
      </header>

      <section className="vcard-timeline">
        <div className="title-wrapper">
          <div className="vcard-icon-box">
            <BookOutlineIcon />
          </div>
          <h3 className="vcard-h3">
            Education
          </h3>
        </div>

        <ol className="vcard-timeline-list">
          {EDUCATION.map((item) => (
            <li key={item.id} className="vcard-timeline-item">
              <h4 className="vcard-h4 vcard-timeline-item-title">
                {item.title}
              </h4>
              {item.subtitle && (
                <p className="text-[14px] text-[var(--white-2)] font-normal mb-1">
                  {item.subtitle}
                </p>
              )}
              <span className="tabular-nums">{item.period}</span>
              <ul className="mt-2 space-y-1.5">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx} className="vcard-timeline-text">
                    {bullet}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="vcard-timeline">
        <div className="title-wrapper">
          <div className="vcard-icon-box">
            <BriefcaseOutlineIcon />
          </div>
          <h3 className="vcard-h3">
            Experience
          </h3>
        </div>

        <ol className="vcard-timeline-list">
          {EXPERIENCE.map((item) => (
            <li key={item.id} className="vcard-timeline-item">
              <h4 className="vcard-h4 vcard-timeline-item-title">
                {item.title}
              </h4>
              <span className="tabular-nums">{item.period}</span>
              <ul className="mt-2 space-y-1.5">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx} className="vcard-timeline-text">
                    · {bullet}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="vcard-skill mb-8">
        <h3 className="vcard-h3 vcard-skills-title">
          My Skills
        </h3>

        <ul className="vcard-skills-list vcard-content-card">
          {SKILLS.map((skill) => (
            <li key={skill.id} className="vcard-skills-item">
              <div className="title-wrapper">
                <h5 className="vcard-h5">{skill.name}</h5>
                <data value={skill.percentage}>{skill.percentage}%</data>
              </div>
              <div
                className="vcard-skill-progress-bg"
                role="progressbar"
                aria-valuenow={skill.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={skill.name}
              >
                <div
                  className="vcard-skill-progress-fill"
                  style={{ width: `${skill.percentage}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="vcard-skill">
        <h3 className="vcard-h3 vcard-skills-title">
          Technical Stack
        </h3>
        <div className="vcard-content-card cursor-default !p-6 space-y-3">
          {TECHNICAL_SKILL_GROUPS.map((group) => (
            <div key={group.id} className="text-[14px] leading-relaxed">
              <span className="font-medium text-[var(--white-2)]">
                {group.label}:{' '}
              </span>
              <span className="font-light text-[var(--light-gray)]">
                {group.items}
              </span>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
};
