import React from 'react';
import { FiDownload, FiSend, FiArrowUpRight } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { PERSONAL_INFO, RESUME_URL } from '../config/portfolioData';
import TiltCard from './TiltCard';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92dvh] flex items-center pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 bg-transparent border-b border-[#D8E4F8] dark:border-[#1b2c68a0] overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Greeting, Role, Narrative & Action Buttons */}
          <div className="lg:col-span-6 flex flex-col items-start justify-center order-2 lg:order-1">
            
            {/* Main Headline styled like reference */}
            <h1
              data-sr="top"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink dark:text-white leading-[1.2] lg:leading-[1.25] tracking-tight"
            >
              Hi, <br />
              I'm {' '}
              <span className="text-black-500 font-extrabold">{PERSONAL_INFO.name}</span>,
              <br />
              {' '}
              <span className="text-brand-600 dark:text-[#16f2b3] font-extrabold">
                {PERSONAL_INFO.role}
              </span>
              .
            </h1>

            {/* Narrative summary */}
            <p
              data-sr="top"
              data-sr-delay="60"
              className="mt-4 sm:mt-5 text-sm sm:text-base text-ink-muted dark:text-gray-300 leading-relaxed max-w-xl"
            >
              {PERSONAL_INFO.heroBio}
            </p>

            {/* Social Icons Row matching krishnachavan.me */}
            <div
              data-sr="left"
              data-sr-delay="120"
              className="my-6 sm:my-8 flex items-center gap-3 sm:gap-4"
            >
              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white dark:bg-[#101426] border border-[#D8E4F8] dark:border-[#263F65] text-ink-muted dark:text-blue-400 hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 shadow-sm hover:shadow-blue-500/30 hover:scale-110"
                aria-label="GitHub Profile"
                title="GitHub Profile"
              >
                <FaGithub className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              {PERSONAL_INFO.social.linkedin && (
                <a
                  href={PERSONAL_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white dark:bg-[#101426] border border-[#D8E4F8] dark:border-[#263F65] text-brand-600 dark:text-cyan-400 hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 shadow-sm hover:shadow-blue-500/30 hover:scale-110"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                >
                  <FaLinkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              )}

              <a
                href={`mailto:${PERSONAL_INFO.social.email}`}
                className="p-3 rounded-full bg-white dark:bg-[#101426] border border-[#D8E4F8] dark:border-[#263F65] text-ink-muted dark:text-blue-400 hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 shadow-sm hover:shadow-blue-500/30 hover:scale-110"
                aria-label="Direct Email"
                title="Direct Email"
              >
                <HiOutlineMail className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>

            {/* Action Buttons: "Contact me" and "Get Resume" in signature Blue */}
            <div
              data-sr="bottom"
              data-sr-delay="180"
              className="flex flex-wrap items-center gap-4"
            >
              {/* Contact Me (Blue Gradient Border Pill) */}
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold text-xs sm:text-sm shadow-md hover:shadow-blue-500/30 transition-all duration-300 hover:scale-[1.03]"
              >
                <span className="relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-[#0d1224] text-ink dark:text-white group-hover:bg-transparent group-hover:text-white transition-all duration-300">
                  <span>Contact me</span>
                  <FiSend className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              {/* Get Resume (Filled Blue Gradient Pill) */}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-blue-500/30 transition-all duration-300 hover:scale-[1.03] group"
              >
                <span>Get Resume</span>
                <FiDownload className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>

          </div>

          {/* Right Column: Signature Developer Terminal / Code Card (exact pattern from krishnachavan.me) */}
          <div
            data-sr="right"
            data-sr-delay="100"
            className="lg:col-span-6 order-1 lg:order-2 flex justify-center"
          >
            <TiltCard maxTilt={7} scale={1.015} className="w-full max-w-lg">
              <div className="w-full rounded-2xl border border-[#1b2c68a0] dark:border-[#1b2c68a0] bg-white/95 dark:bg-gradient-to-r dark:from-[#0d1224] dark:to-[#0a0d37] shadow-2xl relative overflow-hidden backdrop-blur-md">
                
                {/* Top Accent Gradient Border */}
                <div className="flex flex-row">
                  <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-blue-500 to-indigo-600"></div>
                  <div className="h-[2px] w-full bg-gradient-to-r from-indigo-600 to-transparent"></div>
                </div>

                {/* Code Box Header Bar */}
                <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between border-b border-[#D8E4F8] dark:border-indigo-950/80 bg-gray-50/70 dark:bg-[#0a0f24]/70">
                  <div className="text-xs font-mono font-semibold text-ink dark:text-[#16f2b3] flex items-center gap-1.5">
                    <span className="text-pink-500 font-bold">developer</span>
                    <span className="text-gray-400">/</span>
                    <span>coder.js</span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    JavaScript
                  </span>
                </div>

                {/* Code Editor Body with Precise Syntax Coloring */}
                <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-ink dark:text-gray-200">
                  <code>
                    <div>
                      <span className="text-pink-600 dark:text-pink-500 font-semibold">const</span>{' '}
                      <span className="text-gray-900 dark:text-white font-semibold">coder</span>{' '}
                      <span className="text-pink-600 dark:text-pink-500 font-semibold">=</span>{' '}
                      <span className="text-gray-500 dark:text-gray-400">{'{'}</span>
                    </div>

                    <div className="pl-4 sm:pl-6">
                      <span className="text-gray-800 dark:text-white">name:</span>{' '}
                      <span className="text-amber-600 dark:text-amber-300 font-medium">'{PERSONAL_INFO.name}'</span>
                      <span className="text-gray-400">,</span>
                    </div>

                    <div className="pl-4 sm:pl-6">
                      <span className="text-gray-800 dark:text-white">role:</span>{' '}
                      <span className="text-amber-600 dark:text-amber-300 font-medium">'{PERSONAL_INFO.role}'</span>
                      <span className="text-gray-400">,</span>
                    </div>

                    <div className="pl-4 sm:pl-6">
                      <span className="text-gray-800 dark:text-white">skills:</span>{' '}
                      <span className="text-gray-400">['</span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">React</span>
                      <span className="text-gray-400">', '</span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">JavaScript</span>
                      <span className="text-gray-400">', '</span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">Tailwind CSS</span>
                      <span className="text-gray-400">', '</span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">Node.js</span>
                      <span className="text-gray-400">', '</span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">Express</span>
                      <span className="text-gray-400">', '</span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">MongoDB</span>
                      <span className="text-gray-400">', '</span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">Java</span>
                      <span className="text-gray-400">'],</span>
                    </div>

                    <div className="pl-4 sm:pl-6">
                      <span className="text-gray-800 dark:text-white">hardWorker:</span>{' '}
                      <span className="text-orange-600 dark:text-orange-400 font-semibold">true</span>
                      <span className="text-gray-400">,</span>
                    </div>

                    <div className="pl-4 sm:pl-6">
                      <span className="text-gray-800 dark:text-white">quickLearner:</span>{' '}
                      <span className="text-orange-600 dark:text-orange-400 font-semibold">true</span>
                      <span className="text-gray-400">,</span>
                    </div>

                    <div className="pl-4 sm:pl-6">
                      <span className="text-gray-800 dark:text-white">problemSolver:</span>{' '}
                      <span className="text-orange-600 dark:text-orange-400 font-semibold">true</span>
                      <span className="text-gray-400">,</span>
                    </div>

                    <div className="pl-4 sm:pl-6">
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium">hireable:</span>{' '}
                      <span className="text-pink-600 dark:text-pink-500 font-semibold">function</span>
                      <span className="text-gray-500 dark:text-gray-400">() {'{'}</span>
                    </div>

                    <div className="pl-8 sm:pl-10">
                      <span className="text-pink-600 dark:text-pink-500 font-semibold">return</span>{' '}
                      <span className="text-gray-500 dark:text-gray-400">(</span>
                    </div>

                    <div className="pl-12 sm:pl-14">
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">this</span>
                      <span className="text-gray-800 dark:text-white">.hardWorker</span>{' '}
                      <span className="text-amber-600 dark:text-amber-300 font-semibold">&amp;&amp;</span>
                    </div>

                    <div className="pl-12 sm:pl-14">
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">this</span>
                      <span className="text-gray-800 dark:text-white">.problemSolver</span>{' '}
                      <span className="text-amber-600 dark:text-amber-300 font-semibold">&amp;&amp;</span>
                    </div>

                    <div className="pl-12 sm:pl-14">
                      <span className="text-cyan-600 dark:text-cyan-400 font-medium">this</span>
                      <span className="text-gray-800 dark:text-white">.skills.length</span>{' '}
                      <span className="text-amber-600 dark:text-amber-300 font-semibold">&gt;=</span>{' '}
                      <span className="text-orange-600 dark:text-orange-400 font-semibold">5</span>
                    </div>

                    <div className="pl-8 sm:pl-10">
                      <span className="text-gray-500 dark:text-gray-400">);</span>
                    </div>

                    <div className="pl-4 sm:pl-6">
                      <span className="text-gray-500 dark:text-gray-400">{'}'}</span>
                    </div>

                    <div>
                      <span className="text-gray-500 dark:text-gray-400">{'};'}</span>
                    </div>
                  </code>
                </div>

              </div>
            </TiltCard>
          </div>

        </div>
      </div>
    </section>
  );
}
