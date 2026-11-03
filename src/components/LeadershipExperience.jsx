import React from 'react';
import { LEADERSHIP_AND_HACKATHONS } from '../config/portfolioData';

export default function LeadershipExperience() {
  const leadershipItems = LEADERSHIP_AND_HACKATHONS.filter((item) => item.type !== 'Hackathon');
  const hackathonItems = LEADERSHIP_AND_HACKATHONS.filter((item) => item.type === 'Hackathon');

  return (
    <section id="leadership" className="py-8 sm:py-10 lg:py-12 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Clean title without top badges */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Leadership & Hackathon Experience
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
            University event management, state job fair anchoring, and technical hackathon participations.
          </p>
        </div>

        {/* 2-Column Split: Campus Leadership on Left, Hackathons on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Campus Leadership & Event Coordination */}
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
                    <h3 className="text-sm sm:text-base font-bold text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {item.organization}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-ink-muted shrink-0">
                      <span className="text-brand-600 dark:text-brand-400 font-semibold">{item.role}</span>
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

          {/* Column 2: Hackathons (Confirmed Entries Only) */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-semibold block border-b border-canvas-border pb-2">
              Hackathons
            </span>

            <div className="divide-y divide-canvas-border/80">
              {hackathonItems.map((h, idx) => (
                <div
                  key={idx}
                  className="py-3 sm:py-3.5 group hover:translate-x-1 transition-transform duration-150"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h3 className="text-sm sm:text-base font-bold text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {h.title || h.organization}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-ink-muted shrink-0">
                      <span className="text-brand-600 dark:text-brand-400 font-semibold">{h.period}</span>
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
