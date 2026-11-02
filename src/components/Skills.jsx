import React from 'react';
import { FaTerminal, FaCode, FaWrench, FaDatabase } from 'react-icons/fa';
import { FiCheckCircle, FiCpu } from 'react-icons/fi';
import { SKILL_GROUPS } from '../config/portfolioData';

const CATEGORY_ICONS = {
  'Core Languages': FaTerminal,
  'Web Technologies': FaCode,
  'Developer Tools & Workflow': FaWrench,
  'Computer Science Fundamentals': FaDatabase,
};

export default function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-20 lg:py-24 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <FaCode className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight">
            Pragmatic tools, honest proficiencies.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            Organized strictly around actual project implementations, coursework, and internship tasks.
            Presented without inflated claims or arbitrary percentages.
          </p>
        </div>

        {/* Structured Editorial Skill Map (2x2 Balanced Layout with Distinctive Hierarchy) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_GROUPS.map((group) => {
            const Icon = CATEGORY_ICONS[group.title] || FaCode;
            return (
              <div
                key={group.title}
                className="bg-canvas-pure rounded-2xl border border-canvas-border p-5 sm:p-7 shadow-subtle hover:border-brand-300 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 pb-4 border-b border-canvas-border">
                    <div className="w-8 h-8 rounded-lg bg-canvas-subtle text-brand-700 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-ink tracking-tight">
                        {group.title}
                      </h3>
                      <p className="text-[11px] text-ink-muted">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Skills List with Practical Context */}
                  <div className="pt-4 space-y-2.5">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-start justify-between gap-3 p-2.5 rounded-lg bg-canvas-subtle/60 hover:bg-canvas-subtle border border-canvas-border/60 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <FiCheckCircle className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                          <span className="text-xs font-semibold text-ink">
                            {skill.name}
                          </span>
                        </div>
                        {skill.note && (
                          <span className="text-[11px] text-ink-muted text-right max-w-[190px]">
                            {skill.note}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-canvas-border/50 flex items-center justify-between text-[11px] text-ink-subtle">
                  <span>Verified in codebase & coursework</span>
                  <span className="font-mono text-[10px] text-brand-700 font-semibold">Active</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded Systems Callout Strip */}
        <div className="mt-8 p-5 rounded-xl bg-canvas-pure border border-canvas-border shadow-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <FiCpu className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-ink">
                Hardware & Microcontroller Exposure
              </h4>
              <p className="text-[11px] sm:text-xs text-ink-muted">
                ESP8266, ESP-12E, Arduino IDE, GPIO routing, PWM motor control, and sensor telemetry.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono font-medium px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
            Hardware Systems
          </span>
        </div>

      </div>
    </section>
  );
}
