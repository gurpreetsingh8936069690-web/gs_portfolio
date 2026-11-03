import React from 'react';
import { FiLayout, FiLayers, FiCheckCircle, FiCompass } from 'react-icons/fi';
import { FaGraduationCap, FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa';
import { PERSONAL_INFO, DEVELOPMENT_VALUES } from '../config/portfolioData';

// Core Development Principles: Using React Icons
const VALUE_ICONS = {
  responsive: FiLayout,
  component: FiLayers,
  integrity: FiCheckCircle,
};

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-8 sm:py-10 lg:py-12 bg-white dark:bg-[#17243A] border-b border-[#D8E4F8] dark:border-[#202F48]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Clean title without decorative tags or badges */}
        <div className="max-w-3xl mb-5 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Engineering with focus, curiosity, and practical discipline.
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

            {/* Currently Learning with React Icons Compass */}
            <div className="pt-3 border-t border-[#D8E4F8] dark:border-[#263F65]">
              <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-1">
                <FiCompass className="w-3.5 h-3.5" />
                <span>Currently Learning</span>
              </div>
              <p className="text-xs text-ink leading-relaxed">
                Advancing in <span className="font-semibold text-ink">MERN Full-Stack Development</span> (Node.js, Express, MongoDB, React),
                strengthening competitive problem-solving in <span className="font-semibold text-ink">C++</span>, and exploring modern web standards.
              </p>
            </div>
          </div>

          {/* Right Column: Developer Profile (No labels, no GitHub link) */}
          <div className="lg:col-span-5 w-full">
            <div className="p-4 sm:p-5 rounded-xl bg-[#F5F8FF] dark:bg-[#202F48] border border-[#DCE6F5] dark:border-[#2E4366] shadow-sm space-y-3">
              
              <div className="pb-2.5 border-b border-[#DCE6F5] dark:border-[#2E4366]">
                <h3 className="text-base font-bold text-ink tracking-tight">
                  Gurpreet Singh
                </h3>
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
              <div className="pt-2.5 border-t border-[#DCE6F5] dark:border-[#2E4366] text-xs text-ink-muted">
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

        {/* Core Development Principles: Exclusively using React Icons */}
        <div className="mt-6 pt-5 sm:mt-7 sm:pt-6 border-t border-[#D8E4F8] dark:border-[#263F65]">
          <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block mb-3">
            Core Development Principles
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D8E4F8] dark:divide-[#263F65]">
            {DEVELOPMENT_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[val.iconKey] || FiCheckCircle;
              return (
                <div
                  key={val.title}
                  className={`py-2 md:py-0 ${idx === 0 ? 'md:pr-5' : idx === 1 ? 'md:px-5' : 'md:pl-5'} group transition-colors`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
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
