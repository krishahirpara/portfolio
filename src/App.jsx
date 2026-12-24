import React, { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar, { navItems } from './components/Navbar';
import SectionRail from './components/SectionRail';
import Hero from './components/Hero';
import DataWaveDivider from './components/DataWaveDivider';
import About from './components/About';
import Analytics3DScroll from './components/Analytics3DScroll';
import DataExplorer from './components/DataExplorer';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import LearningJourney from './components/LearningJourney';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import CursorFollower from './components/CursorFollower';
import ResumeModal from './components/ResumeModal';
import RecruiterBriefModal from './components/RecruiterBriefModal';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteProject, setPaletteProject] = useState(null);

  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#111827] dark:bg-[#0B1120] dark:text-[#F8FAFC]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#101828] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <SectionRail activeSection={activeSection} />

        <main id="main-content">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <DataWaveDivider />
          <About onOpenBrief={() => setBriefOpen(true)} />
          <Analytics3DScroll />
          <Skills />
          <DataExplorer />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <LearningJourney />
          <DataWaveDivider flip />
          <Contact onOpenResume={() => setResumeOpen(true)} />
        </main>

        <Footer />

        <Chatbot />

        <CursorFollower />

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

        <RecruiterBriefModal
          isOpen={briefOpen}
          onClose={() => setBriefOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ProjectModal project={paletteProject} onClose={() => setPaletteProject(null)} />

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
          onOpenBrief={() => setBriefOpen(true)}
          onSelectProject={(proj) => setPaletteProject(proj)}
        />
      </div>
    </MotionConfig>
  );
}
