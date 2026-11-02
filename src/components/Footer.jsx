import React from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { PERSONAL_INFO } from '../config/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-canvas-pure border-t border-canvas-border py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-canvas-border">
          
          {/* Logo & Identity */}
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-ink text-white font-mono font-bold text-xs flex items-center justify-center">
                {PERSONAL_INFO.initials}
              </div>
              <span className="font-bold text-ink text-base tracking-tight">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs text-ink-muted">
              {PERSONAL_INFO.degree} • {PERSONAL_INFO.university}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-ink-muted">
            <a href="#home" className="hover:text-ink transition-colors">Home</a>
            <a href="#about" className="hover:text-ink transition-colors">About</a>
            <a href="#projects" className="hover:text-ink transition-colors">Projects</a>
            <a href="#skills" className="hover:text-ink transition-colors">Skills</a>
            <a href="#technologies" className="hover:text-ink transition-colors">Technologies</a>
            <a href="#internship" className="hover:text-ink transition-colors">Internship</a>
            <a href="#leadership" className="hover:text-ink transition-colors">Leadership</a>
            <a href="#contact" className="hover:text-ink transition-colors">Contact</a>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-canvas-subtle hover:bg-canvas-border text-ink-muted hover:text-ink transition-colors"
              aria-label="GitHub"
              title="GitHub"
            >
              <FaGithub className="w-3.5 h-3.5" />
            </a>

            {PERSONAL_INFO.social.linkedin && (
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-canvas-subtle hover:bg-brand-50 text-brand-700 hover:text-brand-800 transition-colors"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href={`mailto:${PERSONAL_INFO.social.email}`}
              className="p-2 rounded-lg bg-canvas-subtle hover:bg-canvas-border text-ink-muted hover:text-ink transition-colors"
              aria-label="Email"
              title="Email"
            >
              <HiOutlineMail className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-ink hover:bg-brand-600 text-white transition-colors ml-1"
              aria-label="Back to top"
              title="Back to top"
            >
              <FiArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom Bar: Attributions & Rights */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-subtle">
          <p>© {new Date().getFullYear()} Gurpreet Singh. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            React + Tailwind CSS + Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
