import React from 'react';
import { FiExternalLink } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS, PERSONAL_INFO } from '../config/portfolioData';

export default function Projects() {
  const academyProject = PROJECTS.find((p) => p.id === 'the-consistent-academy');
  const homePageProject = PROJECTS.find((p) => p.id === 'home-page-project');
  const contactManagerProject = PROJECTS.find((p) => p.id === 'contact-manager');
  const embeddedProject = PROJECTS.find((p) => p.id === 'embedded-systems-iot');

  return (
    <section id="projects" className="scroll-mt-20 py-8 sm:py-10 lg:py-14 bg-[#F5F8FF] dark:bg-[#101827] border-b border-[#D8E4F8] dark:border-[#202F48]">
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
            <article className="group bg-white dark:bg-[#17243A] rounded-2xl border border-[#D8E4F8] dark:border-[#263C5F] shadow-card hover:border-brand-400 dark:hover:border-brand-400 hover:shadow-lifted transition-all duration-300 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Visual Preview Column (Actual Homepage Screenshot) */}
                <div className="lg:col-span-7 bg-slate-900 p-4 sm:p-6 lg:p-7 flex flex-col justify-between">
                  <div className="rounded-xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950">
                    {/* Browser URL Bar */}
                    <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-center text-xs font-mono">
                      <span className="text-[11px] text-slate-400 truncate max-w-[240px] sm:max-w-none">
                        thinkbuild-ass1.vercel.app
                      </span>
                    </div>

                    <div className="overflow-hidden bg-slate-950">
                      <img
                        src={academyProject.image}
                        alt="The Consistent Academy Homepage Preview"
                        width={1280}
                         height={800}
                         className="w-full h-auto object-cover max-h-[380px] transition-transform duration-500 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Target: English & IELTS Academy</span>
                    <span className="text-emerald-400">Live</span>
                  </div>
                </div>

                {/* Project Information Column */}
                <div className="lg:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {academyProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {academyProject.overview}
                    </p>

                    {/* Genuine Contribution */}
                    <div className="p-3 rounded-xl bg-[#F5F8FF] dark:bg-[#202F48] border border-[#DCE6F5] dark:border-[#2C4164] text-xs text-ink-soft leading-relaxed">
                      <strong className="text-ink font-semibold">Contribution: </strong>
                      {academyProject.myContribution}
                    </div>

                    {/* Compact Specifications */}
                    <div className="space-y-1.5 py-2 border-y border-[#D8E4F8] dark:border-[#263C5F] text-xs">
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
                          className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[#EAF1FF] dark:bg-[#202F48] text-brand-700 dark:text-brand-300 border border-[#D0E2FD] dark:border-[#2C4164]"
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
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition-colors shadow-sm"
                    >
                      <span>Live Demo</span>
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {academyProject.githubUrl && (
                      <a
                        href={academyProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-canvas-pure text-ink font-semibold text-xs border border-canvas-border hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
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
            <article className="group bg-white dark:bg-[#17243A] rounded-2xl border border-[#D8E4F8] dark:border-[#263C5F] shadow-card hover:border-brand-400 dark:hover:border-brand-400 hover:shadow-lifted transition-all duration-300 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Project Information Column */}
                <div className="lg:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4 order-2 lg:order-1">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {homePageProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {homePageProject.overview}
                    </p>

                    {/* Genuine Contribution */}
                    <div className="p-3 rounded-xl bg-[#F5F8FF] dark:bg-[#202F48] border border-[#DCE6F5] dark:border-[#2C4164] text-xs text-ink-soft leading-relaxed">
                      <strong className="text-ink font-semibold">Contribution: </strong>
                      {homePageProject.myContribution}
                    </div>

                    {/* Compact Specifications */}
                    <div className="space-y-1.5 py-2 border-y border-[#D8E4F8] dark:border-[#263C5F] text-xs">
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
                          className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[#EAF1FF] dark:bg-[#202F48] text-brand-700 dark:text-brand-300 border border-[#D0E2FD] dark:border-[#2C4164]"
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-canvas-pure text-ink font-semibold text-xs border border-canvas-border hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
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
                    {/* Browser URL Bar */}
                    <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-center text-xs font-mono">
                      <span className="text-[11px] text-slate-400 truncate max-w-[240px] sm:max-w-none">
                        home-page-new-two.vercel.app
                      </span>
                    </div>

                    <div className="overflow-hidden bg-slate-950">
                      <img
                        src={homePageProject.image}
                        alt="RV Canvas Homepage Preview"
                        width={1280}
                         height={800}
                         className="w-full h-auto object-cover max-h-[380px] transition-transform duration-500 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Scope: Digital Marketing & Agency Growth</span>
                    <span className="text-emerald-400">Live</span>
                  </div>
                </div>

              </div>
            </article>
          )}

          {/* =========================================================================
              PROJECT 3: CONTACT MANAGER
             ========================================================================= */}
          {contactManagerProject && (
            <article className="group bg-white dark:bg-[#17243A] rounded-2xl border border-[#D8E4F8] dark:border-[#263C5F] shadow-card hover:border-brand-400 dark:hover:border-brand-400 hover:shadow-lifted transition-all duration-300 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Visual Preview Column (Actual Contact Manager Screenshot) */}
                <div className="lg:col-span-7 bg-slate-900 p-4 sm:p-6 lg:p-7 flex flex-col justify-between">
                  <div className="rounded-xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950">
                    {/* Browser URL Bar */}
                    <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-center text-xs font-mono">
                      <span className="text-[11px] text-slate-400 truncate max-w-[240px] sm:max-w-none">
                        contact-manager-seven-blue.vercel.app
                      </span>
                    </div>

                    <div className="overflow-hidden bg-slate-950">
                      <img
                        src={contactManagerProject.image}
                        alt="Contact Manager Application Preview"
                        width={1280}
                         height={800}
                         className="w-full h-auto object-cover max-h-[380px] transition-transform duration-500 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Feature: Instant Search & Categorization</span>
                    <span className="text-emerald-400">Live</span>
                  </div>
                </div>

                {/* Project Information Column */}
                <div className="lg:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {contactManagerProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {contactManagerProject.overview}
                    </p>

                    {/* Genuine Contribution */}
                    <div className="p-3 rounded-xl bg-[#F5F8FF] dark:bg-[#202F48] border border-[#DCE6F5] dark:border-[#2C4164] text-xs text-ink-soft leading-relaxed">
                      <strong className="text-ink font-semibold">Contribution: </strong>
                      {contactManagerProject.myContribution}
                    </div>

                    {/* Compact Specifications */}
                    <div className="space-y-1.5 py-2 border-y border-[#D8E4F8] dark:border-[#263C5F] text-xs">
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
                          className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[#EAF1FF] dark:bg-[#202F48] text-brand-700 dark:text-brand-300 border border-[#D0E2FD] dark:border-[#2C4164]"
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
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition-colors shadow-sm"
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
            <article className="group bg-white dark:bg-[#17243A] rounded-2xl border border-[#D8E4F8] dark:border-[#263C5F] shadow-card hover:border-brand-400 dark:hover:border-brand-400 hover:shadow-lifted transition-all duration-300 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Project Information Column */}
                <div className="lg:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4 order-2 lg:order-1">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {embeddedProject.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {embeddedProject.overview}
                    </p>

                    {/* Hardware Scope */}
                    <div className="p-3 rounded-xl bg-[#F5F8FF] dark:bg-[#202F48] border border-[#DCE6F5] dark:border-[#2C4164] text-xs text-ink-soft leading-relaxed">
                      <strong className="text-ink font-semibold">Hardware Scope: </strong>
                      {embeddedProject.myContribution}
                    </div>

                    {/* Hardware Specifications */}
                    <div className="space-y-1.5 py-2 border-y border-[#D8E4F8] dark:border-[#263C5F] text-xs">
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
                          className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[#EAF1FF] dark:bg-[#202F48] text-brand-700 dark:text-brand-300 border border-[#D0E2FD] dark:border-[#2C4164]"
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
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition-colors shadow-sm"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>Explore GitHub Code</span>
                    </a>
                  </div>

                </div>

                {/* Hardware Project — Honest Description */}
                <div className="lg:col-span-7 bg-[#0b1320] p-6 sm:p-8 lg:p-10 flex flex-col justify-center order-1 lg:order-2 border-b lg:border-b-0 lg:border-l border-zinc-800/60">
                  <div className="max-w-sm space-y-5">
                    <div>
                      <p className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 mb-2">
                        Hardware &amp; Firmware
                      </p>
                      <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                        ESP8266 Microcontroller Projects
                      </h4>
                    </div>

                    <div className="space-y-3 text-xs text-zinc-400 leading-relaxed">
                      <p>
                        Built firmware in C/C++ using Arduino IDE for the ESP8266 (ESP-12E) module. 
                        Worked with GPIO signal routing, analog sensor acquisition via the ADC pin, 
                        PWM-based servo and motor control, and serial telemetry monitoring at 115200 baud.
                      </p>
                      <p>
                        Circuits were prototyped on breadboards with wired sensor and actuator connections. 
                        Serial Monitor was used to verify sensor reads and signal output in real time.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-zinc-800 grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase tracking-wider mb-0.5">Microcontroller</span>
                        <span className="text-zinc-300 font-medium">ESP8266 / ESP-12E</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase tracking-wider mb-0.5">Firmware Tool</span>
                        <span className="text-zinc-300 font-medium">Arduino IDE (C++)</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase tracking-wider mb-0.5">Interfaces</span>
                        <span className="text-zinc-300 font-medium">GPIO, ADC, PWM</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase tracking-wider mb-0.5">Telemetry</span>
                        <span className="text-zinc-300 font-medium">UART @ 115200 baud</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </article>
          )}

        </div>

        {/* =========================================================================
            SECTION 4: REDESIGNED GITHUB CTA (Clean, authentic, no bulky marketing box)
           ========================================================================= */}
        <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#D8E4F8] dark:border-[#202F48] flex flex-col sm:flex-row items-center justify-between gap-5">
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
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-brand-600 text-white font-medium text-xs sm:text-sm hover:bg-brand-700 hover:-translate-y-0.5 transition-all duration-200 shrink-0 shadow-sm hover:shadow"
          >
            <FaGithub className="w-4 h-4" />
            <span>Visit GitHub Profile</span>
          </a>
        </div>

      </div>
    </section>
  );
}
