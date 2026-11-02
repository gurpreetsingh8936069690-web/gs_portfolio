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
    <section id="about" className="py-8 sm:py-10 lg:py-12 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <FiUser className="w-3.5 h-3.5" />
            <span>Background & Profile</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Engineering with focus, curiosity, and practical rigor.
          </h2>
        </div>

        {/* 2-Column Editorial Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Natural Written Narrative */}
          <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-ink-muted leading-relaxed">
            <p className="text-ink font-medium text-sm sm:text-base">
              {PERSONAL_INFO.bioParagraph1}
            </p>
            <p>
              {PERSONAL_INFO.bioParagraph2}
            </p>
            <p>
              {PERSONAL_INFO.bioParagraph3}
            </p>

            {/* Current Learning Horizon (Compact minimal layout) */}
            <div className="pt-4 border-t border-canvas-border">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-brand-700 mb-1.5">
                <FiCompass className="w-3.5 h-3.5" />
                <span>Current Learning Horizon</span>
              </div>
              <p className="text-xs text-ink leading-relaxed">
                Advancing in <span className="font-semibold text-ink">MERN Full-Stack Development</span> (Node.js, Express, MongoDB, React),
                strengthening competitive problem-solving in <span className="font-semibold text-ink">C++</span>, and exploring modern web standards.
              </p>
            </div>
          </div>

          {/* Right Column: Refined Academic & Developer Information Block */}
          <div className="lg:col-span-5 w-full">
            <div className="p-4 sm:p-5 rounded-xl bg-canvas-pure border border-canvas-border shadow-subtle space-y-3.5">
              
              <div className="flex items-center justify-between pb-3 border-b border-canvas-border">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-700 font-semibold block">
                    Developer Profile
                  </span>
                  <h3 className="text-base font-bold text-ink tracking-tight">
                    Gurpreet Singh
                  </h3>
                </div>
                <div className="w-8 h-8 rounded-lg bg-ink text-white font-mono font-bold text-xs flex items-center justify-center">
                  GS
                </div>
              </div>

              {/* Verified Facts */}
              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2.5">
                  <FaGraduationCap className="w-3.5 h-3.5 text-brand-700 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-ink-subtle uppercase font-semibold tracking-wider block text-[10px]">
                      Academic Education
                    </span>
                    <p className="font-semibold text-ink">
                      {PERSONAL_INFO.degree}
                    </p>
                    <p className="text-ink-muted text-[11px]">
                      {PERSONAL_INFO.university} ({PERSONAL_INFO.graduationPeriod})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <FaBriefcase className="w-3.5 h-3.5 text-brand-700 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-ink-subtle uppercase font-semibold tracking-wider block text-[10px]">
                      Current Role
                    </span>
                    <p className="font-semibold text-ink">
                      {PERSONAL_INFO.currentRole.title}
                    </p>
                    <p className="text-ink-muted text-[11px]">
                      {PERSONAL_INFO.currentRole.company} — {PERSONAL_INFO.currentRole.status}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <FaMapMarkerAlt className="w-3.5 h-3.5 text-brand-700 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-ink-subtle uppercase font-semibold tracking-wider block text-[10px]">
                      Location
                    </span>
                    <p className="font-semibold text-ink">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Technologies in Active Use */}
              <div className="pt-2.5 border-t border-canvas-border">
                <span className="text-[10px] font-mono uppercase tracking-widest text-ink-subtle font-semibold block mb-1.5">
                  Primary Stack Focus
                </span>
                <div className="flex flex-wrap gap-1">
                  {['React.js', 'Tailwind CSS', 'Vite', 'JavaScript (ES6+)', 'C++', 'C', 'Git/GitHub'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-medium rounded bg-canvas-subtle text-ink border border-canvas-border/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* GitHub Link */}
              <div className="pt-1">
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-2 rounded-lg bg-canvas-subtle hover:bg-brand-50 border border-canvas-border hover:border-brand-200 transition-colors text-xs font-semibold text-ink hover:text-brand-700"
                >
                  <div className="flex items-center gap-2">
                    <FaGithub className="w-3.5 h-3.5 text-ink" />
                    <span>github.com/gurpreetsingh8936069690-web</span>
                  </div>
                  <FiExternalLink className="w-3 h-3 text-ink-muted" />
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Development Values — Non-Boxy, Clean Separator Layout */}
        <div className="mt-8 pt-6 sm:mt-10 sm:pt-8 border-t border-canvas-border">
          <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block mb-4">
            Development Values
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-canvas-border">
            {DEVELOPMENT_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[val.iconKey] || FiShield;
              return (
                <div
                  key={val.title}
                  className={`py-3 md:py-0 ${idx === 0 ? 'md:pr-6' : idx === 1 ? 'md:px-6' : 'md:pl-6'} group transition-colors`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <Icon className="w-3.5 h-3.5 text-brand-700 shrink-0" />
                    <h4 className="text-xs sm:text-sm font-bold text-ink group-hover:text-brand-700 transition-colors">
                      {val.title}
                    </h4>
                  </div>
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
