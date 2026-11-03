import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Technologies from './components/Technologies';
import InternshipExperience from './components/InternshipExperience';
import LeadershipExperience from './components/LeadershipExperience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useActiveSection } from './hooks/useActiveSection';

const SECTION_IDS = [
  'home',
  'about',
  'projects',
  'skills',
  'technologies',
  'experience',
  'internship',
  'leadership',
  'contact',
];

export default function App() {
  const rawActive = useActiveSection(SECTION_IDS);

  // Normalize active section for the 6 primary navbar links
  const activeSection =
    rawActive === 'internship' || rawActive === 'leadership' || rawActive === 'experience'
      ? 'experience'
      : rawActive === 'technologies'
      ? 'skills'
      : rawActive;

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col font-sans selection:bg-brand-100 selection:text-brand-900">
      {/* Refined Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Sections */}
      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Technologies />
        <InternshipExperience />
        <LeadershipExperience />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
