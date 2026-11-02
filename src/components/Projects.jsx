import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  Monitor,
  Tablet,
  Smartphone,
  Cpu,
  Layers,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Code2,
} from 'lucide-react';
import { PROJECTS } from '../config/portfolioData';

export default function Projects() {
  // Device preview tab state for Project 1 (ApexGrowth)
  const [deviceView, setDeviceView] = useState('desktop');

  const apexProject = PROJECTS.find((p) => p.id === 'apexgrowth-digital');
  const academyProject = PROJECTS.find((p) => p.id === 'the-consistent-academy');
  const embeddedProject = PROJECTS.find((p) => p.id === 'embedded-systems-iot');

  return (
    <section id="projects" className="py-20 sm:py-28 lg:py-36 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Selected Projects</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            Real implementations, genuine codebases.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
            Every project presented here is an actual verified project with functional live deployments
            and open-source GitHub repositories. No fabricated concepts or artificial mockups.
          </p>
        </div>

        {/* =========================================================================
            COMPOSITION 1: HERO SHOWCASE (ApexGrowth Digital with Responsive Switcher)
           ========================================================================= */}
        {apexProject && (
          <div className="mb-20 sm:mb-28 bg-canvas-pure rounded-3xl border border-canvas-border shadow-card overflow-hidden">
            {/* Top Bar with Breakpoint Preview Tabs */}
            <div className="px-6 py-4 border-b border-canvas-border bg-canvas-subtle/50 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="ml-3 text-xs font-mono font-medium text-ink-muted">
                  home-page-new-two.vercel.app
                </span>
              </div>

              {/* Responsive Device Switcher */}
              <div className="flex items-center bg-canvas-pure border border-canvas-border rounded-lg p-0.5 shadow-subtle">
                <button
                  type="button"
                  onClick={() => setDeviceView('desktop')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all ${
                    deviceView === 'desktop'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  aria-label="View desktop screenshot"
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Desktop</span> (1440px)
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceView('tablet')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all ${
                    deviceView === 'tablet'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  aria-label="View tablet screenshot"
                >
                  <Tablet className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Tablet</span> (768px)
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceView('mobile')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all ${
                    deviceView === 'mobile'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  aria-label="View mobile screenshot"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mobile</span> (375px)
                </button>
              </div>
            </div>

            {/* Visual Preview Container */}
            <div className="p-6 sm:p-10 bg-slate-900 flex items-center justify-center min-h-[340px] sm:min-h-[460px] overflow-hidden">
              <div className="transition-all duration-300 w-full flex justify-center">
                {deviceView === 'desktop' && (
                  <div className="w-full max-w-5xl rounded-lg overflow-hidden shadow-2xl border border-slate-700/60 bg-slate-950">
                    <img
                      src={apexProject.image}
                      alt="ApexGrowth Digital Desktop Preview"
                      className="w-full h-auto object-cover max-h-[500px]"
                      loading="lazy"
                    />
                  </div>
                )}
                {deviceView === 'tablet' && (
                  <div className="w-full max-w-xl rounded-2xl p-2 bg-slate-800 shadow-2xl border border-slate-700">
                    <div className="rounded-lg overflow-hidden bg-slate-950">
                      <img
                        src={apexProject.imageTablet}
                        alt="ApexGrowth Digital Tablet Preview"
                        className="w-full h-auto object-cover max-h-[500px]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}
                {deviceView === 'mobile' && (
                  <div className="w-full max-w-xs rounded-[32px] p-2.5 bg-slate-800 shadow-2xl border border-slate-700">
                    <div className="rounded-[24px] overflow-hidden bg-slate-950">
                      <img
                        src={apexProject.imageMobile}
                        alt="ApexGrowth Digital Mobile Preview"
                        className="w-full h-auto object-cover max-h-[520px]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Project Details & Contribution Grid */}
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 text-xs font-semibold">
                    {apexProject.badge}
                  </span>
                  <span className="text-xs text-ink-subtle">•</span>
                  <span className="text-xs text-ink-muted font-medium">
                    {apexProject.category}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                  {apexProject.title}
                </h3>

                <p className="text-base text-ink-muted leading-relaxed">
                  {apexProject.overview}
                </p>

                {/* Contribution Breakdown */}
                <div className="mt-6 p-4 rounded-xl bg-canvas-subtle border border-canvas-border space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider font-semibold text-ink-soft block">
                    My Actual Contribution
                  </span>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {apexProject.myContribution}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {apexProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-canvas-subtle text-ink border border-canvas-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions & Metrics Column */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-canvas-border">
                <div className="space-y-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block">
                    Specifications
                  </span>
                  <div className="grid grid-cols-1 gap-2.5">
                    {apexProject.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-center justify-between p-3 rounded-xl bg-canvas-subtle/70 border border-canvas-border text-xs"
                      >
                        <span className="text-ink-muted font-medium">{m.label}</span>
                        <span className="font-semibold text-ink">{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  {apexProject.liveUrl && (
                    <a
                      href={apexProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition-colors shadow-sm"
                    >
                      <span>Visit Live Prototype</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {apexProject.githubUrl && (
                    <a
                      href={apexProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-canvas-pure text-ink font-semibold text-sm border border-canvas-border hover:border-ink/40 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Source</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            COMPOSITION 2: DUAL-COLUMN EDITORIAL SHOWCASE (The Consistent Academy)
           ========================================================================= */}
        {academyProject && (
          <div className="mb-20 sm:mb-28 bg-canvas-pure rounded-3xl border border-canvas-border shadow-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              
              {/* Visual Presentation Column */}
              <div className="lg:col-span-6 bg-slate-900 p-6 sm:p-10 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>thinkbuild-ass1.vercel.app</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      ThinkBuild Client Redesign
                    </span>
                  </div>

                  {/* High Quality Real Gallery & Course Previews */}
                  <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl bg-slate-950">
                    <img
                      src={academyProject.image}
                      alt="The Consistent Academy Platform Preview"
                      className="w-full h-64 sm:h-72 object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* Secondary detail strip */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="rounded-lg overflow-hidden border border-slate-700 bg-slate-950">
                      <img
                        src={academyProject.secondaryImage}
                        alt="The Consistent Academy Course Grid"
                        className="w-full h-28 object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden border border-slate-700 bg-slate-950">
                      <img
                        src={academyProject.teamImage}
                        alt="The Consistent Academy Team"
                        className="w-full h-28 object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex items-center justify-between border-t border-slate-800 text-xs text-slate-400 mt-6">
                  <span>Rebuilt for real IELTS & English Academy</span>
                  <span className="font-semibold text-slate-300">React + Tailwind</span>
                </div>
              </div>

              {/* Text Rationale & Engineering Details */}
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold">
                      {academyProject.badge}
                    </span>
                    <span className="text-xs text-ink-subtle">•</span>
                    <span className="text-xs text-ink-muted font-medium">
                      {academyProject.category}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                    {academyProject.title}
                  </h3>

                  <p className="text-base text-ink-muted leading-relaxed">
                    {academyProject.overview}
                  </p>

                  <div className="p-4 rounded-xl bg-canvas-subtle border border-canvas-border space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider font-semibold text-ink-soft block">
                      My Actual Contribution
                    </span>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {academyProject.myContribution}
                    </p>
                  </div>

                  {/* Tech stack */}
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block">
                      Technologies Used
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {academyProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-xs font-semibold bg-canvas-subtle text-ink border border-canvas-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Links */}
                <div className="pt-4 flex flex-col sm:flex-row gap-3 border-t border-canvas-border">
                  {academyProject.liveUrl && (
                    <a
                      href={academyProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-ink text-white font-semibold text-sm hover:bg-brand-600 transition-colors shadow-sm"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {academyProject.githubUrl && (
                    <a
                      href={academyProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-canvas-pure text-ink font-semibold text-sm border border-canvas-border hover:border-ink/40 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repo</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* =========================================================================
            COMPOSITION 3: HARDWARE & EMBEDDED COMPUTING
           ========================================================================= */}
        {embeddedProject && (
          <div className="bg-canvas-pure rounded-3xl border border-canvas-border shadow-card p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold">
                    {embeddedProject.badge}
                  </span>
                  <span className="text-xs text-ink-subtle">•</span>
                  <span className="text-xs text-ink-muted font-medium">
                    {embeddedProject.category}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                  {embeddedProject.title}
                </h3>

                <p className="text-base text-ink-muted leading-relaxed">
                  {embeddedProject.overview}
                </p>

                <div className="p-4 rounded-xl bg-canvas-subtle border border-canvas-border space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider font-semibold text-ink-soft block">
                    Engineering Scope & Implementation
                  </span>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {embeddedProject.myContribution}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {embeddedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-canvas-subtle text-ink border border-canvas-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hardware Architecture Blueprint Card */}
              <div className="lg:col-span-5">
                <div className="p-6 rounded-2xl bg-zinc-950 text-white border border-zinc-800 font-mono space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs text-zinc-300 font-bold">ESP8266 & Arduino IDE</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                      C / C++ Sketch
                    </span>
                  </div>

                  <div className="text-xs text-zinc-400 space-y-2">
                    <div className="flex justify-between py-1 border-b border-zinc-900">
                      <span>Target Microcontroller:</span>
                      <span className="text-zinc-200 font-semibold">ESP-12E / ESP8266</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-zinc-900">
                      <span>Protocols & Comms:</span>
                      <span className="text-zinc-200 font-semibold">UART Serial @ 115200</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-zinc-900">
                      <span>Signal Modulation:</span>
                      <span className="text-zinc-200 font-semibold">PWM Motor & Servo Control</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span>Peripherals:</span>
                      <span className="text-zinc-200 font-semibold">GPIO, RGB LED, Analog Sensors</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs">
                    <span className="text-zinc-500">Hardware verification</span>
                    <a
                      href={embeddedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-brand-400 hover:text-brand-300 font-medium"
                    >
                      <span>Explore GitHub</span>
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* GitHub Explorer Footer Strip */}
        <div className="mt-16 p-8 rounded-2xl bg-canvas-subtle border border-canvas-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-ink">
              Interested in inspecting raw repository commits?
            </h4>
            <p className="text-sm text-ink-muted">
              Explore branch histories, component implementations, and commit workflows on my GitHub profile.
            </p>
          </div>
          <a
            href="https://github.com/gurpreetsingh8936069690-web"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ink text-white font-semibold text-sm hover:bg-brand-600 transition-colors shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>Open GitHub Profile</span>
          </a>
        </div>

      </div>
    </section>
  );
}
