import React, { useState } from 'react';
import { FiArrowDown } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { PERSONAL_INFO } from '../config/portfolioData';

export default function Hero() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 bg-[#F5F8FF] dark:bg-[#101827] border-b border-[#D8E4F8] dark:border-[#202F48] overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Editorial Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start justify-center">
            
            {/* Name & Primary Headline */}
            <div className="space-y-1 sm:space-y-1.5">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink tracking-tight leading-[1.08]">
                Hi, I'm Gurpreet Singh
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-brand-600 dark:text-brand-400 tracking-tight">
                {PERSONAL_INFO.subRole}
              </p>
            </div>

            {/* Concise narrative description */}
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
              {PERSONAL_INFO.heroBio}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-brand-600 text-white font-semibold text-xs sm:text-sm hover:bg-brand-700 transition-all duration-200 shadow-sm hover:shadow-md group"
              >
                <span>View My Work</span>
                <FiArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-white dark:bg-[#1C2C46] text-ink font-semibold text-xs sm:text-sm border border-[#D8E4F8] dark:border-[#263F65] hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors shadow-subtle"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Separate Verified Social Profiles Row */}
            <div className="mt-4 flex items-center gap-2.5">
              <span className="text-xs font-medium text-ink-muted mr-1">Connect:</span>
              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-[#1C2C46] border border-[#D8E4F8] dark:border-[#263F65] text-ink-muted hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-400 transition-colors shadow-subtle"
                aria-label="GitHub Profile"
                title="GitHub Profile"
              >
                <FaGithub className="w-4 h-4" />
              </a>

              {PERSONAL_INFO.social.linkedin && (
                <a
                  href={PERSONAL_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white dark:bg-[#1C2C46] border border-[#D8E4F8] dark:border-[#263F65] text-brand-600 dark:text-brand-400 hover:text-brand-700 hover:border-brand-400 transition-colors shadow-subtle"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
              )}

              <a
                href={`mailto:${PERSONAL_INFO.social.email}`}
                className="p-2.5 rounded-xl bg-white dark:bg-[#1C2C46] border border-[#D8E4F8] dark:border-[#263F65] text-ink-muted hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-400 transition-colors shadow-subtle"
                aria-label="Direct Email"
                title="Direct Email"
              >
                <HiOutlineMail className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: Actual Photograph with subtle hover zoom interaction */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-sm">
              <div className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#1C2C46] border border-[#D8E4F8] dark:border-[#263F65] shadow-sm hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md transition-all duration-500 ease-out touch-manipulation">
                {photoError ? (
                  <div className="h-[320px] sm:h-[360px] flex flex-col items-center justify-center p-6 text-center bg-canvas-subtle">
                    <span className="text-xs font-mono font-semibold uppercase text-brand-600 mb-2">Photograph Location</span>
                    <p className="text-sm font-semibold text-ink">Gurpreet Singh</p>
                    <p className="text-xs text-ink-muted mt-1">Place photo at public/assets/gurpreet.jpg</p>
                  </div>
                ) : (
                  <img
                    src={PERSONAL_INFO.photo}
                    alt="Gurpreet Singh — Web Developer"
                    width={384}
                    height={360}
                    className="w-full h-[320px] sm:h-[360px] object-cover object-top transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:-translate-y-0.5"
                    onError={() => setPhotoError(true)}
                  />
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
