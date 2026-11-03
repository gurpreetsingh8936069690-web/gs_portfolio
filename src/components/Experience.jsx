import React, { useState } from 'react';
import {
  FiBriefcase as Briefcase,
  FiAward as Award,
  FiCalendar as Calendar,
  FiMapPin as MapPin,
  FiCheckCircle as CheckCircle2,
  FiUsers as Users,
  FiCompass as Compass,
  FiMic as Mic,
  FiShield as Shield,
  FiZap as Lightbulb,
} from 'react-icons/fi';
import { EXPERIENCES, HACKATHONS } from '../config/portfolioData';

export default function Experience() {
  const [filter, setFilter] = useState('all');

  return (
    <section id="experience" className="py-20 sm:py-28 lg:py-36 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            Internship, leadership & hackathons.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
            Real responsibilities and verified roles across professional software engineering,
            university campus leadership, and competitive hackathon participation.
          </p>
        </div>

        {/* =========================================================================
            PROFESSIONAL & CAMPUS LEADERSHIP TIMELINE
           ========================================================================= */}
        <div className="space-y-6 sm:space-y-8">
          {EXPERIENCES.map((exp, index) => {
            const isCurrent = exp.status === 'Current';
            return (
              <div
                key={index}
                className={`bg-canvas-pure rounded-2xl border p-6 sm:p-8 shadow-card transition-all duration-200 ${
                  isCurrent ? 'border-brand-300 ring-1 ring-brand-100' : 'border-canvas-border'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Meta Column (Role, Org, Date, Status) */}
                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${
                          isCurrent
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-canvas-subtle text-ink-muted border border-canvas-border'
                        }`}
                      >
                        {exp.status}
                      </span>
                      <span className="text-xs text-ink-subtle">•</span>
                      <span className="text-xs font-mono text-ink-muted">
                        {exp.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-ink tracking-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-brand-700 mt-0.5">
                        {exp.organization}
                      </p>
                    </div>

                    <div className="space-y-1 text-xs text-ink-muted">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-ink-subtle" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-ink-subtle" />
                        <span>{exp.type}</span>
                      </div>
                    </div>
                  </div>

                  {/* Narrative & Highlights Column */}
                  <div className="lg:col-span-8 space-y-4 lg:pl-6 lg:border-l lg:border-canvas-border">
                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {exp.description}
                    </p>

                    {exp.highlights && exp.highlights.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <span className="text-xs font-mono uppercase tracking-wider font-semibold text-ink-soft block">
                          Key Responsibilities & Deliverables
                        </span>
                        <ul className="space-y-2">
                          {exp.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted">
                              <CheckCircle2 className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================================
            HACKATHON PARTICIPATION SECTION
           ========================================================================= */}
        <div className="mt-16 sm:mt-24 pt-16 border-t border-canvas-border">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-2">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Competitive Problem Solving</span>
            </div>
            <h3 className="text-2xl font-bold text-ink tracking-tight">
              Hackathon Participations
            </h3>
            <p className="text-sm text-ink-muted mt-1">
              Intensive, collaborative technical hackathons focused on rapid prototyping and team problem solving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HACKATHONS.map((h, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-canvas-pure border border-canvas-border shadow-card space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded bg-canvas-subtle text-ink-muted border border-canvas-border">
                    {h.type} • {h.year}
                  </span>
                  <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    {h.role}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-ink">
                  {h.title}
                </h4>

                <p className="text-sm text-ink-muted leading-relaxed">
                  {h.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
