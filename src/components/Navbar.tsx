/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Credentials' },
    { id: 'achievements', label: 'Impact' },
    { id: 'github', label: 'Stats' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Check if scrolled down for background styling
      setScrolled(window.scrollY > 20);

      // Determine active section
      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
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
      const offset = 80;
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
            ? 'bg-dark-bg/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg shadow-black/10'
            : 'bg-white/80 backdrop-blur-md border-b border-black/5 py-3 shadow-md'
          : 'bg-transparent py-5'
      }`}
    >
      {/* Scroll Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gray-800/10 dark:bg-white/5">
        <div
          className="h-full bg-aws-orange transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => scrollToSection('hero')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-aws-orange flex items-center justify-center font-display font-bold text-white shadow-md shadow-aws-orange/20 group-hover:rotate-6 transition-transform">
              HM
            </div>
            <div className="hidden sm:block text-left">
              <span className={`font-display font-bold tracking-tight text-lg block ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Harsh Mangal
              </span>
              <span className="text-[10px] text-aws-orange font-mono font-bold uppercase tracking-wider block">
                AI &amp; Cloud Leader
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 rounded-md text-xs font-medium transition-all duration-200 uppercase tracking-wider font-sans ${
                  activeSection === item.id
                    ? 'text-aws-orange dark:text-aws-orange font-semibold bg-aws-orange/5'
                    : darkMode
                    ? 'text-gray-400 hover:text-white hover:bg-white/5'
                    : 'text-gray-600 hover:text-slate-900 hover:bg-black/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Area */}
          <div className="flex items-center space-x-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-lg border transition-all duration-300 ${
                darkMode
                  ? 'border-white/10 bg-white/5 text-yellow-400 hover:bg-white/10'
                  : 'border-black/10 bg-black/5 text-slate-700 hover:bg-black/10'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Resume Button */}
            <button
              onClick={() => scrollToSection('contact')}
              className="hidden sm:flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-aws-orange to-amber-500 hover:from-aws-orange hover:to-amber-600 text-white font-medium text-sm transition-all duration-300 shadow-md shadow-aws-orange/20 hover:shadow-lg hover:shadow-aws-orange/30 transform hover:-translate-y-0.5"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span>Hire Me</span>
            </button>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2.5 rounded-lg border transition-all duration-200 ${
                darkMode
                  ? 'border-white/10 bg-white/5 text-gray-300 hover:bg-white/10'
                  : 'border-black/10 bg-black/5 text-slate-700 hover:bg-black/10'
              }`}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`lg:hidden absolute top-full left-0 right-0 border-b shadow-2xl ${
              darkMode
                ? 'bg-dark-bg/95 backdrop-blur-lg border-white/5'
                : 'bg-white/95 backdrop-blur-lg border-black/5'
            }`}
          >
            <div className="px-4 pt-3 pb-6 space-y-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? 'text-white bg-aws-orange font-bold'
                      : darkMode
                      ? 'text-gray-300 hover:text-white hover:bg-white/5'
                      : 'text-gray-600 hover:text-slate-900 hover:bg-black/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-800/10 dark:border-white/5 px-4 flex justify-between items-center">
                <span className={`text-xs font-mono font-bold uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                  Theme Settings
                </span>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs font-medium ${
                    darkMode ? 'border-white/10 text-yellow-400 bg-white/5' : 'border-black/10 text-slate-700 bg-black/5'
                  }`}
                >
                  {darkMode ? <Sun size={14} /> : <Moon size={14} />}
                  <span>{darkMode ? 'Light' : 'Dark'} Mode</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
