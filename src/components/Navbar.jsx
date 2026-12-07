import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { PERSONAL_INFO } from '../config/portfolioData';
import { useTheme } from '../hooks/useTheme';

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
  const { theme, toggleTheme, isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#F5F8FF] dark:bg-[#101827] border-b border-[#D8E4F8] dark:border-[#202F48] shadow-sm'
          : 'bg-[#F5F8FF]/90 dark:bg-[#101827]/90 backdrop-blur-sm border-b border-[#D8E4F8]/70 dark:border-[#202F48]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Brand Identity / GS Wordmark */}
          <div className="flex-shrink-0 min-w-0 pr-2">
            <a
              href="#home"
              className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none"
              aria-label="Gurpreet Singh Home"
              onClick={closeMenu}
            >
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-ink tracking-tight text-sm sm:text-base leading-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">
                  {PERSONAL_INFO.name}
                </span>
              </div>
            </a>
          </div>

          {/* Center: Desktop Centered Navigation Links */}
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
                  className={`relative px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-ink-muted hover:text-brand-600 dark:hover:text-brand-400 hover:bg-[#EAF1FF] dark:hover:bg-[#1A2840]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Desktop Theme Toggle */}
          <div className="hidden md:flex items-center gap-2.5 flex-shrink-0">
            {/* Dark / Light Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full text-ink-muted hover:text-brand-600 dark:hover:text-brand-400 bg-[#EAF1FF] dark:bg-[#1A2840] hover:bg-[#DCE8FF] dark:hover:bg-[#263F65] border border-[#D8E4F8] dark:border-[#263F65] transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? (
                <FiSun className="w-4 h-4 text-amber-400" />
              ) : (
                <FiMoon className="w-4 h-4 text-slate-700" />
              )}
            </button>
          </div>

          {/* Mobile Right Controls: Theme Toggle & Menu Hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg text-ink-muted hover:text-ink bg-[#EAF1FF] dark:bg-[#1A2840] border border-[#D8E4F8] dark:border-[#263F65] transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? (
                <FiSun className="w-4 h-4 text-amber-400" />
              ) : (
                <FiMoon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-ink hover:text-brand-600 dark:hover:text-brand-400 bg-[#EAF1FF] dark:bg-[#1A2840] border border-[#D8E4F8] dark:border-[#263F65] transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Dropdown List */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D8E4F8] dark:border-[#202F48] bg-[#F5F8FF] dark:bg-[#101827] shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-4 pt-3 pb-5 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-xs'
                      : 'text-ink hover:text-brand-600 dark:hover:text-brand-400 hover:bg-[#EAF1FF] dark:hover:bg-[#1A2840]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                  )}
                </a>
              );
            })}



            {/* Quick Links Footer in Dropdown */}
            <div className="pt-3 mt-3 border-t border-[#D8E4F8] dark:border-[#202F48] flex items-center justify-between text-xs text-ink-muted">
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors p-1"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
                {PERSONAL_INFO.social.linkedin && (
                  <a
                    href={PERSONAL_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors p-1"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={`mailto:${PERSONAL_INFO.social.email}`}
                  className="hover:text-ink transition-colors p-1"
                  aria-label="Email"
                >
                  <HiOutlineMail className="w-4 h-4" />
                </a>
              </div>
              <span className="text-[11px] text-ink-subtle">
                {PERSONAL_INFO.degree}
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
