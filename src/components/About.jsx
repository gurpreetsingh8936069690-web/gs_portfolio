import React from 'react';
import { User, GraduationCap, Code, Compass, ArrowUpRight, Terminal, BookOpen, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../config/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 lg:py-36 bg-canvas border-b border-canvas-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-4">
            <User className="w-3.5 h-3.5" />
            <span>Background & Mindset</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            Engineering with focus, curiosity, and practical rigor.
          </h2>
        </div>

        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Natural Written Narrative */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="space-y-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              <p className="text-ink font-medium text-lg sm:text-xl">
                I am a third-year Computer Science and Engineering student at Sandip University (2024–2028),
                currently sharpening my skills as a Web Developer Intern at ThinkBuild.
              </p>
              
              <p>
                My journey into programming began with foundational languages like C and C++, where I developed
                an appreciation for computational logic, memory discipline, and structured problem-solving. As I
                transitioned into web engineering, that foundational rigor translated into how I construct user
                interfaces: treating layout integrity, component reusability, and responsive behavior as essential
                engineering criteria rather than visual afterthoughts.
              </p>

              <p>
                During my internship at ThinkBuild, I have worked on real-world web implementations, including
                rebuilding The Consistent Academy's platform from the ground up and engineering responsive agency
                interfaces. I spend substantial effort ensuring websites adapt smoothly to every display width—from
                compact 320px smartphones to high-resolution desktop screens—without horizontal overflow, broken
                typography, or fragile layouts.
              </p>

              <p>
                Outside of browser environments, I explore hardware computing with Arduino IDE and ESP8266 microcontrollers,
                experimenting with sensor telemetry, GPIO routing, and PWM signaling. Bridging software logic with
                physical peripherals has broadened how I think about systems end-to-end.
              </p>
            </div>

            {/* Current Learning Horizon */}
            <div className="p-6 rounded-2xl bg-canvas-pure border border-canvas-border shadow-card space-y-3">
              <div className="flex items-center gap-2 text-brand-600 font-semibold text-xs uppercase tracking-wider">
                <Compass className="w-4 h-4" />
                <span>Current Learning Horizon</span>
              </div>
              <p className="text-sm text-ink-soft leading-relaxed">
                Currently advancing through MERN full-stack development (MongoDB, Express, React, Node.js),
                while practicing algorithmic problem-solving in C++ and exploring modern React architecture patterns.
              </p>
            </div>

          </div>

          {/* Right Column: Architectural Principles & Key Anchors */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Academic Credential Card */}
            <div className="p-6 rounded-2xl bg-canvas-pure border border-canvas-border shadow-card space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-canvas-border">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ink">
                    Academic Background
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Sandip University, Nashik
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-canvas-border/60">
                  <span className="text-ink-muted">Degree:</span>
                  <span className="font-semibold text-ink">B.Tech in CSE</span>
                </div>
                <div className="flex justify-between py-1 border-b border-canvas-border/60">
                  <span className="text-ink-muted">Status:</span>
                  <span className="font-semibold text-ink">Third-Year Undergraduate</span>
                </div>
                <div className="flex justify-between py-1 border-b border-canvas-border/60">
                  <span className="text-ink-muted">Duration:</span>
                  <span className="font-semibold text-ink">2024 — 2028</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-ink-muted">Core Focus:</span>
                  <span className="font-semibold text-ink">Data Structures, OOP, Web Systems</span>
                </div>
              </div>
            </div>

            {/* Three Practical Development Principles */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-ink-subtle font-semibold block px-1">
                Development Values
              </span>

              <div className="p-5 rounded-xl bg-canvas-pure border border-canvas-border shadow-subtle space-y-1.5">
                <h4 className="text-sm font-bold text-ink flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-600" />
                  Responsive Layout Fidelity
                </h4>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Websites should look intentional and balanced at 360px, 768px, 1024px, and 1440px+ without
                  requiring hacky desktop-only workarounds.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-canvas-pure border border-canvas-border shadow-subtle space-y-1.5">
                <h4 className="text-sm font-bold text-ink flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-600" />
                  Clean Component Modularity
                </h4>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Authoring readable, reusable React components with clear prop interfaces, sensible state boundaries,
                  and maintainable folder hierarchies.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-canvas-pure border border-canvas-border shadow-subtle space-y-1.5">
                <h4 className="text-sm font-bold text-ink flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-600" />
                  Engineering Honesty
                </h4>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Representing skills and experience truthfully, with real codebases and functional repositories
                  backing every claim.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
