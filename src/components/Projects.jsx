import React, { useRef, useState, useEffect } from 'react';
import { FiExternalLink, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS, PERSONAL_INFO } from '../config/portfolioData';

export default function Projects() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

      const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 360;
      const index = Math.round(scrollLeft / (cardWidth + 24));
      setActiveIdx(Math.min(Math.max(index, 0), PROJECTS.length - 1));
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 360;
      const scrollAmount = direction === 'left' ? -(cardWidth + 24) : cardWidth + 24;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollToProject = (index) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 360;
      scrollRef.current.scrollTo({ left: index * (cardWidth + 24), behavior: 'smooth' });
    }
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-8 sm:py-10 lg:py-14 bg-[#F5F8FF] dark:bg-[#101827] border-b border-[#D8E4F8] dark:border-[#202F48]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Title + Navigation Controls for Horizontal Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
              Featured Projects
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
              Real implementations with functional live deployments and verified codebases.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleScroll('left')}
              disabled={!canScrollLeft}
              className={`p-2.5 rounded-xl border transition-all duration-200 ${
                canScrollLeft
                  ? 'bg-white dark:bg-[#1C2C46] border-[#D8E4F8] dark:border-[#263F65] text-ink hover:border-brand-400 hover:text-brand-600 shadow-xs cursor-pointer'
                  : 'bg-canvas-subtle/50 border-canvas-border/40 text-ink-faint cursor-not-allowed opacity-40'
              }`}
              aria-label="Previous project"
              title="Previous project"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              disabled={!canScrollRight}
              className={`p-2.5 rounded-xl border transition-all duration-200 ${
                canScrollRight
                  ? 'bg-white dark:bg-[#1C2C46] border-[#D8E4F8] dark:border-[#263F65] text-ink hover:border-brand-400 hover:text-brand-600 shadow-xs cursor-pointer'
                  : 'bg-canvas-subtle/50 border-canvas-border/40 text-ink-faint cursor-not-allowed opacity-40'
              }`}
              aria-label="Next project"
              title="Next project"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* =========================================================================
            HORIZONTAL ROW TRACK (3 VISIBLE ON DESKTOP WITH SMOOTH SCROLL)
           ========================================================================= */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex items-stretch gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory py-2 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECTS.map((project) => {
            const isHardware = project.id === 'embedded-systems-iot';

            return (
              <article
                key={project.id}
                className="group w-[300px] sm:w-[350px] lg:w-[380px] shrink-0 snap-start flex flex-col justify-between bg-white dark:bg-[#17243A] rounded-2xl border border-[#D8E4F8] dark:border-[#263C5F] shadow-sm hover:border-brand-400 dark:hover:border-brand-400 hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                {/* Visual Preview / Header Thumbnail */}
                <div className="bg-slate-900 border-b border-slate-800 shrink-0">
                  {/* Browser URL Bar / Terminal Bar */}
                  <div className="px-3.5 py-2 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
                    <span className="text-[11px] text-slate-400 truncate max-w-[200px]">
                      {isHardware
                        ? 'UART @ 115200 baud'
                        : project.liveUrl
                        ? new URL(project.liveUrl).hostname
                        : 'github.com/repository'}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      {isHardware ? 'Hardware' : 'Live'}
                    </span>
                  </div>

                  {/* Thumbnail Image or Hardware Terminal */}
                  {isHardware ? (
                    <div className="h-[175px] bg-[#0b1320] p-4 flex flex-col justify-between font-mono text-xs">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-emerald-400 block mb-1">
                          ESP-12E / ESP8266 Microcontroller
                        </span>
                        <p className="text-zinc-300 text-xs leading-relaxed font-sans line-clamp-2">
                          Firmware in C/C++ via Arduino IDE for analog telemetry, GPIO routing, and PWM actuation.
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-zinc-800/80 grid grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <span className="text-zinc-500 block text-[9px] uppercase">Interfaces</span>
                          <span className="text-zinc-300 font-medium">GPIO • ADC • PWM</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block text-[9px] uppercase">Protocol</span>
                          <span className="text-zinc-300 font-medium">UART @ 115200</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-[175px] overflow-hidden bg-slate-950 relative">
                      <img
                        src={project.image}
                        alt={`${project.title} Preview`}
                        width={640}
                        height={360}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>

                {/* Project Details Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    {/* Category Tag */}
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 block">
                      {project.category}
                    </span>

                    {/* Project Title */}
                    <h3 className="text-base sm:text-lg font-bold text-ink tracking-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors leading-snug line-clamp-1">
                      {project.title}
                    </h3>

                    {/* Overview Narrative */}
                    <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">
                      {project.overview}
                    </p>

                    {/* Genuine Contribution Note */}
                    <div className="p-2.5 rounded-lg bg-[#F5F8FF] dark:bg-[#1C2C46] border border-[#DCE6F5] dark:border-[#283E62] text-[11px] text-ink-soft leading-snug line-clamp-2">
                      <strong className="text-ink font-semibold">Scope: </strong>
                      {project.myContribution}
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-[#EAF1FF] dark:bg-[#202F48] text-brand-700 dark:text-brand-300 border border-[#D0E2FD] dark:border-[#2C4164]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="pt-3 border-t border-[#E5EEFA] dark:border-[#263C5F]/60 flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition-colors shadow-xs"
                      >
                        <span>Live Demo</span>
                        <FiExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#1C2C46] text-ink font-semibold text-xs border border-[#D8E4F8] dark:border-[#263F65] hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors shadow-xs"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        <span>Source</span>
                      </a>
                    )}

                    {!project.githubUrl && (
                      <span className="text-[11px] text-ink-muted font-medium ml-1">
                        Client Repository
                      </span>
                    )}
                  </div>

                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Dots Indicator */}
        <div className="flex justify-center items-center gap-2 mt-6">
          {PROJECTS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToProject(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIdx === idx
                  ? 'w-6 bg-brand-600 dark:bg-brand-400'
                  : 'w-1.5 bg-[#D8E4F8] dark:bg-[#263C5F] hover:bg-brand-300'
              }`}
              aria-label={`Scroll to project ${idx + 1}`}
            />
          ))}
        </div>

        {/* =========================================================================
            CLEAN GITHUB CTA BANNER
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
