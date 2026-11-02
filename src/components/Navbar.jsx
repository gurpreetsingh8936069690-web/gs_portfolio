import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Github, Mail } from 'lucide-react';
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
          ? 'bg-canvas-pure/90 backdrop-blur-md border-b border-canvas-border shadow-subtle'
          : 'bg-canvas-pure/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo / Typographic Wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Gurpreet Singh Home"
          >
            <div className="w-10 h-10 rounded-lg bg-ink text-white font-mono font-bold text-sm flex items-center justify-center tracking-tighter transition-transform group-hover:scale-105 group-hover:bg-brand-600">
              {PERSONAL_INFO.initials}
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-ink tracking-tight text-base sm:text-lg leading-tight group-hover:text-brand-600 transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-xs text-ink-muted font-medium tracking-wide">
                {PERSONAL_INFO.role}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-ink-muted hover:text-ink hover:bg-canvas-subtle'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* Optional Resume Button (Only when verified URL is configured) */}
            {RESUME_URL && RESUME_URL.trim() !== '' && (
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium text-brand-700 bg-brand-50 border border-brand-200 hover:bg-brand-100 transition-colors"
              >
                Resume
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            {/* Quick Contact CTA */}
            <a
              href="#contact"
              className="ml-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all hover:shadow"
            >
              Let's Talk
            </a>
          </nav>

          {/* Mobile Menu Button */}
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
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-canvas-pure z-40 flex flex-col justify-between p-6 overflow-y-auto animate-fade-in border-t border-canvas-border">
          <div className="flex flex-col space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-subtle px-3 pt-2 pb-1">
              Navigation
            </span>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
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
                className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-brand-700 bg-brand-50 border border-brand-200"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-4 h-4" />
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
                className="flex items-center gap-2 text-sm hover:text-ink transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.social.email}`}
                className="flex items-center gap-2 text-sm hover:text-ink transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>
            <p className="text-xs text-ink-subtle">
              {PERSONAL_INFO.degree} • {PERSONAL_INFO.university}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
