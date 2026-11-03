import React, { useState, useMemo } from 'react';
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
import { FiSliders } from 'react-icons/fi';
import { TECHNOLOGIES_WORKED_WITH } from '../config/portfolioData';

// Map icon keys to official React Icons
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

const FILTER_CATEGORIES = [
  'All Technologies',
  'Programming Languages',
  'Frontend Development',
  'Backend Development',
  'Database',
  'Development Tools',
  'Design & Collaboration',
];

export default function Technologies() {
  const [activeFilter, setActiveFilter] = useState('All Technologies');

  // Filter items based on active category
  const filteredItems = useMemo(() => {
    if (activeFilter === 'All Technologies') {
      return TECHNOLOGIES_WORKED_WITH.flatMap((group) => group.items);
    }
    const matchingGroup = TECHNOLOGIES_WORKED_WITH.find(
      (group) => group.category === activeFilter
    );
    return matchingGroup ? matchingGroup.items : [];
  }, [activeFilter]);

  return (
    <section
      id="technologies"
      className="py-6 sm:py-8 lg:py-10 bg-white dark:bg-[#17243A] border-b border-[#D8E4F8] dark:border-[#202F48]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Clean title without upper-right description or top badge */}
        <div className="mb-5 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
            Technologies I Use & Have Worked With
          </h2>
        </div>

        {/* Compact Text-Based Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 mb-5 scrollbar-none">
          {FILTER_CATEGORIES.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-ink-muted hover:text-brand-600 dark:hover:text-brand-400 bg-[#F5F8FF] dark:bg-[#202F48] border border-[#DCE6F5] dark:border-[#2C4164]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean Static Technologies Grid: No auto-scrolling animation, compact & easy to scan */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {filteredItems.map((tech) => {
            const Icon = TECH_ICON_MAP[tech.iconKey] || FiSliders;
            const isAdaptive = tech.name === 'GitHub' || tech.name === 'Express.js';
            return (
              <div
                key={tech.name}
                className="group flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#F5F8FF] dark:bg-[#202F48] border border-[#DCE6F5] dark:border-[#2C4164] shadow-xs hover:border-brand-400 dark:hover:border-brand-400 hover:shadow-sm transition-all duration-150 cursor-default"
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    isAdaptive ? 'text-ink' : ''
                  }`}
                  style={!isAdaptive && tech.brandColor ? { color: tech.brandColor } : undefined}
                />
                <span className="text-xs font-medium text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
