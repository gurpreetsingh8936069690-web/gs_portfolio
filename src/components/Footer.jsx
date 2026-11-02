import React from 'react';
import { ArrowUp, Github, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../config/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-canvas-pure border-t border-canvas-border py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-canvas-border">
          
          {/* Logo & Identity */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-ink text-white font-mono font-bold text-xs flex items-center justify-center">
                {PERSONAL_INFO.initials}
              </div>
              <span className="font-bold text-ink text-lg tracking-tight">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs text-ink-muted">
              {PERSONAL_INFO.degree} • {PERSONAL_INFO.university}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-ink-muted">
            <a href="#home" className="hover:text-ink transition-colors">Home</a>
            <a href="#about" className="hover:text-ink transition-colors">About</a>
            <a href="#projects" className="hover:text-ink transition-colors">Projects</a>
            <a href="#skills" className="hover:text-ink transition-colors">Skills</a>
            <a href="#experience" className="hover:text-ink transition-colors">Experience</a>
            <a href="#contact" className="hover:text-ink transition-colors">Contact</a>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-canvas-subtle hover:bg-canvas-border text-ink-muted hover:text-ink transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.social.email}`}
              className="p-2.5 rounded-lg bg-canvas-subtle hover:bg-canvas-border text-ink-muted hover:text-ink transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2.5 rounded-lg bg-ink hover:bg-brand-600 text-white transition-colors"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Bar: Attributions & Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-subtle">
          <p>© {new Date().getFullYear()} Gurpreet Singh. All rights reserved.</p>
          <p className="flex items-center gap-1.5 font-mono">
            <span>Built with React + Tailwind CSS + Vite</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
