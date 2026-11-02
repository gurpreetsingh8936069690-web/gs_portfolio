import React from 'react';
import { FaUsers, FaAward } from 'react-icons/fa';
import { FiCheck } from 'react-icons/fi';
import { LEADERSHIP_AND_HACKATHONS } from '../config/portfolioData';

export default function LeadershipExperience() {
  const leadershipItems = LEADERSHIP_AND_HACKATHONS.filter((item) => !item.type.includes('Hackathon'));
  const hackathonItems = LEADERSHIP_AND_HACKATHONS.filter((item) => item.type.includes('Hackathon'));

  return (
    <section id="leadership" className="py-8 sm:py-10 lg:py-12 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <FaUsers className="w-3.5 h-3.5" />
            <span>Campus & Competitive Work</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Leadership & Hackathon Experience
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
            University event management, state job fair anchoring, and technical hackathon participations.
          </p>
        </div>

        {/* 2-Column Split: Campus Leadership on Left, Hackathons on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Campus Leadership & Event Organization (Clean Event List, No Boxes) */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block border-b border-canvas-border pb-2">
              Campus Leadership & Event Coordination
            </span>

            <div className="divide-y divide-canvas-border/80">
              {leadershipItems.map((item, idx) => (
                <div
                  key={idx}
                  className="py-3 sm:py-3.5 group hover:translate-x-1 transition-transform duration-150"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h3 className="text-sm sm:text-base font-bold text-ink group-hover:text-brand-700 transition-colors">
                      {item.organization}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-ink-muted shrink-0">
                      <span className="text-brand-700 font-semibold">{item.role}</span>
                      <span>•</span>
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <p className="text-xs text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Hackathon Participations (Clean Event List, No Boxes) */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-indigo-700 font-semibold block border-b border-canvas-border pb-2">
              Hackathon Participations
            </span>

            <div className="divide-y divide-canvas-border/80">
              {hackathonItems.map((h, idx) => (
                <div
                  key={idx}
                  className="py-3 sm:py-3.5 group hover:translate-x-1 transition-transform duration-150"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h4 className="text-sm sm:text-base font-bold text-ink group-hover:text-indigo-700 transition-colors">
                      {h.organization}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-ink-muted shrink-0">
                      <span className="text-indigo-700 font-semibold">{h.role}</span>
                      <span>•</span>
                      <span>{h.period}</span>
                    </div>
                  </div>

                  <p className="text-xs text-ink-muted leading-relaxed">
                    {h.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
