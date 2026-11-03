import React from 'react';
import { FiCheck, FiCalendar } from 'react-icons/fi';
import { INTERNSHIP_EXPERIENCE } from '../config/portfolioData';

export default function InternshipExperience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 py-8 sm:py-10 lg:py-12 bg-[#EAF1FF] dark:bg-[#131E31] border-b border-[#D4E3FA] dark:border-[#1E2E48]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Clean title without top badges */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Internship Experience
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
            Hands-on software development experience building production-ready web interfaces,
            modular components, and responsive client platforms.
          </p>
        </div>

        {/* Clean Timeline / Vertical Experience List */}
        <div className="max-w-4xl space-y-6">
          {INTERNSHIP_EXPERIENCE.map((exp, idx) => (
            <div
              key={idx}
              className="group p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1A2840] border border-[#D4E3FA] dark:border-[#263C5F] shadow-sm hover:border-brand-400 dark:hover:border-brand-400 transition-all duration-200"
            >
              {/* Header: Company & Role */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {exp.organization} <span className="text-ink-muted font-normal">—</span> {exp.role}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
                  <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EAF1FF] dark:bg-[#203454] text-brand-700 dark:text-brand-300 font-semibold">
                    <FiCalendar className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                    <span>{exp.period}</span>
                  </span>
                  <span>•</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{exp.status}</span>
                </div>
              </div>

              {/* Brief narrative */}
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mb-3">
                {exp.description}
              </p>

              {/* Responsibilities list */}
              <div className="space-y-1.5 mb-3">
                {exp.responsibilities.map((resp, rIdx) => (
                  <div key={rIdx} className="flex items-start gap-2 text-xs text-ink-soft">
                    <FiCheck className="w-3.5 h-3.5 text-brand-600 mt-0.5 shrink-0" />
                    <span>{resp}</span>
                  </div>
                ))}
              </div>

              {/* Applied Technologies */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-ink-subtle font-semibold mr-1">
                  Stack:
                </span>
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-[#F5F8FF] dark:bg-[#202F48] border border-[#D8E4F8] dark:border-[#263C5F] text-brand-700 dark:text-brand-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
