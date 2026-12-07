import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FiExternalLink, FiEye, FiX, FiCheck, FiArrowUpRight } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { BsGlobe } from 'react-icons/bs';
import { PROJECTS } from '../config/portfolioData';
import TiltCard from './TiltCard';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Keyboard accessibility and body scroll lock when project modal is open
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-10 sm:py-14 lg:py-16 bg-transparent border-b border-[#D8E4F8] dark:border-[#1b2c68a0] relative"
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
              PROJECTS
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
            Featured Work & Applications
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted dark:text-gray-300 leading-relaxed">
            Real implementations with functional live deployments, interactive UI systems, and clean codebases.
          </p>
        </div>

        {/* Projects Grid: 3-column developer cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PROJECTS.map((project, idx) => (
            <TiltCard
              key={project.id}
              maxTilt={8}
              scale={1.02}
              speed={450}
              className="h-full"
            >
              <div
                data-sr="bottom"
                data-sr-delay={(idx % 3) * 70}
                className="group h-full rounded-2xl border border-[#D8E4F8] dark:border-[#1b2c68a0] bg-white/95 dark:bg-gradient-to-b dark:from-[#0d1224] dark:to-[#0a0d37] shadow-xl hover:shadow-2xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
              >
              
              {/* Top Accent Gradient Line */}
              <div className="flex flex-row">
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-blue-600 to-indigo-600"></div>
                <div className="h-[2px] w-full bg-gradient-to-r from-indigo-600 to-transparent"></div>
              </div>

              {/* Project Card Header Bar */}
              <div className="px-4 py-3 flex items-center justify-between border-b border-[#D8E4F8] dark:border-indigo-950/80 bg-gray-50/70 dark:bg-[#0a0f24]/70">
                <p className="text-xs sm:text-sm font-mono font-bold text-ink dark:text-[#16f2b3] truncate">
                  {project.title.split('—')[0].trim()}
                </p>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  {project.category}
                </span>
              </div>

              {/* Project Image Preview with Click-to-Open Interaction */}
              <div
                onClick={() => setSelectedProject(project)}
                className="relative h-44 sm:h-48 overflow-hidden bg-slate-900 cursor-pointer group/img"
                title="Click to open full project details"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                  loading="lazy"
                />
                
                {/* Overlay Preview Indicator */}
                <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5 border border-white/30 shadow-lg">
                    <FiEye className="w-3.5 h-3.5" />
                    <span>Open Project View</span>
                  </span>
                </div>
              </div>

              {/* Developer Code-Style Content Presentation (Reference pattern) */}
              <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed flex-1 flex flex-col justify-between overflow-x-auto text-ink dark:text-gray-200 bg-gray-50/30 dark:bg-transparent">
                <div className="space-y-1.5">
                  <div>
                    <span className="text-pink-600 dark:text-pink-500 font-semibold">const</span>{' '}
                    <span className="text-gray-900 dark:text-white font-semibold">project</span>{' '}
                    <span className="text-pink-600 dark:text-pink-500 font-semibold">=</span>{' '}
                    <span className="text-gray-500 dark:text-gray-400">{'{'}</span>
                  </div>

                  <div className="pl-3 sm:pl-4">
                    <span className="text-gray-800 dark:text-white">name:</span>{' '}
                    <span className="text-amber-600 dark:text-amber-300 font-medium">'{project.title}'</span>,
                  </div>

                  <div className="pl-3 sm:pl-4">
                    <span className="text-gray-800 dark:text-white">tools:</span>{' '}
                    <span className="text-gray-400">['</span>
                    {project.technologies.map((t, i) => (
                      <React.Fragment key={t}>
                        <span className="text-cyan-600 dark:text-cyan-400 font-medium">{t}</span>
                        {i < project.technologies.length - 1 && <span className="text-gray-400">', '</span>}
                      </React.Fragment>
                    ))}
                    <span className="text-gray-400">'],</span>
                  </div>

                  <div className="pl-3 sm:pl-4">
                    <span className="text-gray-800 dark:text-white">myRole:</span>{' '}
                    <span className="text-orange-600 dark:text-orange-400 font-medium">
                      '{project.badge || project.category}'
                    </span>
                    ,
                  </div>

                  <div className="pl-3 sm:pl-4">
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">Description:</span>{' '}
                    <span className="text-gray-600 dark:text-gray-300 font-normal">
                      '{project.shortDescription}'
                    </span>
                  </div>

                  <div>
                    <span className="text-gray-500 dark:text-gray-400">{'};'}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Live Demo, Source Code, and Details View */}
              <div className="p-3.5 sm:p-4 border-t border-[#D8E4F8] dark:border-indigo-950/80 bg-gray-50/70 dark:bg-[#0a0f24]/70 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs shadow-sm hover:shadow-blue-500/25 transition-all hover:scale-105"
                      aria-label={`Open ${project.title} live demo`}
                    >
                      <BsGlobe className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#151c38] border border-[#D8E4F8] dark:border-[#263F65] text-ink dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40 transition-colors text-xs font-semibold"
                      aria-label={`View ${project.title} source code on GitHub`}
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-mono font-medium text-brand-600 dark:text-cyan-400 hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>Details</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </TiltCard>
          ))}
        </div>

      </div>

      {/* =========================================================================
          INTERACTIVE PROJECT DETAILS MODAL ("Opening of Project")
          Portaled to document.body with z-[100] to sit cleanly above all sections & navbar
         ========================================================================= */}
      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-hidden"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Project details for ${selectedProject.title}`}
          >
            {/* Modal Dialog Card: Centered with max-h-[85vh] for comfortable breathing space */}
            <div
              className="relative w-full max-w-2xl max-h-[85vh] sm:max-h-[84vh] flex flex-col rounded-2xl border border-[#D8E4F8] dark:border-blue-500/30 bg-white dark:bg-[#0d1224] shadow-2xl overflow-hidden my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Accent Gradient Line */}
              <div className="flex flex-row flex-shrink-0">
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-blue-500 to-indigo-600"></div>
                <div className="h-[2px] w-full bg-gradient-to-r from-indigo-600 to-transparent"></div>
              </div>

              {/* Modal Header Bar with Pinned High-Contrast Close Button */}
              <div className="px-4 sm:px-6 py-3.5 flex items-center justify-between border-b border-[#D8E4F8] dark:border-indigo-950/80 bg-gray-50/95 dark:bg-[#0a0f24]/95 flex-shrink-0 z-20">
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-brand-600 dark:text-cyan-400">
                  Project Details
                </span>

                {/* Top-Right Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-200/90 dark:bg-[#1a233b] hover:bg-rose-600 hover:text-white text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-700 transition-all font-semibold text-xs shadow-sm cursor-pointer group flex-shrink-0 active:scale-95"
                  aria-label="Close modal"
                  title="Close (Esc)"
                >
                  <FiX className="w-4 h-4 transition-transform group-hover:rotate-90 text-rose-500 group-hover:text-white" />
                  <span className="font-semibold">Close</span>
                </button>
              </div>

              {/* Modal Content Body: Scrollable only within this container */}
              <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1 overscroll-contain">
                {/* Image Preview with 16:9 / 2:1 Aspect Ratio */}
                <div className="rounded-xl overflow-hidden border border-[#D8E4F8] dark:border-indigo-950/80 bg-slate-950 shadow-md aspect-video sm:aspect-[21/9] max-h-48 sm:max-h-56 w-full relative">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Title & Category Badge */}
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-ink dark:text-white tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Overview */}
                <p className="text-xs sm:text-sm text-ink-muted dark:text-gray-300 leading-relaxed">
                  {selectedProject.overview}
                </p>

                {/* My Contribution Callout Box */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-blue-50/70 dark:bg-[#101935]/70 border border-blue-200/70 dark:border-blue-900/40 space-y-1">
                  <p className="font-bold text-xs sm:text-sm text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                    <FiCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>My Contribution & Key Engineering:</span>
                  </p>
                  <p className="text-xs sm:text-sm text-ink dark:text-gray-200 leading-relaxed pl-5">
                    {selectedProject.myContribution}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div>
                  <p className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                    Technologies Used:
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {selectedProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[11px] sm:text-xs font-mono font-semibold rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Sticky Footer Bar with Action Links */}
              <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-t border-[#D8E4F8] dark:border-indigo-950/80 bg-gray-50/95 dark:bg-[#0a0f24]/95 flex items-center justify-start gap-2.5 sm:gap-3 flex-shrink-0 z-20">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-blue-500/30 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    <BsGlobe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>Open Live Website</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white dark:bg-[#151c38] border border-[#D8E4F8] dark:border-[#263F65] text-ink dark:text-white font-semibold text-xs sm:text-sm hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors shadow-sm active:scale-95"
                  >
                    <FaGithub className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>View GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

    </section>
  );
}
