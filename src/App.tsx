/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Cloud, Sparkles } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import TechStack from './components/TechStack';
import GitHubStats from './components/GitHubStats';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loadPercent, setLoadPercent] = useState(0);

  // Apply dark class to body element for absolute styling syncing
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Simulated professional portfolio loading sequence
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + 5;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  // Tracking cursor coordinates for the premium interactive background glow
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
          /* High-end Technical Landing Loader */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0F19] text-white"
          >
            <div className="space-y-6 text-center max-w-xs px-4">
              {/* Rotating Glowing Icon logo */}
              <div className="relative w-16 h-16 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full border border-dashed border-aws-orange animate-spin" />
                <div className="absolute inset-2 rounded-full border border-sky-400 animate-[spin_10s_linear_infinite_reverse]" />
                <div className="absolute inset-0 flex items-center justify-center text-aws-orange">
                  <Cpu size={24} className="animate-pulse" />
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="font-display font-black text-xl tracking-widest text-white">
                  HARSH MANGAL
                </h2>
                <div className="flex items-center justify-center space-x-1.5 text-[10px] font-mono tracking-widest uppercase text-aws-orange">
                  <Cloud size={10} />
                  <span>Loading telemetry</span>
                </div>
              </div>

              {/* Loader Slider bar */}
              <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-aws-orange transition-all duration-75 ease-out"
                  style={{ width: `${loadPercent}%` }}
                />
              </div>

              <span className="text-[10px] font-mono text-gray-500 font-bold block">
                {loadPercent}% synchronized
              </span>
            </div>
          </motion.div>
        ) : (
          /* Complete Loaded Portfolio website application */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={`min-h-screen font-sans antialiased overflow-x-hidden ${
              darkMode ? 'bg-dark-bg text-white' : 'bg-white text-slate-900'
            }`}
          >
            {/* Interactive Glow Backing overlay track (Hidden on touch devices for performance) */}
            <div
              className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 opacity-30 dark:opacity-45 hidden md:block"
              style={{
                background: `radial-gradient(500px at ${mousePos.x}px ${mousePos.y}px, rgba(255, 153, 0, 0.05), transparent 85%)`,
              }}
            />

            {/* Core Page Sections */}
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

            <main className="relative">
              <Hero darkMode={darkMode} />
              <About darkMode={darkMode} />
              <Skills darkMode={darkMode} />
              <Experience darkMode={darkMode} />
              <Projects darkMode={darkMode} />
              <Certifications darkMode={darkMode} />
              <Achievements darkMode={darkMode} />
              <TechStack darkMode={darkMode} />
              <GitHubStats darkMode={darkMode} />
              <Testimonials darkMode={darkMode} />
              <Contact darkMode={darkMode} />
            </main>

            <Footer darkMode={darkMode} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
