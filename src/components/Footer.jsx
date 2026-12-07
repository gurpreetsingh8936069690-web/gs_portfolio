import React from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { PERSONAL_INFO } from '../config/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101827] dark:bg-[#0B101A] text-slate-200 border-t border-[#1E2D45] dark:border-[#192438] py-3.5 sm:py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Bottom Bar: Minimal Spacing & Symmetrical Height */}
        <div
          data-sr="bottom"
          className="flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-slate-400"
        >
          <p className="tracking-tight">© {new Date().getFullYear()} Gurpreet Singh. All rights reserved.</p>
          
          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-1.5">
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-[#17253D] hover:bg-[#203454] text-slate-300 hover:text-white border border-[#263F65] transition-all hover:scale-105"
              aria-label="GitHub"
              title="GitHub"
            >
              <FaGithub className="w-3.5 h-3.5" />
            </a>

            {PERSONAL_INFO.social.linkedin && (
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-[#17253D] hover:bg-[#203454] text-brand-400 hover:text-brand-300 border border-[#263F65] transition-all hover:scale-105"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href={`mailto:${PERSONAL_INFO.social.email}`}
              className="p-1.5 rounded-lg bg-[#17253D] hover:bg-[#203454] text-slate-300 hover:text-white border border-[#263F65] transition-all hover:scale-105"
              aria-label="Email"
              title="Email"
            >
              <HiOutlineMail className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="p-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white transition-all hover:scale-105 ml-1"
              aria-label="Back to top"
              title="Back to top"
            >
              <FiArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
