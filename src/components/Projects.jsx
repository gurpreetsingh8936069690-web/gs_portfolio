import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  FiEye,
  FiX,
  FiCheck,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { BsGlobe } from 'react-icons/bs';
import { PROJECTS } from '../config/portfolioData';
import TiltCard from './TiltCard';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(PROJECTS.length > 1);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const suppressClickRef = useRef(false);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  // Update scroll arrows, active dot, and lightweight GPU scroll-depth effect
  const updateCarouselVisuals = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft < maxScroll - 8);

    const slides = Array.from(track.children);
    if (slides.length === 0) return;

    // Determine active project indicator cleanly across start, middle, and end
    if (scrollLeft <= 10) {
      setActiveIdx(0);
    } else if (scrollLeft >= maxScroll - 10) {
      setActiveIdx(slides.length - 1);
    } else {
      let nearestIdx = 0;
      let smallestDiff = Infinity;
      slides.forEach((slide, i) => {
        const diff = Math.abs(slide.offsetLeft - scrollLeft);
        if (diff < smallestDiff) {
          smallestDiff = diff;
          nearestIdx = i;
        }
      });
      setActiveIdx(nearestIdx);
    }

    // Subtle horizontal scroll depth animation directly on slide wrappers (0 React re-renders)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const viewLeft = scrollLeft;
    const viewRight = scrollLeft + clientWidth;

    slides.forEach((slide) => {
      if (prefersReducedMotion) {
        slide.style.opacity = '1';
        slide.style.transform = 'none';
        return;
      }

      const itemLeft = slide.offsetLeft;
      const itemWidth = slide.offsetWidth || 1;
      const itemRight = itemLeft + itemWidth;

      const visibleWidth = Math.max(0, Math.min(itemRight, viewRight) - Math.max(itemLeft, viewLeft));
      const ratio = Math.min(1, visibleWidth / itemWidth);

      // Cards mostly inside viewport stay full scale & crisp; peeking edge cards subtly ease
      const eased = ratio >= 0.7 ? 1 : ratio / 0.7;
      const scale = 0.95 + 0.05 * eased;
      const opacity = 0.65 + 0.35 * eased;

      slide.style.opacity = opacity.toFixed(3);
      slide.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
    });
  }, []);

  const handleTrackScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      updateCarouselVisuals();
    });
  }, [updateCarouselVisuals]);

  useEffect(() => {
    updateCarouselVisuals();
    window.addEventListener('resize', handleTrackScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', handleTrackScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateCarouselVisuals, handleTrackScroll]);

  // Smooth step scrolling for Previous / Next buttons (measures exact card + gap)
  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const slides = track.children;
    const step =
      slides.length > 1
        ? slides[1].offsetLeft - slides[0].offsetLeft
        : slides[0]
          ? slides[0].offsetWidth + 24
          : 380;
    track.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  // Smooth jump to a specific project slide when clicking pagination dots
  const scrollToSlide = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const targetSlide = track.children[index];
    if (!targetSlide) return;
    track.scrollTo({
      left: Math.max(0, targetSlide.offsetLeft - 4),
      behavior: 'smooth',
    });
  };

  const handleTrackKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByCard('right');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByCard('left');
    }
  };

  // Support Shift + Mouse Wheel horizontal scrolling without hijacking normal vertical page scroll
  const handleWheel = (e) => {
    const track = trackRef.current;
    if (!track) return;
    if (e.shiftKey && Math.abs(e.deltaY) > 0) {
      e.preventDefault();
      track.scrollLeft += e.deltaY;
    }
  };

  // Mouse drag-to-scroll handlers (touch devices already use native inertial swipe)
  const handleMouseDown = (e) => {
    if (e.button !== 0 || !trackRef.current) return;
    // Do not initiate drag when clicking buttons or links directly
    if (e.target.closest('a, button')) return;
    dragRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag.active || !track) return;
    const deltaX = e.pageX - drag.startX;
    if (Math.abs(deltaX) > 6) {
      drag.moved = true;
    }
    if (drag.moved) {
      track.scrollLeft = drag.startScrollLeft - deltaX * 1.15;
    }
  };

  const stopDragging = () => {
    if (!dragRef.current.active) return;
    if (dragRef.current.moved) {
      suppressClickRef.current = true;
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handleClickCapture = (e) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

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
          className="text-center max-w-2xl mx-auto mb-6 sm:mb-8"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink dark:text-white tracking-tight">
            Featured Work & Applications
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-muted dark:text-gray-300 leading-relaxed">
            Real implementations with functional live deployments, interactive UI systems, and clean codebases.
          </p>
        </div>

        {/* Horizontal Carousel Controls Bar */}
        <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
          <div className="flex items-center gap-2 text-xs font-mono text-ink-muted dark:text-gray-400">
            <span className="inline-block w-2 h-2 rounded-full bg-blue-600 dark:bg-cyan-400"></span>
            <span>
              {String(activeIdx + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline text-ink-subtle dark:text-gray-500">
              • Scroll or drag horizontally
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard('left')}
              disabled={!canScrollLeft}
              aria-label="Scroll projects left"
              title="Previous project"
              className={`p-2 sm:p-2.5 rounded-xl border transition-all duration-200 ${
                canScrollLeft
                  ? 'bg-white/95 dark:bg-[#151c38] border-[#D8E4F8] dark:border-[#263F65] text-ink dark:text-white hover:border-blue-500 hover:text-blue-600 dark:hover:text-cyan-400 shadow-sm cursor-pointer active:scale-95'
                  : 'bg-gray-100/60 dark:bg-[#0d1224]/60 border-[#D8E4F8]/50 dark:border-[#1b2c68]/40 text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-50'
              }`}
            >
              <FiChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard('right')}
              disabled={!canScrollRight}
              aria-label="Scroll projects right"
              title="Next project"
              className={`p-2 sm:p-2.5 rounded-xl border transition-all duration-200 ${
                canScrollRight
                  ? 'bg-white/95 dark:bg-[#151c38] border-[#D8E4F8] dark:border-[#263F65] text-ink dark:text-white hover:border-blue-500 hover:text-blue-600 dark:hover:text-cyan-400 shadow-sm cursor-pointer active:scale-95'
                  : 'bg-gray-100/60 dark:bg-[#0d1224]/60 border-[#D8E4F8]/50 dark:border-[#1b2c68]/40 text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-50'
              }`}
            >
              <FiChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Projects Horizontal Scroll Track */}
        <div data-sr="bottom">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            onWheel={handleWheel}
            onKeyDown={handleTrackKeyDown}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            onClickCapture={handleClickCapture}
            tabIndex={0}
            className={`relative flex items-stretch gap-5 sm:gap-6 overflow-x-auto py-3 px-1 select-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:outline-none ${
              isDragging
                ? 'cursor-grabbing snap-none'
                : 'cursor-grab snap-x snap-mandatory scroll-smooth'
            }`}
            role="region"
            aria-label="Projects horizontal carousel"
          >
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="w-[84vw] max-w-[350px] sm:w-[355px] sm:max-w-none lg:w-[372px] shrink-0 snap-start flex transition-[transform,opacity] duration-300 ease-out will-change-transform"
              >
                <TiltCard
                  maxTilt={8}
                  scale={1.02}
                  speed={450}
                  className="h-full w-full"
                >
                  <div className="group h-full rounded-2xl border border-[#D8E4F8] dark:border-[#1b2c68a0] bg-white/95 dark:bg-gradient-to-b dark:from-[#0d1224] dark:to-[#0a0d37] shadow-xl hover:shadow-2xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden relative">
                  
                  {/* Top Accent Gradient Line */}
                  <div className="flex flex-row">
                    <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-blue-600 to-indigo-600"></div>
                    <div className="h-[2px] w-full bg-gradient-to-r from-indigo-600 to-transparent"></div>
                  </div>

                  {/* Project Card Header Bar */}
                  <div className="px-4 py-3 flex items-center justify-between gap-2 border-b border-[#D8E4F8] dark:border-indigo-950/80 bg-gray-50/70 dark:bg-[#0a0f24]/70">
                    <p className="text-xs sm:text-sm font-mono font-bold text-ink dark:text-[#16f2b3] truncate">
                      {project.title.split('—')[0].trim()}
                    </p>
                    <span className="shrink-0 whitespace-nowrap text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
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
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105 pointer-events-none"
                      loading="lazy"
                      draggable={false}
                    />
                    
                    {/* Overlay Preview Indicator */}
                    <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5 border border-white/30 shadow-lg">
                        <FiEye className="w-3.5 h-3.5" />
                        <span>Open Project View</span>
                      </span>
                    </div>
                  </div>

                  {/* Developer Code-Style Content Presentation */}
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
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono font-medium text-brand-600 dark:text-cyan-400 hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <span>Details</span>
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </TiltCard>
            </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots Indicator */}
        <div className="flex justify-center items-center gap-2 mt-4">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIdx === idx
                  ? 'w-7 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-sm shadow-blue-500/30'
                  : 'w-2 bg-[#C8DAFA] dark:bg-[#263C5F] hover:bg-blue-400'
              }`}
              aria-label={`View ${project.title}`}
              title={project.title.split('—')[0].trim()}
            />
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
