import React, { useState } from 'react';
import {
  FiExternalLink,
  FiMonitor,
  FiTablet,
  FiSmartphone,
  FiCpu,
  FiLayers,
} from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS } from '../config/portfolioData';

export default function Projects() {
  const [deviceView, setDeviceView] = useState('desktop');

  const apexProject = PROJECTS.find((p) => p.id === 'apexgrowth-digital');
  const academyProject = PROJECTS.find((p) => p.id === 'the-consistent-academy');
  const embeddedProject = PROJECTS.find((p) => p.id === 'embedded-systems-iot');

  return (
    <section id="projects" className="py-14 sm:py-20 lg:py-24 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <FiLayers className="w-3.5 h-3.5" />
            <span>Selected Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight">
            Real implementations, genuine codebases.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            Every project presented here is an actual verified implementation with a functional live deployment
            and open-source GitHub repository.
          </p>
        </div>

        {/* =========================================================================
            PROJECT 1: APEXGROWTH DIGITAL (Refined specifications & contribution)
           ========================================================================= */}
        {apexProject && (
          <div className="mb-14 sm:mb-20 bg-canvas-pure rounded-2xl border border-canvas-border shadow-card overflow-hidden">
            {/* Top Bar with Breakpoint Preview Tabs */}
            <div className="px-5 py-3 border-b border-canvas-border bg-canvas-subtle/50 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs font-mono text-ink-muted hidden sm:inline">
                  home-page-new-two.vercel.app
                </span>
              </div>

              {/* Responsive Device Switcher */}
              <div className="flex items-center bg-canvas-pure border border-canvas-border rounded-lg p-0.5 shadow-subtle">
                <button
                  type="button"
                  onClick={() => setDeviceView('desktop')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    deviceView === 'desktop'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  aria-label="View desktop screenshot"
                >
                  <FiMonitor className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Desktop</span> (1440px)
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceView('tablet')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    deviceView === 'tablet'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  aria-label="View tablet screenshot"
                >
                  <FiTablet className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Tablet</span> (768px)
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceView('mobile')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    deviceView === 'mobile'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  aria-label="View mobile screenshot"
                >
                  <FiSmartphone className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mobile</span> (375px)
                </button>
              </div>
            </div>

            {/* Visual Preview Container */}
            <div className="p-4 sm:p-8 bg-slate-900 flex items-center justify-center min-h-[300px] sm:min-h-[420px] overflow-hidden">
              <div className="transition-all duration-300 w-full flex justify-center">
                {deviceView === 'desktop' && (
                  <div className="w-full max-w-4xl rounded-lg overflow-hidden shadow-2xl border border-slate-700/60 bg-slate-950">
                    <img
                      src={apexProject.image}
                      alt="ApexGrowth Digital Desktop Preview"
                      className="w-full h-auto object-cover max-h-[460px]"
                      loading="lazy"
                    />
                  </div>
                )}
                {deviceView === 'tablet' && (
                  <div className="w-full max-w-lg rounded-xl p-2 bg-slate-800 shadow-2xl border border-slate-700">
                    <div className="rounded-lg overflow-hidden bg-slate-950">
                      <img
                        src={apexProject.imageTablet}
                        alt="ApexGrowth Digital Tablet Preview"
                        className="w-full h-auto object-cover max-h-[460px]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}
                {deviceView === 'mobile' && (
                  <div className="w-full max-w-xs rounded-2xl p-2 bg-slate-800 shadow-2xl border border-slate-700">
                    <div className="rounded-xl overflow-hidden bg-slate-950">
                      <img
                        src={apexProject.imageMobile}
                        alt="ApexGrowth Digital Mobile Preview"
                        className="w-full h-auto object-cover max-h-[480px]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Project Details & Contribution (Refined typography, no repetitive specification boxes) */}
            <div className="p-5 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-brand-50 text-brand-700 text-xs font-semibold">
                  {apexProject.badge}
                </span>
                <span className="text-xs text-ink-subtle">•</span>
                <span className="text-xs text-ink-muted font-medium">
                  {apexProject.category}
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                  {apexProject.title}
                </h3>

                {/* Clean, compact inline specifications */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                  <span><strong className="text-ink">Arch:</strong> SPA</span>
                  <span className="text-ink-subtle">•</span>
                  <span><strong className="text-ink">Breakpoints:</strong> 320px–1440px+</span>
                  <span className="text-ink-subtle">•</span>
                  <span><strong className="text-ink">Deploy:</strong> Vercel Live</span>
                </div>
              </div>

              <p className="text-sm text-ink-muted leading-relaxed">
                {apexProject.overview}
              </p>

              {/* Natural, honest contribution statement */}
              <div className="p-3.5 rounded-xl bg-canvas-subtle border border-canvas-border text-xs text-ink-soft leading-relaxed">
                <strong className="text-ink font-semibold">My Contribution: </strong>
                {apexProject.myContribution}
              </div>

              {/* Technologies as compact inline labels + Action buttons */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-canvas-border">
                <div className="flex flex-wrap gap-1.5">
                  {apexProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-canvas-subtle text-ink border border-canvas-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={apexProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition-colors shadow-sm"
                  >
                    <span>Visit Live Prototype</span>
                    <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={apexProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-canvas-pure text-ink font-semibold text-xs border border-canvas-border hover:border-ink/40 transition-colors"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            PROJECT 2: THE CONSISTENT ACADEMY PLATFORM REDESIGN
            (Actual homepage screenshot as primary visual focus; no unrelated images)
           ========================================================================= */}
        {academyProject && (
          <div className="mb-14 sm:mb-20 bg-canvas-pure rounded-2xl border border-canvas-border shadow-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              
              {/* Primary Visual Focus: Actual Homepage Screenshot */}
              <div className="lg:col-span-7 bg-slate-900 p-4 sm:p-7">
                <div className="rounded-xl overflow-hidden border border-slate-700 shadow-xl bg-slate-950">
                  <img
                    src={academyProject.image}
                    alt="The Consistent Academy Website Homepage Screenshot"
                    className="w-full h-auto object-cover max-h-[420px]"
                    loading="lazy"
                  />
                </div>
                <div className="pt-3 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>thinkbuild-ass1.vercel.app</span>
                  <span className="text-slate-300">Live Production Prototype</span>
                </div>
              </div>

              {/* Concise, Professional Description & Information */}
              <div className="lg:col-span-5 p-5 sm:p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    {academyProject.badge}
                  </span>
                  <span className="text-xs text-ink-subtle">•</span>
                  <span className="text-xs text-ink-muted font-medium">
                    {academyProject.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                  {academyProject.title}
                </h3>

                <p className="text-sm text-ink-muted leading-relaxed">
                  {academyProject.overview}
                </p>

                {/* Compact Metadata list */}
                <div className="space-y-1.5 py-2 border-y border-canvas-border text-xs">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Client Context:</span>
                    <span className="font-semibold text-ink">IELTS & English Institute</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Implementation:</span>
                    <span className="font-semibold text-ink">React.js + Tailwind CSS + Vite</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Deployment:</span>
                    <span className="font-semibold text-ink">Vercel Live</span>
                  </div>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {academyProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-canvas-subtle text-ink border border-canvas-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Direct Action Links */}
                <div className="pt-2 flex items-center gap-2.5">
                  <a
                    href={academyProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink text-white font-semibold text-xs hover:bg-brand-600 transition-colors shadow-sm"
                  >
                    <span>Visit Live Website</span>
                    <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={academyProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-canvas-pure text-ink font-semibold text-xs border border-canvas-border hover:border-ink/40 transition-colors"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* =========================================================================
            PROJECT 3: EMBEDDED SYSTEMS & HARDWARE COMPUTING (Preserved & refined)
           ========================================================================= */}
        {embeddedProject && (
          <div className="mb-14 sm:mb-16 bg-canvas-pure rounded-2xl border border-canvas-border shadow-card p-5 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-3.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold">
                    {embeddedProject.badge}
                  </span>
                  <span className="text-xs text-ink-subtle">•</span>
                  <span className="text-xs text-ink-muted font-medium">
                    {embeddedProject.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                  {embeddedProject.title}
                </h3>

                <p className="text-sm text-ink-muted leading-relaxed">
                  {embeddedProject.overview}
                </p>

                <div className="p-3.5 rounded-xl bg-canvas-subtle border border-canvas-border text-xs text-ink-soft leading-relaxed">
                  <strong className="text-ink font-semibold">Implementation Scope: </strong>
                  {embeddedProject.myContribution}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {embeddedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-canvas-subtle text-ink border border-canvas-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hardware Architecture Spec Card */}
              <div className="lg:col-span-5">
                <div className="p-5 rounded-xl bg-zinc-950 text-white border border-zinc-800 font-mono space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold">
                      <FiCpu className="w-4 h-4" />
                      <span>ESP8266 & Arduino IDE</span>
                    </div>
                    <span className="text-[10px] text-zinc-400">Firmware</span>
                  </div>

                  <div className="space-y-1.5 text-zinc-300">
                    <div className="flex justify-between py-0.5">
                      <span className="text-zinc-500">Target MCU:</span>
                      <span>ESP-12E / ESP8266</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-zinc-500">Protocols:</span>
                      <span>UART Serial @ 115200</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-zinc-500">Signaling:</span>
                      <span>PWM Motor & Servo Control</span>
                    </div>
                    <div className="flex justify-between py-0.5">
                      <span className="text-zinc-500">Peripherals:</span>
                      <span>GPIO, RGB LED, Analog Sensors</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-800 flex items-center justify-between">
                    <span className="text-[11px] text-zinc-500">Verified hardware code</span>
                    <a
                      href={embeddedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-brand-400 hover:text-brand-300 font-semibold"
                    >
                      <span>Explore GitHub</span>
                      <FaGithub className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* =========================================================================
            SECTION 6: GITHUB REPOSITORY STRIP (Refined, less bulky, subtle hover)
           ========================================================================= */}
        <div className="p-6 rounded-2xl bg-canvas-pure border border-canvas-border shadow-subtle hover:border-brand-300 transition-all duration-200 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-bold text-ink">
              Interested in inspecting raw repository commits?
            </h4>
            <p className="text-xs sm:text-sm text-ink-muted">
              Review genuine branch histories, commit workflows, and source files directly on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/gurpreetsingh8936069690-web"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink text-white font-semibold text-xs sm:text-sm hover:bg-brand-600 transition-colors shrink-0 shadow-sm"
          >
            <FaGithub className="w-4 h-4" />
            <span>Open GitHub Profile</span>
          </a>
        </div>

      </div>
    </section>
  );
}
