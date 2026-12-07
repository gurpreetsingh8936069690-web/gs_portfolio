import React, { useState } from 'react';
import { LuGraduationCap } from 'react-icons/lu';
import { PERSONAL_INFO } from '../config/portfolioData';
import TiltCard from './TiltCard';

export default function About() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-20 py-10 sm:py-14 lg:py-16 bg-transparent border-b border-[#D8E4F8] dark:border-[#1b2c68a0] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Signature Decorative Section Badge Header */}
        <div
          data-sr="top"
          className="flex justify-center mb-8 lg:mb-12"
        >
          <div className="flex items-center">
            <span className="w-16 sm:w-24 h-[2px] bg-gradient-to-r from-transparent to-pink-500/70"></span>
            <span className="bg-white dark:bg-[#151c38] text-ink dark:text-white px-5 py-2 text-xs sm:text-sm font-bold tracking-widest rounded-xl border border-pink-500/40 shadow-sm uppercase">
              ABOUT ME
            </span>
            <span className="w-16 sm:w-24 h-[2px] bg-gradient-to-l from-transparent to-violet-500/70"></span>
          </div>
        </div>

        {/* 2-Column Grid: Editorial Narrative & Real Color Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Who I Am Narrative + Key Education Highlight */}
          <div
            data-sr="left"
            data-sr-delay="150"
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold tracking-widest uppercase text-pink-500">
                  WHO I AM?
                </span>
                <span className="h-px w-10 bg-pink-500/50"></span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink dark:text-white tracking-tight mb-5 leading-tight">
                Building with Purpose. Engineering with Precision.
              </h2>

              <div className="space-y-4 text-xs sm:text-sm text-ink-muted dark:text-gray-300 leading-relaxed">
                <p className="text-ink dark:text-white font-medium text-sm sm:text-base leading-snug">
                  {PERSONAL_INFO.bioParagraph1}
                </p>
                <p>
                  {PERSONAL_INFO.bioParagraph2}
                </p>
                <p>
                  {PERSONAL_INFO.bioParagraph3}
                </p>
              </div>
            </div>

            {/* Compact Education Metric Strip */}
            <div
              data-sr="bottom"
              data-sr-delay="250"
              className="mt-6 sm:mt-8 p-4 sm:p-5 rounded-2xl bg-white/90 dark:bg-gradient-to-r dark:from-[#0d1224] dark:to-[#0a0d37] border border-[#D8E4F8] dark:border-[#1b2c68a0] shadow-sm"
            >
              <div className="flex items-center gap-2 text-violet-600 dark:text-cyan-400 mb-3">
                <LuGraduationCap className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Academic Focus
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center sm:text-left">
                <div>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                    Degree
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-ink dark:text-white">
                    B.Tech CSE
                  </span>
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                    University
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-ink dark:text-white">
                    {PERSONAL_INFO.university}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                    Duration
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-ink dark:text-white">
                    {PERSONAL_INFO.graduationPeriod}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                    CGPA
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-emerald-500 dark:text-[#16f2b3]">
                    {PERSONAL_INFO.cgpa}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Actual Photograph in Real Colors (Properly Aligned) */}
          <div
            data-sr="right"
            data-sr-delay="200"
            className="lg:col-span-5 flex items-center justify-center"
          >
            <TiltCard maxTilt={8} scale={1.02} className="w-full max-w-xs sm:max-w-sm">
              <div className="relative group w-full rounded-2xl p-2 sm:p-2.5 bg-white/95 dark:bg-gradient-to-r dark:from-[#0d1224] dark:to-[#0a0d37] border border-[#D8E4F8] dark:border-[#1b2c68a0] shadow-xl hover:shadow-2xl hover:border-pink-500/40 transition-all duration-300">
                
                {/* Photo Container with Real Color rendering */}
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-[#0a0f24] relative">
                  {photoError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <p className="text-base font-bold text-ink dark:text-white">{PERSONAL_INFO.name}</p>
                      <p className="text-xs text-ink-muted dark:text-gray-400 mt-1">{PERSONAL_INFO.role}</p>
                    </div>
                  ) : (
                    <img
                      src={PERSONAL_INFO.photo}
                      alt="Gurpreet Singh — Developer"
                      width={400}
                      height={400}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      onError={() => setPhotoError(true)}
                    />
                  )}
                  
                  {/* Subtle border outline */}
                  <div className="absolute inset-0 rounded-xl border border-black/5 dark:border-white/10 pointer-events-none" />
                </div>

              </div>
            </TiltCard>
          </div>

        </div>

      </div>
    </section>
  );
}
