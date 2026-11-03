import React from 'react';
import { FaTerminal, FaDatabase, FaJava, FaGithub, FaCss3Alt } from 'react-icons/fa';
import {
  SiJavascript,
  SiCplusplus,
  SiC,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiVite,
  SiGit,
  SiPostman,
  SiArduino,
  SiFigma,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FiLayers, FiCode } from 'react-icons/fi';

const SKILL_SECTIONS = [
  {
    category: "Programming Languages",
    items: [
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "#F7DF1E", note: "Modern web runtime, DOM & async" },
      { name: "C++", icon: SiCplusplus, color: "#00599C", note: "OOP, pointers & algorithms" },
      { name: "C", icon: SiC, color: "#659AD2", note: "Procedural foundations & memory discipline" },
      { name: "Java", icon: FaJava, color: "#ED8B00", note: "Core OOP fundamentals & JVM syntax" },
    ],
  },
  {
    category: "Frontend Development",
    items: [
      { name: "React.js", icon: SiReact, color: "#61DAFB", note: "Components, hooks & state architecture" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", note: "Utility-first responsive layouts" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26", note: "Semantic document structure" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6", note: "Flexbox, CSS Grid & transitions" },
      { name: "Vite", icon: SiVite, color: "#646CFF", note: "Next-gen frontend build tooling" },
    ],
  },
  {
    category: "Developer Tools & Hardware",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032", note: "Branch management & version tracking" },
      { name: "GitHub", icon: FaGithub, color: "currentColor", isAdaptive: true, note: "Repository management & deployment" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC", note: "Primary IDE & debugging" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37", note: "REST API testing & inspection" },
      { name: "Arduino IDE", icon: SiArduino, color: "#00979D", note: "ESP8266 firmware & serial telemetry" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E", note: "Design review & layout translation" },
    ],
  },
  {
    category: "Computer Science Fundamentals",
    items: [
      { name: "OOP", icon: FiLayers, color: "#6366F1", note: "Inheritance, encapsulation & modularity" },
      { name: "Data Structures", icon: FiCode, color: "#10B981", note: "Arrays, lists, stacks & queues" },
      { name: "DBMS & SQL", icon: FaDatabase, color: "#336791", note: "Relational database concepts & queries" },
      { name: "REST APIs", icon: FaTerminal, color: "#EC4899", note: "HTTP endpoints & JSON data handling" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12 bg-white dark:bg-[#17243A] border-b border-[#D8E4F8] dark:border-[#202F48]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Clean title without top badges */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Technical Skills & Capabilities
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
            Core programming languages, frontend stack, development tools, and computer science foundations verified through coursework and projects.
          </p>
        </div>

        {/* Compact, Clean Multi-Column Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-start">
          {SKILL_SECTIONS.map((sec) => (
            <div key={sec.category} className="space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-ink border-b border-[#D8E4F8] dark:border-[#263F65] pb-2">
                {sec.category}
              </h3>

              <div className="space-y-2">
                {sec.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="group flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg bg-[#F5F8FF] dark:bg-[#202F48] hover:bg-white dark:hover:bg-[#263959] border border-[#DCE6F5] dark:border-[#2C4164] hover:border-brand-400 dark:hover:border-brand-400 transition-all cursor-default shadow-sm"
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 ${
                          skill.isAdaptive ? 'text-ink' : ''
                        }`}
                        style={!skill.isAdaptive ? { color: skill.color } : undefined}
                      />
                      <div className="leading-tight">
                        <span className="text-xs font-semibold text-ink group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors block">
                          {skill.name}
                        </span>
                        <span className="text-[11px] text-ink-muted leading-tight block">
                          {skill.note}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
