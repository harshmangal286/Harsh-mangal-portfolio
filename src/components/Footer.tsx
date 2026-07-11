/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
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
        darkMode ? 'bg-dark-bg text-white border-white/5' : 'bg-slate-50 text-slate-900 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Logo & Credits */}
          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <span className="font-display font-black text-lg tracking-tight">
                Harsh Mangal
              </span>
              <span className="text-[10px] text-aws-orange font-mono font-bold uppercase tracking-widest border border-aws-orange/20 bg-aws-orange/5 px-2 py-0.5 rounded-full">
                Engineering &bull; Cloud
              </span>
            </div>
            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              &copy; {currentYear} Harsh Mangal. All rights reserved.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-4">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-lg border transition-all duration-300 ${
                darkMode
                  ? 'border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                  : 'border-black/5 bg-white text-slate-600 hover:text-slate-900 hover:bg-black/5'
              }`}
              title="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-lg border transition-all duration-300 ${
                darkMode
                  ? 'border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                  : 'border-black/5 bg-white text-slate-600 hover:text-blue-600 hover:bg-black/5'
              }`}
              title="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className={`p-2 rounded-lg border transition-all duration-300 ${
                darkMode
                  ? 'border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                  : 'border-black/5 bg-white text-slate-600 hover:text-red-500 hover:bg-black/5'
              }`}
              title="Mail"
            >
              <Mail size={16} />
            </a>
          </div>

          {/* Back to top scroll button */}
          <button
            onClick={scrollToTop}
            className={`p-3 rounded-xl border transition-all duration-300 group hover:-translate-y-0.5 cursor-pointer ${
              darkMode
                ? 'border-white/10 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10'
                : 'border-black/10 bg-white text-slate-700 hover:text-slate-900 hover:bg-black/5 shadow-sm'
            }`}
            title="Back to Top"
          >
            <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform animate-bounce" />
          </button>

        </div>
      </div>
    </footer>
  );
}
