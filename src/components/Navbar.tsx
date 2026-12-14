import React from 'react';
import { PageId } from '../data/portfolioData';
import { ScrambleText } from './ScrambleText';

interface NavbarProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activePage, onSelectPage }) => {
  return (
    <nav className="vcard-navbar" aria-label="Primary navigation">
      <ul className="vcard-navbar-list">
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`vcard-navbar-link ${isActive ? 'active' : ''}`}
                onClick={() => onSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <ScrambleText text={item.label} />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
