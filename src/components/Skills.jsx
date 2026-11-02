import React from 'react';
import { Code2, Wrench, Database, Terminal, CheckCircle2, Cpu } from 'lucide-react';
import { SKILL_GROUPS } from '../config/portfolioData';

const CATEGORY_ICONS = {
  'Core Languages': Terminal,
  'Web Technologies': Code2,
  'Developer Tools & Workflow': Wrench,
  'Computer Science Fundamentals': Database,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 lg:py-36 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            Pragmatic tools, honest proficiencies.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
            Organized strictly around actual project implementations, coursework, and internship tasks.
            Presented without inflated claims or arbitrary percentages.
          </p>
        </div>

        {/* Categories Grid (2x2 Balanced Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {SKILL_GROUPS.map((group) => {
            const Icon = CATEGORY_ICONS[group.title] || Code2;
            return (
              <div
                key={group.title}
                className="bg-canvas-pure rounded-2xl border border-canvas-border p-6 sm:p-8 shadow-card flex flex-col justify-between transition-all duration-200 hover:border-brand-200"
              >
                <div>
                  {/* Category Title & Icon */}
                  <div className="flex items-center gap-3 pb-6 border-b border-canvas-border">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-ink tracking-tight">
                        {group.title}
                      </h3>
                      <p className="text-xs text-ink-muted">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="pt-6 space-y-3.5">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-start justify-between gap-4 p-3 rounded-xl bg-canvas-subtle/70 border border-canvas-border/80 hover:bg-canvas-subtle transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                          <span className="text-sm font-semibold text-ink">
                            {skill.name}
                          </span>
                        </div>
                        {skill.note && (
                          <span className="text-xs text-ink-muted text-right max-w-[180px] sm:max-w-none">
                            {skill.note}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Micro Category Footnote */}
                <div className="mt-6 pt-4 border-t border-canvas-border/60 flex items-center justify-between text-xs text-ink-subtle">
                  <span>Verified in codebase</span>
                  <span className="font-mono text-[11px]">Active</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded Systems Callout Strip */}
        <div className="mt-10 p-6 rounded-2xl bg-canvas-pure border border-canvas-border shadow-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-ink">
                Hardware & Microcontroller Exposure
              </h4>
              <p className="text-xs text-ink-muted">
                ESP8266, ESP-12E, Arduino IDE, GPIO routing, PWM motor control, and sensor telemetry.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-medium px-3 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
            Hardware Systems
          </span>
        </div>

      </div>
    </section>
  );
}
