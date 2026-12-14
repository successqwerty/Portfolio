/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BuildWorkflowSection } from './components/BuildWorkflowSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollLeafBackdrop } from './components/ScrollLeafBackdrop';
import {
  CredentialModal,
  HighlightModal,
  ProjectModal,
} from './components/PortfolioModals';
import { PortfolioSection } from './components/PortfolioSection';
import { ResumeSection } from './components/ResumeSection';
import { TechStackSection } from './components/TechStackSection';
import { HeroNavTarget, TopNav } from './components/TopNav';
import {
  CredentialItem,
  HighlightItem,
  ProjectItem,
} from './data/portfolioData';

type SecondaryView = 'resume' | null;
type LandingTarget =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'skills'
  | 'credentials'
  | 'contact';
type ThemeMode = 'light' | 'dark';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = window.localStorage.getItem('portfolio-theme');
    return stored === 'light' || stored === 'dark' ? stored : 'dark';
  });
  const [activeNav, setActiveNav] = useState<HeroNavTarget>('home');
  const [secondaryView, setSecondaryView] = useState<SecondaryView>(null);
  const [selectedHighlight, setSelectedHighlight] =
    useState<HighlightItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedCredential, setSelectedCredential] =
    useState<CredentialItem | null>(null);

  const homeRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const projectsRef = useRef<HTMLElement | null>(null);
  const skillsRef = useRef<HTMLElement | null>(null);
  const credentialsRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);
  const pendingScrollRef = useRef<LandingTarget | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const scrollToSection = useCallback((target: LandingTarget) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    if (target === 'home') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const refMap = {
      about: aboutRef.current,
      portfolio: projectsRef.current,
      skills: skillsRef.current,
      credentials: credentialsRef.current,
      contact: contactRef.current,
    };
    refMap[target]?.scrollIntoView({ behavior, block: 'start' });
  }, []);

  useEffect(() => {
    if (secondaryView === null && pendingScrollRef.current) {
      const target = pendingScrollRef.current;
      pendingScrollRef.current = null;
      requestAnimationFrame(() => scrollToSection(target));
    }
  }, [secondaryView, scrollToSection]);

  useEffect(() => {
    if (secondaryView !== null || isLoading) return;

    const sections: { id: LandingTarget; el: HTMLElement | null }[] = [
      { id: 'home', el: homeRef.current },
      { id: 'about', el: aboutRef.current },
      { id: 'portfolio', el: projectsRef.current },
      { id: 'skills', el: skillsRef.current },
      { id: 'credentials', el: credentialsRef.current },
      { id: 'contact', el: contactRef.current },
    ];

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matched = sections.find((s) => s.el === entry.target);
            if (matched) {
              setActiveNav(matched.id);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sections.forEach((s) => {
      if (s.el) observer.observe(s.el);
    });

    return () => observer.disconnect();
  }, [secondaryView, isLoading]);

  const handleSelectPage = (page: HeroNavTarget) => {
    if (
      page === 'home' ||
      page === 'about' ||
      page === 'portfolio' ||
      page === 'skills' ||
      page === 'credentials' ||
      page === 'contact'
    ) {
      setActiveNav(page);
      if (secondaryView !== null) {
        pendingScrollRef.current = page;
        setSecondaryView(null);
      } else {
        scrollToSection(page);
      }
      return;
    }

    setSecondaryView(page);
    setActiveNav(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <>
      <CustomCursor />
      {isLoading && (
        <LoadingScreen theme={theme} onComplete={() => setIsLoading(false)} />
      )}

      <div className="vcard-hero-shell">
        <ScrollLeafBackdrop />

        <TopNav
          activePage={activeNav}
          onSelectPage={handleSelectPage}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
        />

        {secondaryView === null ? (
          <main className="relative z-10 flex-1 w-full">
            <section id="home" ref={homeRef} className="scroll-mt-24">
              <HeroSection onNavigate={handleSelectPage} />
            </section>

            <div className="vcard-inner-page w-full max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-14 space-y-12 sm:space-y-14 pt-6 pb-24">
              <section id="about" ref={aboutRef} className="scroll-mt-24">
                <AboutSection
                  onSelectHighlight={setSelectedHighlight}
                  onNavigatePortfolio={() => handleSelectPage('portfolio')}
                />
              </section>

              <section id="how-i-build" className="scroll-mt-24">
                <BuildWorkflowSection
                  onNavigateProjects={() => handleSelectPage('portfolio')}
                />
              </section>

              <section id="projects" ref={projectsRef} className="scroll-mt-24">
                <PortfolioSection onSelectProject={setSelectedProject} />
              </section>

              <section id="tech-stack" ref={skillsRef} className="scroll-mt-24">
                <TechStackSection />
              </section>

              <section
                id="credentials"
                ref={credentialsRef}
                className="scroll-mt-24"
              >
                <CredentialsSection
                  onSelectCredential={setSelectedCredential}
                />
              </section>

              <section id="contact" ref={contactRef} className="scroll-mt-24">
                <ContactSection />
              </section>
            </div>
          </main>
        ) : (
          <main className="relative z-10 vcard-inner-page w-full max-w-[1140px] mx-auto px-6 sm:px-10 pt-6 pb-24 flex-1">
            {secondaryView === 'resume' && <ResumeSection />}
          </main>
        )}
      </div>

      <HighlightModal
        highlight={selectedHighlight}
        onClose={() => setSelectedHighlight(null)}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CredentialModal
        credential={selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
    </>
  );
}
