import React from 'react';
import { FiCompass } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { PERSONAL_INFO } from '../config/portfolioData';

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 py-8 sm:py-10 lg:py-12 bg-white dark:bg-[#17243A] border-b border-[#D8E4F8] dark:border-[#202F48]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Clean title without decorative tags or badges */}
        <div className="max-w-3xl mb-5 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            Engineering with focus, curiosity, and practical discipline.
          </h2>
        </div>

        {/* 2-Column Editorial Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Column: Natural Written Narrative */}
          <div className="lg:col-span-7 space-y-3 text-xs sm:text-sm text-ink-muted leading-relaxed">
            <p className="text-ink font-medium text-sm sm:text-base leading-snug">
              {PERSONAL_INFO.bioParagraph1}
            </p>
            <p>
              {PERSONAL_INFO.bioParagraph2}
            </p>
            <p>
              {PERSONAL_INFO.bioParagraph3}
            </p>

            {/* Currently Exploring / Advancing */}
            <div className="pt-3.5 border-t border-[#D8E4F8] dark:border-[#202F48] mt-2">
              <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-1">
                <FiCompass className="w-3.5 h-3.5" />
                <span>Currently Advancing In</span>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">
                Building full-stack capabilities across the <span className="font-semibold text-ink">MERN Stack</span> (MongoDB, Express, React, Node.js), strengthening algorithmic problem solving in <span className="font-semibold text-ink">C++</span>, and exploring performance optimization techniques.
              </p>
            </div>
          </div>

          {/* Right Column: Education Card (Exact match to reference design) */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-3xl bg-white dark:bg-[#1E293B] border border-gray-100 dark:border-gray-800 p-6 sm:p-7 shadow-xs">
              
              {/* Header: Outline Graduation Cap + EDUCATION */}
              <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
                <LuGraduationCap className="w-5 h-5 stroke-[2.2]" />
                <span className="text-xs sm:text-sm font-bold tracking-wider uppercase">
                  EDUCATION
                </span>
              </div>

              {/* Degree Title & University */}
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight mt-3 leading-snug">
                {PERSONAL_INFO.degree}
              </h3>
              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 font-normal mt-1">
                {PERSONAL_INFO.university}
              </p>

              {/* Horizontal Divider */}
              <div className="w-full h-px bg-gray-100 dark:bg-gray-800/80 my-5 sm:my-6" />

              {/* 2x2 Metric Grid */}
              <div className="grid grid-cols-2 gap-y-5 sm:gap-y-6 gap-x-4">
                
                {/* Graduation Year */}
                <div>
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 block mb-1">
                    GRADUATION YEAR
                  </span>
                  <p className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                    {PERSONAL_INFO.graduationPeriod}
                  </p>
                </div>

                {/* CGPA */}
                <div>
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 block mb-1">
                    CGPA
                  </span>
                  <p className="text-sm sm:text-base font-bold text-emerald-500 dark:text-emerald-400">
                    {PERSONAL_INFO.cgpa}
                  </p>
                </div>

                {/* Stream */}
                <div>
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 block mb-1">
                    STREAM
                  </span>
                  <p className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                    {PERSONAL_INFO.stream}
                  </p>
                </div>

                {/* Status */}
                <div>
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 block mb-1">
                    STATUS
                  </span>
                  <p className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                    {PERSONAL_INFO.status}
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
