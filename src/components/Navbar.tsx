/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { navSections, personalInfo } from '../data';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      setScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 180;
      for (const item of navSections) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 72;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-[#120b12]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-xl shadow-black/20'
            : 'bg-[#faf7f2]/95 backdrop-blur-md border-b border-stone-200/90 py-3 shadow-sm'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      {/* Scroll Progress Indicator */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-black/5 dark:bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Masthead */}
          <button
            onClick={() => scrollToSection('intro')}
            className="flex items-center space-x-3 text-left cursor-pointer group"
          >
            <div className="w-8 h-8 rounded border border-secondary/30 bg-surface flex items-center justify-center font-display font-bold text-secondary text-sm group-hover:border-secondary transition-colors">
              HM
            </div>
            <div>
              <span
                className={`font-display font-semibold tracking-tight text-base sm:text-lg block leading-tight ${
                  darkMode ? 'text-text' : 'text-slate-900'
                }`}
              >
                Harsh Mangal
              </span>
              <span className="text-[10px] text-muted font-mono tracking-wider block">
                Engineering &bull; Product &bull; Leadership
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navSections.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive
                      ? darkMode
                        ? 'text-secondary bg-surface border border-secondary/30 font-medium'
                        : 'text-stone-950 bg-stone-200/80 border border-stone-300 font-semibold'
                      : darkMode
                      ? 'text-muted hover:text-text hover:bg-white/5'
                      : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center space-x-3">
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center space-x-1 text-xs font-mono px-3 py-1.5 rounded border transition-colors ${
                darkMode
                  ? 'border-white/10 text-muted hover:text-secondary hover:border-secondary/40'
                  : 'border-stone-300 bg-white text-stone-700 hover:text-stone-950 hover:border-stone-400 shadow-sm'
              }`}
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={12} />
            </a>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle visual theme"
              className={`p-2 rounded border transition-all duration-200 cursor-pointer ${
                darkMode
                  ? 'border-white/10 bg-surface text-secondary hover:border-secondary/40'
                  : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100 shadow-sm'
              }`}
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className={`lg:hidden p-2 rounded border transition-all ${
                darkMode
                  ? 'border-white/10 bg-surface text-text'
                  : 'border-stone-300 bg-white text-stone-800'
              }`}
            >
              {isOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className={`lg:hidden border-b overflow-hidden ${
              darkMode ? 'bg-[#120b12] border-white/10' : 'bg-[#faf7f2] border-stone-200 shadow-lg'
            }`}
          >
            <div className="px-4 py-4 space-y-1.5">
              {navSections.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3 py-2 rounded text-xs font-mono flex items-center justify-between ${
                    activeSection === item.id
                      ? darkMode
                        ? 'bg-surface text-secondary border border-secondary/30'
                        : 'bg-black/5 text-slate-900 font-semibold'
                      : darkMode
                      ? 'text-muted hover:text-text'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              ))}

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-muted">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary"
                >
                  GitHub &rarr;
                </a>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary"
                >
                  LinkedIn &rarr;
                </a>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-secondary">
                  Email &rarr;
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
