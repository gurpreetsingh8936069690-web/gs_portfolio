import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { PERSONAL_INFO, RESUME_URL } from '../config/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-canvas-pure/95 backdrop-blur-md border-b border-canvas-border shadow-subtle'
          : 'bg-canvas-pure/80 backdrop-blur-sm border-b border-canvas-border/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Left: Brand Identity / GS Wordmark (Consistent refined charcoal tone, no erratic color shift) */}
          <div className="flex-shrink-0">
            <a
              href="#home"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="Gurpreet Singh Home"
            >
              <div className="w-9 h-9 rounded-lg bg-ink text-white font-mono font-bold text-xs flex items-center justify-center tracking-tight border border-ink/10 transition-opacity group-hover:opacity-90">
                {PERSONAL_INFO.initials}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-ink tracking-tight text-sm sm:text-base leading-tight">
                  {PERSONAL_INFO.name}
                </span>
                <span className="text-[11px] text-ink-muted font-medium">
                  {PERSONAL_INFO.role}
                </span>
              </div>
            </a>
          </div>

          {/* Center: Centered Navigation Links */}
          <nav
            className="hidden md:flex flex-1 items-center justify-center gap-1 lg:gap-2 px-4"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-ink-muted hover:text-ink hover:bg-canvas-subtle'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Actions (Let's Talk CTA & Optional Resume) */}
          <div className="hidden md:flex items-center gap-2.5 flex-shrink-0">
            {RESUME_URL && RESUME_URL.trim() !== '' && (
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-brand-700 bg-brand-50 border border-brand-200 hover:bg-brand-100 transition-colors"
              >
                <span>Resume</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="#contact"
              className="px-3 py-1 text-xs font-semibold rounded-full bg-brand-50 text-brand-700 border border-brand-200"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-canvas-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-canvas-pure z-40 flex flex-col justify-between p-6 overflow-y-auto animate-fade-in border-t border-canvas-border">
          <div className="flex flex-col space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle px-3 pt-2 pb-1 font-semibold">
              Menu Navigation
            </span>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 font-semibold border border-brand-100'
                      : 'text-ink-soft hover:bg-canvas-subtle'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-brand-600"></span>
                  )}
                </a>
              );
            })}

            {RESUME_URL && RESUME_URL.trim() !== '' && (
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-brand-700 bg-brand-50 border border-brand-200 mt-2"
              >
                <span>Resume</span>
                <FiArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Mobile Footer Meta */}
          <div className="pt-6 mt-6 border-t border-canvas-border space-y-4">
            <div className="flex items-center gap-4 text-ink-muted">
              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-medium hover:text-ink transition-colors"
              >
                <FaGithub className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              {PERSONAL_INFO.social.linkedin && (
                <a
                  href={PERSONAL_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-medium hover:text-ink transition-colors"
                >
                  <FaLinkedin className="w-4 h-4 text-brand-600" />
                  <span>LinkedIn</span>
                </a>
              )}
              <a
                href={`mailto:${PERSONAL_INFO.social.email}`}
                className="flex items-center gap-2 text-xs font-medium hover:text-ink transition-colors"
              >
                <HiOutlineMail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>
            <p className="text-[11px] text-ink-subtle">
              {PERSONAL_INFO.degree} • {PERSONAL_INFO.university}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
