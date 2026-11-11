/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data';

interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer
      className={`py-12 transition-colors duration-300 border-t ${
        darkMode ? 'bg-[#120b12] text-text border-white/10' : 'bg-slate-50 text-slate-900 border-slate-200'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-white/10">
          
          {/* Identity & Tagline */}
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <span className="font-display font-semibold text-lg tracking-tight">
                Harsh Mangal
              </span>
              <span className="text-[10px] text-secondary font-mono uppercase tracking-widest border border-secondary/30 bg-secondary/10 px-2 py-0.5 rounded">
                B.Tech CSE (AI)
              </span>
            </div>
            <p className="text-xs font-mono text-muted">
              {personalInfo.tagline}
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center space-x-2.5">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded border text-xs font-mono transition-colors flex items-center space-x-1.5 ${
                darkMode
                  ? 'border-white/10 bg-surface text-muted hover:text-text hover:border-secondary/40'
                  : 'border-slate-300 bg-white text-slate-700 hover:text-slate-950'
              }`}
              title="GitHub"
            >
              <Github size={13} />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded border text-xs font-mono transition-colors flex items-center space-x-1.5 ${
                darkMode
                  ? 'border-white/10 bg-surface text-muted hover:text-secondary hover:border-secondary/40'
                  : 'border-slate-300 bg-white text-slate-700 hover:text-slate-950'
              }`}
              title="LinkedIn"
            >
              <Linkedin size={13} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className={`p-2 rounded border text-xs font-mono transition-colors flex items-center space-x-1.5 ${
                darkMode
                  ? 'border-white/10 bg-surface text-muted hover:text-text hover:border-secondary/40'
                  : 'border-slate-300 bg-white text-slate-700 hover:text-slate-950'
              }`}
              title="Email"
            >
              <Mail size={13} />
              <span className="hidden sm:inline">Email</span>
            </a>

            <button
              onClick={scrollToTop}
              className={`p-2 rounded border transition-all cursor-pointer ${
                darkMode
                  ? 'border-white/10 bg-surface text-secondary hover:border-secondary/40'
                  : 'border-slate-300 bg-white text-slate-700 hover:text-slate-950 shadow-sm'
              }`}
              title="Return to top"
            >
              <ArrowUp size={13} />
            </button>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-muted gap-2">
          <div>
            &copy; {currentYear} Harsh Mangal &bull; Mandsaur University, MP (2024–2028)
          </div>
          <div className="italic text-[11px]">
            AI Engineering &bull; Product Thinking &bull; Leadership &amp; Execution
          </div>
        </div>
      </div>
    </footer>
  );
}
