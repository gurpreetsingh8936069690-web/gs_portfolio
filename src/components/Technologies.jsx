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

  // Ensure each row has enough duplicated items for a seamless 50% infinite loop
  const ensureSeamlessTrack = (items) => {
    if (!items || items.length === 0) return [];
    let track = [...items];
    while (track.length < 14) {
      track = [...track, ...items];
    }
    // Duplicate the entire set to allow 0% -> -50% seamless repetition
    return [...track, ...track];
  };

  // Split filtered items into Row 1 and Row 2 for bidirectional motion
  const { row1Items, row2Items } = useMemo(() => {
    if (filteredItems.length === 0) return { row1Items: [], row2Items: [] };

    let r1 = [];
    let r2 = [];

    if (filteredItems.length <= 3) {
      // Small set: both rows show all items staggered
      r1 = ensureSeamlessTrack(filteredItems);
      r2 = ensureSeamlessTrack([...filteredItems].reverse());
    } else {
      // Split evenly
      const half = Math.ceil(filteredItems.length / 2);
      r1 = ensureSeamlessTrack(filteredItems.slice(0, half));
      r2 = ensureSeamlessTrack(filteredItems.slice(half));
    }

    return { row1Items: r1, row2Items: r2 };
  }, [filteredItems]);

  return (
    <section id="technologies" className="pt-2 pb-8 sm:pt-4 sm:pb-10 lg:pt-4 lg:pb-12 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header & Subtitle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-700 block mb-1">
              Stack Overview
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
              Technologies I Use & Have Worked With
            </h2>
          </div>
          <p className="text-xs text-ink-muted sm:text-right max-w-sm">
            Continuous bidirectional marquee of verified tools. Hover any row to pause.
          </p>
        </div>

        {/* Compact Text-Based Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 scrollbar-none">
          {FILTER_CATEGORIES.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-ink text-white shadow-sm'
                    : 'text-ink-muted hover:text-ink hover:bg-canvas-subtle border border-transparent'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Bidirectional Infinite Marquee Container */}
        <div className="relative overflow-hidden py-2 marquee-pause">
          
          {/* Subtle edge fade overlays for visual smoothness */}
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-canvas to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-canvas to-transparent z-10 pointer-events-none" />

          {/* Row 1: Moves Left to Right */}
          <div className="mb-2.5 overflow-hidden flex">
            <div className="animate-marquee-ltr gap-2 sm:gap-2.5">
              {row1Items.map((tech, idx) => {
                const Icon = TECH_ICON_MAP[tech.iconKey] || FiSliders;
                return (
                  <div
                    key={`r1-${tech.name}-${idx}`}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-canvas-pure border border-canvas-border shadow-subtle hover:border-brand-300 transition-colors shrink-0 cursor-default"
                  >
                    <Icon
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: tech.brandColor || '#52525B' }}
                    />
                    <span className="text-xs font-semibold text-ink whitespace-nowrap">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Row 2: Moves Right to Left */}
          <div className="overflow-hidden flex">
            <div className="animate-marquee-rtl gap-2 sm:gap-2.5">
              {row2Items.map((tech, idx) => {
                const Icon = TECH_ICON_MAP[tech.iconKey] || FiSliders;
                return (
                  <div
                    key={`r2-${tech.name}-${idx}`}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-canvas-pure border border-canvas-border shadow-subtle hover:border-brand-300 transition-colors shrink-0 cursor-default"
                  >
                    <Icon
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: tech.brandColor || '#52525B' }}
                    />
                    <span className="text-xs font-semibold text-ink whitespace-nowrap">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
