import React from 'react';
import { FaDatabase, FaJava, FaGithub } from 'react-icons/fa';
import {
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiVite,
  SiGit,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FiLayers, FiCode, FiCpu } from 'react-icons/fi';
import { LuCode, LuMonitor, LuServer, LuWrench, LuCpu } from 'react-icons/lu';
import TiltCard from './TiltCard';

const SKILL_SECTIONS = [
  {
    category: "Programming Languages",
    icon: LuCode,
    headerColor: "text-blue-600 dark:text-blue-400",
    items: [
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Java", icon: FaJava, color: "#ED8B00" },
    ],
  },
  {
    category: "Frontend Development",
    icon: LuMonitor,
    headerColor: "text-cyan-600 dark:text-cyan-400",
    items: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
  },
  {
    category: "Backend & Database",
    icon: LuServer,
    headerColor: "text-emerald-600 dark:text-emerald-400",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "currentColor", isAdaptive: true },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    category: "Developer Tools",
    icon: LuWrench,
    headerColor: "text-amber-600 dark:text-amber-400",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "currentColor", isAdaptive: true },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
    ],
  },
  {
    category: "Computer Science Fundamentals",
    icon: LuCpu,
    headerColor: "text-purple-600 dark:text-purple-400",
    items: [
      { name: "Data Structures", icon: FiCode, color: "#10B981" },
      { name: "OOP", icon: FiLayers, color: "#6366F1" },
      { name: "Database Systems", icon: FaDatabase, color: "#3B82F6" },
      { name: "Operating Systems", icon: FiCpu, color: "#8B5CF6" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12 bg-white/80 dark:bg-[#17243A]/80 border-b border-[#D8E4F8] dark:border-[#202F48]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Signature Decorative Section Badge Header */}
        <div
          data-sr="top"
          className="flex justify-center mb-6 lg:mb-8"
        >
          <div className="flex items-center">
            <span className="w-16 sm:w-24 h-[2px] bg-gradient-to-r from-transparent to-pink-500/70"></span>
            <span className="bg-white dark:bg-[#151c38] text-ink dark:text-white px-5 py-2 text-xs sm:text-sm font-bold tracking-widest rounded-xl border border-pink-500/40 shadow-sm uppercase">
              SKILLS
            </span>
            <span className="w-16 sm:w-24 h-[2px] bg-gradient-to-l from-transparent to-violet-500/70"></span>
          </div>
        </div>

        {/* Section Headline */}
        <div
          data-sr="top"
          data-sr-delay="100"
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink dark:text-white tracking-tight">
            Technical Skills & Capabilities
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted dark:text-gray-300 leading-relaxed">
            Core programming languages, frontend stack, backend technologies, developer tools, and computer science fundamentals.
          </p>
        </div>

        {/* 5 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5 sm:gap-6 items-stretch">
          {SKILL_SECTIONS.map((sec, idx) => {
            const CategoryIcon = sec.icon;
            return (
              <TiltCard key={sec.category} maxTilt={9} scale={1.02} className="h-full">
                <div
                  data-sr="bottom"
                  data-sr-delay={idx * 60}
                  className="h-full flex flex-col rounded-2xl bg-[#F8FAFC] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#2C3E55] p-4 sm:p-5 shadow-xs hover:shadow-md hover:border-brand-400/60 dark:hover:border-brand-400/60 transition-all duration-200"
                >
                  {/* Category Card Header */}
                  <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#E2E8F0] dark:border-[#2C3E55] min-h-[46px]">
                    <div className="flex items-center gap-2 min-w-0">
                      <CategoryIcon className={`w-4 h-4 shrink-0 ${sec.headerColor}`} />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-ink leading-snug">
                        {sec.category}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-[#17243A] text-ink-muted border border-[#E2E8F0] dark:border-[#2C3E55] shrink-0">
                      {sec.items.length}
                    </span>
                  </div>

                  {/* Skills Inside Category Card (Clean single-line without bottom subtitles) */}
                  <div className="pt-3.5 space-y-2 flex-1 flex flex-col justify-start">
                    {sec.items.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <div
                          key={skill.name}
                          className="group flex items-center gap-2.5 py-2 px-2.5 rounded-xl bg-white dark:bg-[#17243A] hover:bg-white dark:hover:bg-[#202F48] border border-[#E5EDF7] dark:border-[#283952] hover:border-brand-400 dark:hover:border-brand-400 transition-all cursor-default shadow-2xs"
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                              skill.isAdaptive ? 'text-ink' : ''
                            }`}
                            style={!skill.isAdaptive ? { color: skill.color } : undefined}
                          />
                          <span className="text-xs font-semibold text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">
                            {skill.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
