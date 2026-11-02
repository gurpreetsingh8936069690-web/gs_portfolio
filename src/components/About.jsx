import React from 'react';
import { FiUser, FiCompass, FiExternalLink, FiLayout, FiLayers, FiShield } from 'react-icons/fi';
import { FaGraduationCap, FaBriefcase, FaMapMarkerAlt, FaGithub } from 'react-icons/fa';
import { PERSONAL_INFO, DEVELOPMENT_VALUES } from '../config/portfolioData';

const VALUE_ICONS = {
  responsive: FiLayout,
  component: FiLayers,
  integrity: FiShield,
};

export default function About() {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-24 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <FiUser className="w-3.5 h-3.5" />
            <span>Background & Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight">
            Engineering with focus, curiosity, and practical rigor.
          </h2>
        </div>

        {/* 2-Column Editorial Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Natural Written Narrative */}
          <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-ink-muted leading-relaxed">
            <p className="text-ink font-medium text-base sm:text-lg">
              {PERSONAL_INFO.bioParagraph1}
            </p>
            <p>
              {PERSONAL_INFO.bioParagraph2}
            </p>
            <p>
              {PERSONAL_INFO.bioParagraph3}
            </p>

            {/* Current Learning Horizon (Compact minimal layout without fake progress bars) */}
            <div className="mt-8 pt-6 border-t border-canvas-border">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-brand-700 mb-3">
                <FiCompass className="w-4 h-4" />
                <span>Current Learning Horizon</span>
              </div>
              <p className="text-xs sm:text-sm text-ink leading-relaxed">
                Advancing in <span className="font-semibold text-ink">MERN Full-Stack Development</span> (Node.js, Express, MongoDB, React),
                strengthening competitive problem-solving in <span className="font-semibold text-ink">C++</span>, and exploring advanced component patterns.
              </p>
            </div>
          </div>

          {/* Right Column: Detailed Developer Profile & Academic Block (Moved from Hero) */}
          <div className="lg:col-span-5 w-full">
            <div className="p-6 sm:p-7 rounded-2xl bg-canvas-pure border border-canvas-border shadow-subtle space-y-5">
              
              <div className="flex items-center justify-between pb-4 border-b border-canvas-border">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-brand-700 font-semibold block">
                    Developer Profile
                  </span>
                  <h3 className="text-lg font-bold text-ink tracking-tight mt-0.5">
                    Gurpreet Singh
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-ink text-white font-mono font-bold text-xs flex items-center justify-center">
                  GS
                </div>
              </div>

              {/* Verified Facts */}
              <div className="space-y-3.5 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-canvas-subtle flex items-center justify-center text-ink-muted mt-0.5 shrink-0">
                    <FaGraduationCap className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-ink-subtle uppercase font-semibold tracking-wider block text-[10px]">
                      Academic Education
                    </span>
                    <p className="font-semibold text-ink mt-0.5">
                      {PERSONAL_INFO.degree}
                    </p>
                    <p className="text-ink-muted">
                      {PERSONAL_INFO.university} ({PERSONAL_INFO.graduationPeriod})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-canvas-subtle flex items-center justify-center text-ink-muted mt-0.5 shrink-0">
                    <FaBriefcase className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-ink-subtle uppercase font-semibold tracking-wider block text-[10px]">
                      Current Role
                    </span>
                    <p className="font-semibold text-ink mt-0.5">
                      {PERSONAL_INFO.currentRole.title}
                    </p>
                    <p className="text-ink-muted">
                      {PERSONAL_INFO.currentRole.company} — {PERSONAL_INFO.currentRole.status}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-canvas-subtle flex items-center justify-center text-ink-muted mt-0.5 shrink-0">
                    <FaMapMarkerAlt className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-ink-subtle uppercase font-semibold tracking-wider block text-[10px]">
                      Location
                    </span>
                    <p className="font-semibold text-ink mt-0.5">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Technologies in Active Use */}
              <div className="pt-3 border-t border-canvas-border">
                <span className="text-[10px] font-mono uppercase tracking-widest text-ink-subtle font-semibold block mb-2">
                  Primary Stack Focus
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['React.js', 'Tailwind CSS', 'Vite', 'JavaScript (ES6+)', 'C++', 'C', 'Git/GitHub'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs font-medium rounded-md bg-canvas-subtle text-ink border border-canvas-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* GitHub Anchor */}
              <div className="pt-1">
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-canvas-subtle hover:bg-brand-50 border border-canvas-border hover:border-brand-200 transition-colors text-xs font-semibold text-ink hover:text-brand-700"
                >
                  <div className="flex items-center gap-2">
                    <FaGithub className="w-4 h-4 text-ink" />
                    <span>github.com/gurpreetsingh8936069690-web</span>
                  </div>
                  <FiExternalLink className="w-3.5 h-3.5 text-ink-muted" />
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Development Values — Distinctive Layout (Redesigned away from 3 identical oversized cards) */}
        <div className="mt-14 pt-10 border-t border-canvas-border">
          <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block mb-6">
            Core Development Principles
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEVELOPMENT_VALUES.map((val) => {
              const Icon = VALUE_ICONS[val.iconKey] || FiShield;
              return (
                <div
                  key={val.title}
                  className="p-5 rounded-xl bg-canvas-pure border border-canvas-border shadow-subtle hover:border-brand-300 transition-all duration-200 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-canvas-subtle text-brand-700 flex items-center justify-center mb-3 group-hover:bg-brand-50 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-ink mb-1.5">
                    {val.title}
                  </h4>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
