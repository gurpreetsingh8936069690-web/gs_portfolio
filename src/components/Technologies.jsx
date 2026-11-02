import React, { useState } from 'react';
import {
  SiJavascript,
  SiCplusplus,
  SiC,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiPostman,
  SiArduino,
  SiFigma,
} from 'react-icons/si';
import { FaJava, FaGithub, FaDatabase, FaCss3Alt } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { FiLayers } from 'react-icons/fi';
import { TECHNOLOGIES_WORKED_WITH } from '../config/portfolioData';

// Map icon keys directly to official React Icons components
const TECH_ICON_MAP = {
  javascript: SiJavascript,
  cpp: SiCplusplus,
  c: SiC,
  java: FaJava,
  react: SiReact,
  tailwind: SiTailwindcss,
  html5: SiHtml5,
  css3: FaCss3Alt,
  vite: SiVite,
  nodejs: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  database: FaDatabase,
  git: SiGit,
  github: FaGithub,
  vscode: VscVscode,
  postman: SiPostman,
  arduino: SiArduino,
  figma: SiFigma,
};

export default function Technologies() {
  const [hoveredTech, setHoveredTech] = useState(null);

  return (
    <section id="technologies" className="py-14 sm:py-20 lg:py-24 bg-canvas-pure border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <FiLayers className="w-3.5 h-3.5" />
            <span>Practical Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight">
            Technologies I Use & Have Worked With
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            The programming languages, libraries, platforms, and developer utilities I have actively utilized
            across projects, coursework, and internship tasks.
          </p>
        </div>

        {/* Grouped Technology Collections */}
        <div className="space-y-10 sm:space-y-12">
          {TECHNOLOGIES_WORKED_WITH.map((group) => (
            <div key={group.category} className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold">
                  {group.category}
                </span>
                <div className="flex-1 h-px bg-canvas-border/70" />
              </div>

              {/* Responsive Technology Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {group.items.map((tech) => {
                  const Icon = TECH_ICON_MAP[tech.iconKey] || FiLayers;
                  const isHovered = hoveredTech === tech.name;

                  return (
                    <div
                      key={tech.name}
                      onMouseEnter={() => setHoveredTech(tech.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                      className="group flex items-center gap-3 p-3 sm:p-3.5 rounded-xl bg-canvas border border-canvas-border shadow-subtle hover:border-brand-300 hover:bg-canvas-pure hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                    >
                      <div
                        className="w-8 h-8 rounded-lg bg-canvas-subtle flex items-center justify-center shrink-0 transition-colors"
                        style={{
                          color: isHovered ? tech.brandColor : undefined,
                        }}
                      >
                        <Icon
                          className="w-4 h-4 transition-transform group-hover:scale-110"
                          style={{
                            color: isHovered ? tech.brandColor : '#52525B',
                          }}
                        />
                      </div>
                      <div className="overflow-hidden">
                        <span className="text-xs sm:text-sm font-semibold text-ink group-hover:text-brand-700 transition-colors block truncate">
                          {tech.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footnote reassurance */}
        <div className="mt-12 pt-6 border-t border-canvas-border/60 flex items-center justify-between text-xs text-ink-subtle">
          <span>* Only verified technologies with hands-on application are listed.</span>
          <span className="font-mono text-[11px] text-ink-muted">Zero artificial percentage bars</span>
        </div>

      </div>
    </section>
  );
}
