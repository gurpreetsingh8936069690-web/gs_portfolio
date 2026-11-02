import React from 'react';
import { FaCode, FaTerminal, FaWrench, FaDatabase, FaJava, FaGithub, FaCss3Alt } from 'react-icons/fa';
import { SiJavascript, SiCplusplus, SiC, SiReact, SiTailwindcss, SiHtml5, SiVite, SiGit, SiPostman, SiFigma } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FiLayers, FiCode } from 'react-icons/fi';

const SKILL_SECTIONS = [
  {
    category: "Core Languages",
    items: [
      { name: "JavaScript (ES6+)", icon: SiJavascript, note: "Modern web runtime, DOM & async" },
      { name: "C++", icon: SiCplusplus, note: "OOP, pointers & algorithms" },
      { name: "C", icon: SiC, note: "Procedural foundations & memory discipline" },
      { name: "Java", icon: FaJava, note: "Core OOP fundamentals & JVM syntax" },
    ],
  },
  {
    category: "Web Technologies",
    items: [
      { name: "React.js", icon: SiReact, note: "Components, hooks & state architecture" },
      { name: "Tailwind CSS", icon: SiTailwindcss, note: "Utility-first responsive layouts" },
      { name: "HTML5", icon: SiHtml5, note: "Semantic document structure" },
      { name: "CSS3", icon: FaCss3Alt, note: "Flexbox, CSS Grid & transitions" },
      { name: "Vite", icon: SiVite, note: "Next-gen frontend build tooling" },
    ],
  },
  {
    category: "Developer Tools & Workflow",
    items: [
      { name: "Git", icon: SiGit, note: "Branch management & version tracking" },
      { name: "GitHub", icon: FaGithub, note: "Repository management & deployment" },
      { name: "VS Code", icon: VscVscode, note: "Primary IDE & debugging" },
      { name: "Postman", icon: SiPostman, note: "REST API testing & inspection" },
      { name: "Figma", icon: SiFigma, note: "Design review & layout translation" },
    ],
  },
  {
    category: "Computer Science Fundamentals",
    items: [
      { name: "OOP", icon: FiLayers, note: "Inheritance, encapsulation & modularity" },
      { name: "Data Structures", icon: FiCode, note: "Arrays, lists, stacks & queues" },
      { name: "DBMS Fundamentals", icon: FaDatabase, note: "Relational database concepts & SQL" },
      { name: "REST API Integration", icon: FaTerminal, note: "Asynchronous fetch & JSON data handling" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="pt-8 pb-4 sm:pt-10 sm:pb-6 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <FaCode className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Technical Capabilities
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
            Core programming languages, frontend tools, and computer science foundations verified through coursework and projects.
          </p>
        </div>

        {/* Compact, Clean Multi-Column Layout (No oversized repetitive cards, no gradients, no heavy borders) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {SKILL_SECTIONS.map((sec) => (
            <div key={sec.category} className="space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-ink border-b border-canvas-border pb-2">
                {sec.category}
              </h3>

              <div className="space-y-2">
                {sec.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="group flex items-start gap-2.5 py-1 px-1.5 rounded-md hover:bg-canvas-subtle/80 transition-colors cursor-default"
                    >
                      <Icon className="w-3.5 h-3.5 text-brand-700 mt-0.5 shrink-0 transition-transform group-hover:scale-110" />
                      <div className="leading-tight">
                        <span className="text-xs font-semibold text-ink group-hover:text-brand-700 transition-colors block">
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
