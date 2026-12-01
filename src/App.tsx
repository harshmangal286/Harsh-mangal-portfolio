/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Experiences from './components/Experiences';
import Projects from './components/Projects';
import ClarifuseCaseStudy from './components/ClarifuseCaseStudy';
import NowContact from './components/NowContact';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loadPercent, setLoadPercent] = useState(0);

  // Synchronize dark theme class on document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Restrained fast loader
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 150);
          return 100;
        }
        return prev + 15;
      });
    }, 35);

    return () => clearInterval(interval);
  }, []);

  // Ambient mouse coordinate tracker for soft background illumination
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#120b12] text-text"
          >
            <div className="space-y-4 text-center max-w-xs px-4">
              <div className="w-10 h-10 mx-auto rounded border border-secondary/30 bg-surface flex items-center justify-center text-secondary font-display font-bold text-lg">
                HM
              </div>

              <div className="space-y-1">
                <h2 className="font-display font-medium text-xl tracking-tight text-text">
                  Harsh Mangal
                </h2>
                <div className="text-[10px] font-mono text-muted tracking-widest uppercase">
                  AI Engineer in Progress &bull; Product Thinker
                </div>
              </div>

              <div className="h-0.5 w-full bg-white/10 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-75 ease-out"
                  style={{ width: `${loadPercent}%` }}
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className={`min-h-screen font-sans antialiased overflow-x-hidden ${
              'bg-background text-text'
            }`}
          >
            <div className="editorial-grain" />

            {/* Ambient Background Gradient (Hidden on mobile) */}
            <div
              className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 opacity-50 hidden md:block"
              style={{
                background: darkMode
                  ? `radial-gradient(540px at ${mousePos.x}px ${mousePos.y}px, rgba(194, 65, 74, 0.04), transparent 80%), radial-gradient(circle at 75% 20%, rgba(244, 223, 173, 0.025), transparent 50%)`
                  : `radial-gradient(540px at ${mousePos.x}px ${mousePos.y}px, rgba(167, 40, 50, 0.035), transparent 80%), radial-gradient(circle at 75% 20%, rgba(140, 99, 30, 0.03), transparent 50%)`,
              }}
            />

            {/* Navigation Bar */}
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

            {/* 6 Reorganized Core Sections */}
            <main className="relative z-10">
              {/* Section 1: Introduction */}
              <Hero darkMode={darkMode} />

              {/* Section 2: My Journey */}
              <Journey darkMode={darkMode} />

              {/* Section 3: Experience & Leadership */}
              <Experiences darkMode={darkMode} />

              {/* Section 4: What I've Built */}
              <Projects darkMode={darkMode} />

              {/* Section 5: Product Thinking — Clarifuse */}
              <ClarifuseCaseStudy darkMode={darkMode} />

              {/* Section 6: Now & Contact */}
              <NowContact darkMode={darkMode} />
            </main>

            {/* Footer */}
            <Footer darkMode={darkMode} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
