import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  ChevronDownIcon,
  LocationOutlineIcon,
  MailOutlineIcon,
  PhonePortraitOutlineIcon,
  SchoolOutlineIcon,
} from './Icons';
import { SocialButtons } from './SocialButtons';
import { ScrambleText } from './ScrambleText';

export const Sidebar: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <aside className={`vcard-sidebar ${isExpanded ? 'active' : ''}`} data-sidebar>
      <div className="vcard-sidebar-info">
        <figure className="vcard-avatar-box">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            width={80}
            referrerPolicy="no-referrer"
          />
        </figure>

        <div className="vcard-info-content">
          <h1 className="name" title={PROFILE.name}>
            <ScrambleText text={PROFILE.name} />
          </h1>
          <p className="title">
            <ScrambleText text={PROFILE.role} />
          </p>
        </div>

        <button
          type="button"
          className="vcard-info-more-btn"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-label="Toggle contact information"
        >
          <span>{isExpanded ? 'Hide Contacts' : 'Show Contacts'}</span>
          <ChevronDownIcon
            className={`vcard-chevron-icon transition-transform duration-300 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      <div className="vcard-sidebar-info-more">
        <div className="vcard-separator" />

        <ul className="vcard-contacts-list">
          <li className="vcard-contact-item">
            <div className="vcard-icon-box">
              <MailOutlineIcon />
            </div>
            <div className="vcard-contact-info">
              <p className="vcard-contact-title">Email</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="vcard-contact-link"
                title={PROFILE.email}
              >
                {PROFILE.email}
              </a>
            </div>
          </li>

          <li className="vcard-contact-item">
            <div className="vcard-icon-box">
              <PhonePortraitOutlineIcon />
            </div>
            <div className="vcard-contact-info">
              <p className="vcard-contact-title">Phone</p>
              <a href={PROFILE.phoneHref} className="vcard-contact-link tabular-nums">
                {PROFILE.phoneDisplay}
              </a>
            </div>
          </li>

          <li className="vcard-contact-item">
            <div className="vcard-icon-box">
              <SchoolOutlineIcon />
            </div>
            <div className="vcard-contact-info">
              <p className="vcard-contact-title">Education</p>
              <time dateTime="2023/2027">{PROFILE.degreeDisplay}</time>
            </div>
          </li>

          <li className="vcard-contact-item">
            <div className="vcard-icon-box">
              <LocationOutlineIcon />
            </div>
            <div className="vcard-contact-info">
              <p className="vcard-contact-title">Location</p>
              <address>{PROFILE.location}</address>
            </div>
          </li>
        </ul>

        <div className="vcard-separator" />

        <div className="pb-1 xl:flex xl:justify-center">
          <SocialButtons />
        </div>
      </div>
    </aside>
  );
};
