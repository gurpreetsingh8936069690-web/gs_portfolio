import React from 'react';
import { Layout, Component, ShieldCheck, Compass } from 'lucide-react';
import { FaGraduationCap, FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa';
import { PERSONAL_INFO, DEVELOPMENT_VALUES } from '../config/portfolioData';

// Core Development Principles: Exclusively using Lucide React icons
const VALUE_ICONS = {
  responsive: Layout,
  component: Component,
  integrity: ShieldCheck,
};

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-8 sm:py-10 lg:py-12 bg-canvas border-b border-canvas-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Clean title without top badges */}
        <div className="max-w-3xl mb-5 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Engineering with focus, curiosity, and practical thinking.
          </h2>
        </div>

        {/* 2-Column Editorial Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Column: Natural Written Narrative */}
          <div className="lg:col-span-7 space-y-3 text-xs sm:text-sm text-ink-muted leading-relaxed">
            <p className="text-ink font-medium text-sm sm:text-base leading-snug">
              {PERSONAL_INFO.bioParagraph1}
            </p>
            <p>
              {PERSONAL_INFO.bioParagraph2}
            </p>
            <p>
              {PERSONAL_INFO.bioParagraph3}
            </p>

            {/* Currently Learning with Lucide Compass Icon */}
            <div className="pt-3 border-t border-canvas-border/80">
              <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-1">
                <Compass className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Currently Learning</span>
              </div>
              <p className="text-xs text-ink leading-relaxed">
                Advancing in <span className="font-semibold text-ink">MERN Full-Stack Development</span> (Node.js, Express, MongoDB, React),
                strengthening competitive problem-solving in <span className="font-semibold text-ink">C++</span>, and exploring modern web standards.
              </p>
            </div>
          </div>

          {/* Right Column: Developer Profile (No GitHub link, humanized stack summary) */}
          <div className="lg:col-span-5 w-full">
            <div className="p-4 sm:p-5 rounded-xl bg-canvas-pure border border-canvas-border shadow-subtle space-y-3">
              
              <div className="flex items-center justify-between pb-2.5 border-b border-canvas-border">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-semibold block">
                    Developer Profile
                  </span>
                  <h3 className="text-base font-bold text-ink tracking-tight">
                    Gurpreet Singh
                  </h3>
                </div>
                <div className="w-7 h-7 rounded-lg bg-ink text-canvas-pure font-mono font-bold text-xs flex items-center justify-center">
                  GS
                </div>
              </div>

              {/* Verified Facts */}
              <div className="space-y-2 text-xs">
                <div className="flex items-start gap-2.5">
                  <FaGraduationCap className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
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
                  <FaBriefcase className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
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
                  <FaMapMarkerAlt className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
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

              {/* Humanized Technology Summary */}
              <div className="pt-2.5 border-t border-canvas-border text-xs text-ink-muted">
                <span className="text-[10px] font-mono uppercase tracking-widest text-ink-subtle font-semibold block mb-1">
                  Technologies I Work With
                </span>
                <p className="text-[11px] sm:text-xs leading-relaxed text-ink-soft">
                  I primarily build responsive web interfaces using <span className="font-semibold text-ink">React</span>, <span className="font-semibold text-ink">Tailwind CSS</span>, and <span className="font-semibold text-ink">Vite</span>. For problem solving and procedural computing, I work with <span className="font-semibold text-ink">JavaScript</span>, <span className="font-semibold text-ink">C++</span>, and <span className="font-semibold text-ink">C</span>, using <span className="font-semibold text-ink">Git</span> for version control.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Core Development Principles: Strictly Using Lucide React Icons */}
        <div className="mt-6 pt-5 sm:mt-7 sm:pt-6 border-t border-canvas-border">
          <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block mb-3">
            Core Development Principles
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-canvas-border">
            {DEVELOPMENT_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[val.iconKey] || ShieldCheck;
              return (
                <div
                  key={val.title}
                  className={`py-2 md:py-0 ${idx === 0 ? 'md:pr-5' : idx === 1 ? 'md:px-5' : 'md:pl-5'} group transition-colors`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 stroke-[1.75] text-brand-600 dark:text-brand-400 shrink-0" />
                    <h4 className="text-xs sm:text-sm font-bold text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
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
