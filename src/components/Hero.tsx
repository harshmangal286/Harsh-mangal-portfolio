/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, FileText, ArrowRight, Cloud, Brain, Server } from 'lucide-react';
import { motion } from 'motion/react';
import { personalInfo } from '../data';

interface HeroProps {
  darkMode: boolean;
}

export default function Hero({ darkMode }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const titles = personalInfo.titles;
    let timer: any;
    const currentFullText = titles[currentIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
        setTypingSpeed(40);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(currentFullText.slice(0, currentText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    if (!isDeleting && currentText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000); // Hold typing
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % titles.length);
      setTypingSpeed(150);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentIndex]);

  const scrollToSection = (id: string) => {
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
    <section
      id="hero"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 transition-colors duration-300 ${
        darkMode ? 'bg-dark-bg text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Dynamic Animated Gradient Blobs in Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] rounded-full mix-blend-multiply filter blur-[80px] sm:blur-[120px] opacity-20 dark:opacity-25 animate-glow bg-aws-orange"
          style={{ animationDelay: '0s' }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full mix-blend-multiply filter blur-[80px] sm:blur-[120px] opacity-15 dark:opacity-20 animate-glow bg-sky-400"
          style={{ animationDelay: '3s' }}
        />
        <div
          className="absolute top-1/2 left-2/3 w-[250px] h-[250px] rounded-full mix-blend-multiply filter blur-[80px] opacity-10 dark:opacity-15 animate-glow bg-purple-500"
          style={{ animationDelay: '6s' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info Columns (Left - Text, Right - Avatar) */}
          <div className="lg:col-span-7 space-y-6 text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-aws-orange/20 bg-aws-orange/5 text-aws-orange text-xs font-mono font-semibold uppercase tracking-wider"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aws-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-aws-orange"></span>
              </span>
              <span>Available for high-impact roles</span>
            </motion.div>

            <div className="space-y-3">
              <motion.h4
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-sm sm:text-base font-mono font-bold text-sky-400 dark:text-sky-400 uppercase tracking-widest"
              >
                Hi, my name is
              </motion.h4>
              
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className={`text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {personalInfo.name}
              </motion.h1>

              {/* Dynamic Sub-heading Typewriter */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-10 sm:h-12 flex items-center"
              >
                <h3 className="text-xl sm:text-2xl md:text-3xl font-sans font-semibold text-gray-500 dark:text-gray-400">
                  I am a{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9900] to-[#38BDF8] font-extrabold border-r-2 border-[#38BDF8] pr-1.5 animate-pulse">
                    {currentText}
                  </span>
                </h3>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className={`max-w-xl text-sm sm:text-base md:text-lg leading-relaxed ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {personalInfo.bio}
            </motion.p>

            {/* Core Badges / Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${
                darkMode ? 'border-white/5 bg-white/5 text-gray-300' : 'border-black/5 bg-black/5 text-slate-700'
              }`}>
                <Brain size={14} className="text-aws-orange" />
                <span>Generative AI / LLMs</span>
              </div>
              <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${
                darkMode ? 'border-white/5 bg-white/5 text-gray-300' : 'border-black/5 bg-black/5 text-slate-700'
              }`}>
                <Cloud size={14} className="text-sky-400" />
                <span>AWS Cloud Solutions</span>
              </div>
              <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${
                darkMode ? 'border-white/5 bg-white/5 text-gray-300' : 'border-black/5 bg-black/5 text-slate-700'
              }`}>
                <Server size={14} className="text-emerald-400" />
                <span>Full-Stack Systems</span>
              </div>
            </motion.div>

            {/* Buttons Row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap gap-3.5 pt-4"
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="flex items-center space-x-2 px-6 py-3 rounded-lg bg-gradient-to-r from-aws-orange to-amber-500 hover:from-aws-orange hover:to-amber-600 text-white font-semibold text-sm transition-all duration-300 shadow-md shadow-aws-orange/25 hover:shadow-lg hover:shadow-aws-orange/40 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Get In Touch</span>
                <ArrowRight size={16} />
              </button>

              <a
                href={personalInfo.resumeUrl}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300 border hover:-translate-y-0.5 ${
                  darkMode
                    ? 'border-white/10 bg-white/5 text-white hover:bg-white/10'
                    : 'border-black/10 bg-white text-slate-900 hover:bg-black/5 shadow-sm'
                }`}
              >
                <FileText size={16} className="text-aws-orange" />
                <span>Download Resume</span>
              </a>

              {/* Social Icon Row */}
              <div className="flex items-center space-x-2 ml-1 sm:ml-2">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-lg border transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                      : 'border-black/10 bg-white text-slate-600 hover:text-slate-900 hover:bg-black/5 shadow-sm'
                  }`}
                  title="GitHub Profile"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-lg border transition-all duration-300 hover:-translate-y-0.5 ${
                    darkMode
                      ? 'border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                      : 'border-black/10 bg-white text-slate-600 hover:text-blue-600 hover:bg-black/5 shadow-sm'
                  }`}
                  title="LinkedIn Profile"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Profile Picture / Interactive Logo Frame (Right) */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2 z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[350px] md:h-[350px]"
            >
              {/* Outer double layers of decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-aws-orange/30 animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-sky-400/20 animate-[spin_25s_linear_infinite_reverse]" />

              {/* Color blobs for the background shadow */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-aws-orange to-sky-400 filter blur-2xl opacity-20 dark:opacity-30 animate-pulse" />

              {/* Glass Frame */}
              <div className="absolute inset-6 rounded-2xl overflow-hidden border border-white/10 shadow-2xl p-2.5 bg-dark-card/30 backdrop-blur-md">
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-b from-aws-slate to-dark-bg">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  {/* Subtle vector grid lines or overlay in CSS to look techy */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent pointer-events-none" />

                  {/* Corner Accent Decorators to give visual polish */}
                  <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-aws-orange" />
                  <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-aws-orange" />
                  <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-aws-orange" />
                  <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-aws-orange" />

                  {/* Tiny floating info tag */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full bg-aws-slate/95 border border-aws-orange/30 backdrop-blur-md text-white text-[10px] font-mono tracking-widest uppercase text-center whitespace-nowrap">
                    AWS Leader &bull; AI dev
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
