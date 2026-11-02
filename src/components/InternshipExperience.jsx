import React from 'react';
import { FaBriefcase } from 'react-icons/fa';
import { FiCheckCircle, FiMapPin, FiCalendar, FiArrowRight } from 'react-icons/fi';
import { INTERNSHIP_EXPERIENCE } from '../config/portfolioData';

export default function InternshipExperience() {
  return (
    <section id="internship" className="relative py-14 sm:py-20 lg:py-24 bg-canvas border-b border-canvas-border">
      {/* Anchor target for navbar 'Experience' link */}
      <div id="experience" className="absolute -top-20" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <FaBriefcase className="w-3.5 h-3.5" />
            <span>Professional Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight">
            Internship Experience
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            Hands-on software development experience building production-ready web interfaces,
            modular components, and responsive client platforms.
          </p>
        </div>

        {/* Editorial Internship Card */}
        <div className="space-y-6">
          {INTERNSHIP_EXPERIENCE.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-9 rounded-2xl bg-canvas-pure border border-canvas-border shadow-card hover:border-brand-300 transition-all duration-200"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Meta Column (Role, Company, Period, Location) */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {exp.status}
                    </span>
                    <span className="text-xs text-ink-subtle">•</span>
                    <span className="text-xs font-mono text-ink-muted">
                      {exp.type}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-base font-semibold text-brand-700 mt-0.5">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="space-y-1 text-xs text-ink-muted pt-1">
                    <div className="flex items-center gap-1.5">
                      <FiCalendar className="w-3.5 h-3.5 text-ink-subtle" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiMapPin className="w-3.5 h-3.5 text-ink-subtle" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Verified Tech Used */}
                  <div className="pt-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-ink-subtle font-semibold block mb-2">
                      Technologies Applied
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-xs font-medium rounded-md bg-canvas-subtle text-ink border border-canvas-border"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Narrative & Key Deliverables Column */}
                <div className="lg:col-span-8 space-y-4 lg:pl-8 lg:border-l lg:border-canvas-border">
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="pt-2 space-y-2.5">
                    <span className="text-xs font-mono uppercase tracking-wider font-semibold text-ink-soft block">
                      Core Responsibilities & Deliverables
                    </span>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted">
                          <FiCheckCircle className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Connected Work Link */}
                  <div className="pt-4 flex items-center gap-2 text-xs font-semibold text-brand-700">
                    <span>Delivered project: The Consistent Academy Platform Redesign</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
