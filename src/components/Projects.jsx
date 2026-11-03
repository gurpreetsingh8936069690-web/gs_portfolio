import React from 'react';
import {
  FiExternalLink,
  FiCpu,
  FiActivity,
  FiTerminal,
  FiSliders,
} from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS, PERSONAL_INFO } from '../config/portfolioData';

export default function Projects() {
  const academyProject = PROJECTS.find((p) => p.id === 'the-consistent-academy');
  const homePageProject = PROJECTS.find((p) => p.id === 'home-page-project');
  const contactManagerProject = PROJECTS.find((p) => p.id === 'contact-manager');
  const embeddedProject = PROJECTS.find((p) => p.id === 'embedded-systems-iot');

  return (
    <section id="projects" className="scroll-mt-20 py-8 sm:py-10 lg:py-14 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Clean & Simple (No Selected Project badge) */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Featured Projects
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
            Real implementations with functional live deployments and verified codebases.
          </p>
        </div>

        <div className="space-y-8 sm:space-y-10">
          
          {/* =========================================================================
              PROJECT 1: THE CONSISTENT ACADEMY PLATFORM REDESIGN
             ========================================================================= */}
          {academyProject && (
            <article className="group bg-canvas-pure rounded-2xl border border-canvas-border shadow-card hover:border-brand-200 transition-all duration-300 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Visual Preview Column (Actual Homepage Screenshot) */}
                <div className="lg:col-span-7 bg-slate-900 p-4 sm:p-6 lg:p-7 flex flex-col justify-between">
                  <div className="rounded-xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950">
                    {/* Browser Chrome Header */}
                    <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-[11px] text-slate-400 truncate max-w-[200px] sm:max-w-none">
                        thinkbuild-ass1.vercel.app
                      </span>
                      <span className="text-[10px] text-slate-500 hidden sm:inline">
                        Verified Live
                      </span>
                    </div>

                    <div className="overflow-hidden bg-slate-950">
                      <img
                        src={academyProject.image}
                        alt="The Consistent Academy Homepage Preview"
                        className="w-full h-auto object-cover max-h-[380px] transition-transform duration-500 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Target: English & IELTS Academy</span>
                    <span className="text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Deployment
                    </span>
                  </div>
                </div>

                {/* Project Information Column */}
                <div className="lg:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60 text-xs font-semibold">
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

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {academyProject.overview}
                    </p>

                    {/* Genuine Contribution */}
                    <div className="p-3 rounded-xl bg-canvas-subtle border border-canvas-border text-xs text-ink-soft leading-relaxed">
                      <strong className="text-ink font-semibold">Contribution: </strong>
                      {academyProject.myContribution}
                    </div>

                    {/* Compact Specifications */}
                    <div className="space-y-1.5 py-2 border-y border-canvas-border text-xs">
                      {academyProject.specifications.map((spec) => (
                        <div key={spec.label} className="flex justify-between">
                          <span className="text-ink-muted">{spec.label}:</span>
                          <span className="font-semibold text-ink">{spec.value}</span>
                        </div>
                      ))}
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
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <a
                      href={academyProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink text-canvas-pure font-semibold text-xs hover:bg-brand-600 hover:text-white transition-colors shadow-sm"
                    >
                      <span>Live Demo</span>
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {academyProject.githubUrl && (
                      <a
                        href={academyProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-canvas-pure text-ink font-semibold text-xs border border-canvas-border hover:border-ink/40 transition-colors"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>

                </div>

              </div>
            </article>
          )}

          {/* =========================================================================
              PROJECT 2: HOME PAGE PROJECT (RV CANVAS)
             ========================================================================= */}
          {homePageProject && (
            <article className="group bg-canvas-pure rounded-2xl border border-canvas-border shadow-card hover:border-brand-200 transition-all duration-300 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Project Information Column */}
                <div className="lg:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4 order-2 lg:order-1">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800/60 text-xs font-semibold">
                        {homePageProject.badge}
                      </span>
                      <span className="text-xs text-ink-subtle">•</span>
                      <span className="text-xs text-ink-muted font-medium">
                        {homePageProject.category}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                      {homePageProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {homePageProject.overview}
                    </p>

                    {/* Genuine Contribution */}
                    <div className="p-3 rounded-xl bg-canvas-subtle border border-canvas-border text-xs text-ink-soft leading-relaxed">
                      <strong className="text-ink font-semibold">Contribution: </strong>
                      {homePageProject.myContribution}
                    </div>

                    {/* Compact Specifications */}
                    <div className="space-y-1.5 py-2 border-y border-canvas-border text-xs">
                      {homePageProject.specifications.map((spec) => (
                        <div key={spec.label} className="flex justify-between">
                          <span className="text-ink-muted">{spec.label}:</span>
                          <span className="font-semibold text-ink">{spec.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {homePageProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-canvas-subtle text-ink border border-canvas-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <a
                      href={homePageProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition-colors shadow-sm"
                    >
                      <span>Live Demo</span>
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {homePageProject.githubUrl && (
                      <a
                        href={homePageProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-canvas-pure text-ink font-semibold text-xs border border-canvas-border hover:border-ink/40 transition-colors"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>

                </div>

                {/* Visual Preview Column (Actual RV Canvas Homepage Screenshot) */}
                <div className="lg:col-span-7 bg-slate-900 p-4 sm:p-6 lg:p-7 flex flex-col justify-between order-1 lg:order-2">
                  <div className="rounded-xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950">
                    {/* Browser Chrome Header */}
                    <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-[11px] text-slate-400 truncate max-w-[200px] sm:max-w-none">
                        home-page-new-two.vercel.app
                      </span>
                      <span className="text-[10px] text-slate-500 hidden sm:inline">
                        Verified Live
                      </span>
                    </div>

                    <div className="overflow-hidden bg-slate-950">
                      <img
                        src={homePageProject.image}
                        alt="RV Canvas Homepage Preview"
                        className="w-full h-auto object-cover max-h-[380px] transition-transform duration-500 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Scope: Digital Marketing & Agency Growth</span>
                    <span className="text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Deployment
                    </span>
                  </div>
                </div>

              </div>
            </article>
          )}

          {/* =========================================================================
              PROJECT 3: CONTACT MANAGER
             ========================================================================= */}
          {contactManagerProject && (
            <article className="group bg-canvas-pure rounded-2xl border border-canvas-border shadow-card hover:border-brand-200 transition-all duration-300 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Visual Preview Column (Actual Contact Manager Screenshot) */}
                <div className="lg:col-span-7 bg-slate-900 p-4 sm:p-6 lg:p-7 flex flex-col justify-between">
                  <div className="rounded-xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950">
                    {/* Browser Chrome Header */}
                    <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-[11px] text-slate-400 truncate max-w-[200px] sm:max-w-none">
                        contact-manager-seven-blue.vercel.app
                      </span>
                      <span className="text-[10px] text-slate-500 hidden sm:inline">
                        Verified Live
                      </span>
                    </div>

                    <div className="overflow-hidden bg-slate-950">
                      <img
                        src={contactManagerProject.image}
                        alt="Contact Manager Application Preview"
                        className="w-full h-auto object-cover max-h-[380px] transition-transform duration-500 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Feature: Instant Search & Categorization</span>
                    <span className="text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Deployment
                    </span>
                  </div>
                </div>

                {/* Project Information Column */}
                <div className="lg:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 text-xs font-semibold">
                        {contactManagerProject.badge}
                      </span>
                      <span className="text-xs text-ink-subtle">•</span>
                      <span className="text-xs text-ink-muted font-medium">
                        {contactManagerProject.category}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                      {contactManagerProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {contactManagerProject.overview}
                    </p>

                    {/* Genuine Contribution */}
                    <div className="p-3 rounded-xl bg-canvas-subtle border border-canvas-border text-xs text-ink-soft leading-relaxed">
                      <strong className="text-ink font-semibold">Contribution: </strong>
                      {contactManagerProject.myContribution}
                    </div>

                    {/* Compact Specifications */}
                    <div className="space-y-1.5 py-2 border-y border-canvas-border text-xs">
                      {contactManagerProject.specifications.map((spec) => (
                        <div key={spec.label} className="flex justify-between">
                          <span className="text-ink-muted">{spec.label}:</span>
                          <span className="font-semibold text-ink">{spec.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {contactManagerProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-canvas-subtle text-ink border border-canvas-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions (Live Demo button only, no invented GitHub repository link) */}
                  <div className="pt-2 flex items-center gap-2.5">
                    <a
                      href={contactManagerProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink text-canvas-pure font-semibold text-xs hover:bg-brand-600 hover:text-white transition-colors shadow-sm"
                    >
                      <span>Live Demo</span>
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                </div>

              </div>
            </article>
          )}

          {/* =========================================================================
              PROJECT 4: EMBEDDED SYSTEMS / ARDUINO PROJECT (Subtle Hardware-Inspired)
             ========================================================================= */}
          {embeddedProject && (
            <article className="group bg-canvas-pure rounded-2xl border border-canvas-border shadow-card hover:border-emerald-300 transition-all duration-300 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Project Information Column */}
                <div className="lg:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4 order-2 lg:order-1">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 text-xs font-semibold flex items-center gap-1">
                        <FiCpu className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        <span>{embeddedProject.badge}</span>
                      </span>
                      <span className="text-xs text-ink-subtle">•</span>
                      <span className="text-xs text-ink-muted font-medium">
                        {embeddedProject.category}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                      {embeddedProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {embeddedProject.overview}
                    </p>

                    {/* Hardware Scope */}
                    <div className="p-3 rounded-xl bg-canvas-subtle border border-canvas-border text-xs text-ink-soft leading-relaxed">
                      <strong className="text-ink font-semibold">Hardware Scope: </strong>
                      {embeddedProject.myContribution}
                    </div>

                    {/* Hardware Specifications */}
                    <div className="space-y-1.5 py-2 border-y border-canvas-border text-xs">
                      {embeddedProject.specifications.map((spec) => (
                        <div key={spec.label} className="flex justify-between">
                          <span className="text-ink-muted">{spec.label}:</span>
                          <span className="font-semibold text-ink">{spec.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Pills */}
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

                  {/* Actions */}
                  <div className="pt-2 flex items-center gap-2.5">
                    <a
                      href={embeddedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 text-white font-semibold text-xs hover:bg-emerald-700 transition-colors shadow-sm"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>Explore GitHub Code</span>
                    </a>
                  </div>

                </div>

                {/* Hardware Presentation Visual (Authentic Circuit Pinout & Schematic Layout) */}
                <div className="lg:col-span-7 bg-[#0b1320] p-4 sm:p-6 lg:p-7 flex flex-col justify-between order-1 lg:order-2 border-b lg:border-b-0 lg:border-l border-zinc-800">
                  
                  {/* Schematic Title Bar */}
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80 text-xs font-mono">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                      <FiCpu className="w-4 h-4" />
                      <span>ESP8266 Interfacing Schematic</span>
                    </div>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      Arduino IDE C++
                    </span>
                  </div>

                  {/* Hardware Circuit Diagram */}
                  <div className="my-4 p-4 rounded-xl bg-[#070d18] border border-zinc-800 font-mono text-[11px] relative overflow-hidden">
                    
                    {/* Subtle PCB Grid Lines */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center">
                      
                      {/* Left: Input Modules (Sensors) */}
                      <div className="sm:col-span-3 space-y-2.5">
                        <div className="p-2.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-300">
                          <div className="flex items-center gap-1 text-[10px] text-amber-400 font-semibold uppercase">
                            <FiActivity className="w-3 h-3" />
                            <span>ADC Sensor</span>
                          </div>
                          <p className="text-[10px] text-zinc-400 mt-0.5">Analog 10-bit Read</p>
                          <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] bg-amber-500/10 text-amber-300 border border-amber-500/20">
                            → Pin A0 (ADC)
                          </span>
                        </div>

                        <div className="p-2.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-300">
                          <div className="flex items-center gap-1 text-[10px] text-blue-400 font-semibold uppercase">
                            <FiTerminal className="w-3 h-3" />
                            <span>UART Serial</span>
                          </div>
                          <p className="text-[10px] text-zinc-400 mt-0.5">115200 Baud Rate</p>
                          <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] bg-blue-500/10 text-blue-300 border border-blue-500/20">
                            ↔ TX / RX Pins
                          </span>
                        </div>
                      </div>

                      {/* Center: Microcontroller IC Package */}
                      <div className="sm:col-span-6 p-4 rounded-xl bg-zinc-950 border-2 border-emerald-600/50 shadow-lg text-center relative">
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-emerald-950 border border-emerald-500/50 rounded text-[9px] text-emerald-300 font-bold uppercase tracking-wider">
                          ESP8266 / ESP-12E
                        </div>

                        <div className="pt-2 pb-1 space-y-1">
                          <p className="text-xs font-bold text-white tracking-wide">
                            Tensilica L106 32-Bit
                          </p>
                          <p className="text-[10px] text-zinc-400">
                            80 MHz • 4MB Flash • 80KB SRAM
                          </p>
                        </div>

                        {/* Pinout Mapping Summary */}
                        <div className="mt-3 pt-2.5 border-t border-zinc-800/80 grid grid-cols-2 gap-1.5 text-left text-[10px]">
                          <div className="space-y-1">
                            <div className="flex justify-between text-zinc-400">
                              <span>3V3 / GND</span>
                              <span className="text-emerald-400">PWR</span>
                            </div>
                            <div className="flex justify-between text-zinc-400">
                              <span>A0 (0-1.0V)</span>
                              <span className="text-amber-400">ADC</span>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-zinc-400">
                              <span>D1, D2</span>
                              <span className="text-cyan-400">PWM</span>
                            </div>
                            <div className="flex justify-between text-zinc-400">
                              <span>D4 (GPIO2)</span>
                              <span className="text-purple-400">LED</span>
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Right: Output Actuation & Status */}
                      <div className="sm:col-span-3 space-y-2.5">
                        <div className="p-2.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-300">
                          <div className="flex items-center gap-1 text-[10px] text-cyan-400 font-semibold uppercase">
                            <FiSliders className="w-3 h-3" />
                            <span>PWM Output</span>
                          </div>
                          <p className="text-[10px] text-zinc-400 mt-0.5">Servo / Motor</p>
                          <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                            ← Pin D1 / D2
                          </span>
                        </div>

                        <div className="p-2.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-300">
                          <div className="flex items-center gap-1 text-[10px] text-purple-400 font-semibold uppercase">
                            <span className="w-2 h-2 rounded-full bg-purple-400 inline-block" />
                            <span>Status LED</span>
                          </div>
                          <p className="text-[10px] text-zinc-400 mt-0.5">GPIO Signal Beat</p>
                          <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] bg-purple-500/10 text-purple-300 border border-purple-500/20">
                            ← Pin D4
                          </span>
                        </div>
                      </div>

                    </div>

                    {/* Console Telemetry Strip */}
                    <div className="mt-3 pt-2.5 border-t border-zinc-800/80 flex items-center justify-between text-[10px] text-zinc-400">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-zinc-300 font-mono">
                          UART Serial Monitor Active (115200 baud)
                        </span>
                      </div>
                      <span className="text-zinc-500 hidden sm:inline">
                        Hardware C++ Sketches
                      </span>
                    </div>

                  </div>

                  {/* Footnote */}
                  <div className="pt-2 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                    <span>Verified C++ sketches in Arduino IDE</span>
                    <span className="text-zinc-400">Physical Breadboard Wiring</span>
                  </div>

                </div>

              </div>
            </article>
          )}

        </div>

        {/* =========================================================================
            SECTION 4: REDESIGNED GITHUB CTA (Clean, authentic, no bulky marketing box)
           ========================================================================= */}
        <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-canvas-border flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold text-ink tracking-tight">
              Looking for more repositories and source code?
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Explore additional exercises, utility scripts, and ongoing commits directly on my GitHub profile.
            </p>
          </div>
          
          <a
            href={PERSONAL_INFO.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-ink text-canvas-pure font-medium text-xs sm:text-sm hover:bg-brand-600 hover:text-white hover:-translate-y-0.5 transition-all duration-200 shrink-0 shadow-sm"
          >
            <FaGithub className="w-4 h-4" />
            <span>Visit GitHub Profile</span>
          </a>
        </div>

      </div>
    </section>
  );
}
