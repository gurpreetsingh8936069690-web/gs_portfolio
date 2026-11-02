import React from 'react';
import { FaUsers, FaAward } from 'react-icons/fa';
import { FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { LEADERSHIP_AND_HACKATHONS } from '../config/portfolioData';

export default function LeadershipExperience() {
  const leadershipItems = LEADERSHIP_AND_HACKATHONS.filter((item) => !item.type.includes('Hackathon'));
  const hackathonItems = LEADERSHIP_AND_HACKATHONS.filter((item) => item.type.includes('Hackathon'));

  return (
    <section id="leadership" className="py-14 sm:py-20 lg:py-24 bg-canvas-pure border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <FaUsers className="w-3.5 h-3.5" />
            <span>Campus & Competitive Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight">
            Leadership & Hackathon Experience
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            Organizing major university initiatives, anchoring state-level job fairs, and participating
            in collaborative technical hackathons.
          </p>
        </div>

        {/* Part 1: Campus Leadership & Event Coordination */}
        <div className="space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block">
            Event Management & Campus Leadership
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {leadershipItems.map((item, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-canvas border border-canvas-border shadow-subtle hover:border-brand-300 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-ink-muted">
                      {item.period}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-canvas-subtle text-ink-muted text-[11px] font-semibold border border-canvas-border">
                      {item.role}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-ink tracking-tight">
                      {item.organization}
                    </h3>
                    <p className="text-xs text-brand-700 font-semibold mt-0.5">
                      {item.type}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <div className="pt-2 space-y-1.5 border-t border-canvas-border/60">
                      {item.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-ink-soft">
                          <FiCheckCircle className="w-3.5 h-3.5 text-brand-600 mt-0.5 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-canvas-border/50 flex items-center justify-between text-[11px] text-ink-subtle">
                  <span>{item.location}</span>
                  <span className="font-semibold text-ink-muted">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Hackathon Participations */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-canvas-border">
          <div className="max-w-2xl mb-6">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-700 font-semibold block mb-1">
              Hackathon Participations
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-ink">
              Collaborative Problem Solving & Prototyping
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted mt-1">
              Intensive technical hackathons focused on rapid software prototyping and team collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {hackathonItems.map((h, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-canvas border border-canvas-border shadow-subtle hover:border-indigo-300 transition-all duration-200 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-ink-muted">
                    {h.period}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[11px] font-semibold border border-indigo-200">
                    {h.role}
                  </span>
                </div>

                <h4 className="text-base font-bold text-ink">
                  {h.organization}
                </h4>

                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {h.description}
                </p>

                {h.highlights && h.highlights.length > 0 && (
                  <div className="pt-2 border-t border-canvas-border/60">
                    {h.highlights.map((hl, hlIdx) => (
                      <div key={hlIdx} className="flex items-center gap-2 text-xs text-ink-soft">
                        <FaAward className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
