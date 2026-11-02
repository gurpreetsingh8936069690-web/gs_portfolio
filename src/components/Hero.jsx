import React from 'react';
import { ArrowDown, ArrowUpRight, Github, Mail, MapPin, Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../config/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32 overflow-hidden border-b border-canvas-border"
    >
      {/* Subtle architectural background grid */}
      <div className="absolute inset-0 editorial-grid pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Main Editorial Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Status & Academic Micro-badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-canvas-pure border border-canvas-border shadow-subtle mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-ink-soft tracking-wide">
                Web Developer Intern at ThinkBuild
              </span>
              <span className="text-ink-subtle">•</span>
              <span className="text-xs text-ink-muted">
                B.Tech CSE, Sandip University
              </span>
            </div>

            {/* Name & Primary Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ink tracking-tighter leading-[1.08]">
                Gurpreet Singh
              </h1>
              
              <p className="text-xl sm:text-2xl lg:text-3xl font-medium text-brand-700 tracking-tight">
                {PERSONAL_INFO.subRole}
              </p>
            </div>

            {/* Narrative Description */}
            <p className="mt-6 text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl text-balance">
              {PERSONAL_INFO.bioParagraph1}
            </p>

            {/* Core Values / Engineering Highlights */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-canvas-pure border border-canvas-border/80">
                <CheckCircle2 className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                <div className="text-xs">
                  <span className="font-semibold text-ink block">Responsive UI Engineering</span>
                  <span className="text-ink-muted">Fluid layouts from 320px to 1440px+ without breaking</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-canvas-pure border border-canvas-border/80">
                <CheckCircle2 className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" />
                <div className="text-xs">
                  <span className="font-semibold text-ink block">Component Architecture</span>
                  <span className="text-ink-muted">Modular React, clean props, and reusable styling</span>
                </div>
              </div>
            </div>

            {/* CTAs and Social Links */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-ink text-white font-semibold text-sm hover:bg-brand-600 transition-all duration-200 shadow-card hover:shadow-lifted group"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-canvas-pure text-ink font-semibold text-sm border border-canvas-border hover:border-brand-300 hover:text-brand-600 transition-colors shadow-subtle"
              >
                <span>Contact Me</span>
              </a>

              {/* Verified External Links */}
              <div className="flex items-center gap-2 ml-2">
                <a
                  href={PERSONAL_INFO.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-canvas-pure border border-canvas-border text-ink-muted hover:text-ink hover:border-ink/30 transition-colors"
                  aria-label="GitHub Profile"
                  title="View GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.social.email}`}
                  className="p-3 rounded-xl bg-canvas-pure border border-canvas-border text-ink-muted hover:text-ink hover:border-ink/30 transition-colors"
                  aria-label="Direct Email"
                  title="Send Direct Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Side: Editorial Profile & Engineering Card */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-canvas-pure rounded-2xl border border-canvas-border shadow-card p-6 sm:p-8 space-y-6">
              
              {/* Card Header: Typographic Identification */}
              <div className="flex items-center justify-between pb-6 border-b border-canvas-border">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-brand-600 font-semibold block">
                    Developer Profile
                  </span>
                  <h2 className="text-xl font-bold text-ink tracking-tight mt-0.5">
                    Gurpreet Singh
                  </h2>
                </div>
                <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-100 text-brand-700 font-mono font-bold text-base flex items-center justify-center">
                  GS
                </div>
              </div>

              {/* Academic & Professional Facts (100% verified, zero fabrication) */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-canvas-subtle flex items-center justify-center text-ink-muted mt-0.5 shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-ink-subtle uppercase font-semibold tracking-wider block">
                      Education
                    </span>
                    <p className="text-sm font-semibold text-ink">
                      {PERSONAL_INFO.degree}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {PERSONAL_INFO.university} ({PERSONAL_INFO.graduationPeriod})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-canvas-subtle flex items-center justify-center text-ink-muted mt-0.5 shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-ink-subtle uppercase font-semibold tracking-wider block">
                      Current Internship
                    </span>
                    <p className="text-sm font-semibold text-ink">
                      {PERSONAL_INFO.currentRole.title}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {PERSONAL_INFO.currentRole.company} — {PERSONAL_INFO.currentRole.status}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-canvas-subtle flex items-center justify-center text-ink-muted mt-0.5 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-ink-subtle uppercase font-semibold tracking-wider block">
                      Location
                    </span>
                    <p className="text-sm font-semibold text-ink">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Technologies in Active Use */}
              <div className="pt-4 border-t border-canvas-border">
                <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block mb-3">
                  Primary Tech Focus
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['React.js', 'Tailwind CSS', 'Vite', 'JavaScript (ES6+)', 'C++', 'C', 'Git/GitHub'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-canvas-subtle text-ink-soft border border-canvas-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified Work Anchor */}
              <div className="pt-2">
                <a
                  href="https://github.com/gurpreetsingh8936069690-web"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-canvas-subtle hover:bg-brand-50 border border-canvas-border hover:border-brand-200 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-ink group-hover:text-brand-600 transition-colors" />
                    <span className="text-xs font-semibold text-ink group-hover:text-brand-600 transition-colors">
                      github.com/gurpreetsingh8936069690-web
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-brand-600 transition-colors" />
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
