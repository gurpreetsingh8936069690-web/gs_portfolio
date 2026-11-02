import React from 'react';
import { FiArrowDown, FiCheck } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { PERSONAL_INFO } from '../config/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-20 pb-8 sm:pt-24 sm:pb-12 lg:pt-24 lg:pb-14 min-h-[calc(100vh-4rem)] flex items-center border-b border-canvas-border overflow-hidden"
    >
      {/* Subtle architectural background grid */}
      <div className="absolute inset-0 editorial-grid pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Editorial Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start justify-center">
            
            {/* Status & Academic Micro-badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-canvas-pure border border-canvas-border shadow-subtle mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-ink-soft tracking-wide">
                Web Developer Intern at ThinkBuild
              </span>
              <span className="text-ink-subtle">•</span>
              <span className="text-xs text-ink-muted">
                B.Tech CSE, Sandip University
              </span>
            </div>

            {/* Name & Primary Headline */}
            <div className="space-y-1.5 sm:space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink tracking-tight leading-[1.08]">
                Gurpreet Singh
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-brand-700 tracking-tight">
                {PERSONAL_INFO.subRole}
              </p>
            </div>

            {/* Concise narrative description (fits comfortably above the fold) */}
            <p className="mt-4 text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
              {PERSONAL_INFO.heroBio}
            </p>

            {/* Engineering Highlights (Compact inline badge grid) */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-lg">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-canvas-pure border border-canvas-border/80">
                <FiCheck className="w-4 h-4 text-brand-600 shrink-0" />
                <span className="text-xs font-semibold text-ink">Responsive UI Engineering (320px–1440px+)</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-canvas-pure border border-canvas-border/80">
                <FiCheck className="w-4 h-4 text-brand-600 shrink-0" />
                <span className="text-xs font-semibold text-ink">Clean Component Modularity in React</span>
              </div>
            </div>

            {/* CTAs and Verified Social Links */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-ink text-white font-semibold text-xs sm:text-sm hover:bg-brand-600 transition-all duration-200 shadow-card hover:shadow-lifted group"
              >
                <span>View My Work</span>
                <FiArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-canvas-pure text-ink font-semibold text-xs sm:text-sm border border-canvas-border hover:border-brand-300 hover:text-brand-600 transition-colors shadow-subtle"
              >
                <span>Contact Me</span>
              </a>

              {/* Verified External Social Icons */}
              <div className="flex items-center gap-2 ml-1 sm:ml-2">
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-canvas-pure border border-canvas-border text-ink-muted hover:text-ink hover:border-ink/40 transition-colors shadow-subtle"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                >
                  <FaGithub className="w-4 h-4" />
                </a>

                {PERSONAL_INFO.social.linkedin && (
                  <a
                    href={PERSONAL_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-canvas-pure border border-canvas-border text-brand-700 hover:text-brand-800 hover:border-brand-300 transition-colors shadow-subtle"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn Profile"
                  >
                    <FaLinkedin className="w-4 h-4" />
                  </a>
                )}

                <a
                  href={`mailto:${PERSONAL_INFO.social.email}`}
                  className="p-2.5 rounded-xl bg-canvas-pure border border-canvas-border text-ink-muted hover:text-ink hover:border-ink/40 transition-colors shadow-subtle"
                  aria-label="Direct Email"
                  title="Direct Email"
                >
                  <HiOutlineMail className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Actual Photograph (Natural, Professional, No Artificial Decorations) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-sm">
              <div className="relative rounded-2xl overflow-hidden bg-canvas-pure border border-canvas-border shadow-card">
                <img
                  src={PERSONAL_INFO.photo}
                  alt="Gurpreet Singh — Web Developer"
                  className="w-full h-[320px] sm:h-[360px] object-cover object-top filter contrast-[1.02]"
                  onError={(e) => {
                    // Fallback to placeholder notice if image cannot load
                    e.target.onerror = null;
                    e.target.parentElement.innerHTML = `
                      <div class="h-[320px] sm:h-[360px] flex flex-col items-center justify-center p-6 text-center bg-canvas-subtle">
                        <span class="text-xs font-mono font-semibold uppercase text-brand-600 mb-2">Photograph Location</span>
                        <p class="text-sm font-semibold text-ink">Gurpreet Singh</p>
                        <p class="text-xs text-ink-muted mt-1">Place photo at public/assets/gurpreet.jpg</p>
                      </div>
                    `;
                  }}
                />
                
                {/* Natural Editorial Caption */}
                <div className="p-3 sm:p-3.5 bg-canvas-pure/95 backdrop-blur-sm border-t border-canvas-border flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-ink block leading-tight">Gurpreet Singh</span>
                    <span className="text-[11px] text-ink-muted">Web Developer • Sandip University</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-brand-50 text-brand-700 text-[10px] font-semibold border border-brand-200">
                    B.Tech CSE '28
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
