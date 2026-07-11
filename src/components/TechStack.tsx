/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Terminal, FileCode, LayoutGrid, Globe, Zap, Server, CloudLightning, Database, Layers, FileSpreadsheet, Flame, Github, Palette, Sparkles, Cpu, Sliders } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { techLogos } from '../data';

interface TechStackProps {
  darkMode: boolean;
}

export default function TechStack({ darkMode }: TechStackProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const getIcon = (name: string) => {
    switch (name) {
      case 'Terminal':
        return Terminal;
      case 'FileCode':
        return FileCode;
      case 'LayoutGrid':
        return LayoutGrid;
      case 'Globe':
        return Globe;
      case 'Zap':
        return Zap;
      case 'Server':
        return Server;
      case 'CloudLightning':
        return CloudLightning;
      case 'Database':
        return Database;
      case 'Layers':
        return Layers;
      case 'FileSpreadsheet':
        return FileSpreadsheet;
      case 'Flame':
        return Flame;
      case 'Github':
        return Github;
      case 'Palette':
        return Palette;
      case 'Sparkles':
        return Sparkles;
      default:
        return Cpu;
    }
  };

  const categories = [
    { id: 'all', label: 'All Tech' },
    { id: 'language', label: 'Languages' },
    { id: 'frontend', label: 'Frontends' },
    { id: 'backend', label: 'Backends' },
    { id: 'cloud', label: 'Cloud Systems' },
    { id: 'ai', label: 'AI Core' },
  ];

  const filteredLogos = activeCategory === 'all'
    ? techLogos
    : techLogos.filter(item => item.category === activeCategory);

  const getBrandColors = (name: string) => {
    switch (name.toLowerCase()) {
      case 'python':
        return 'hover:border-blue-500/30 hover:text-blue-400 dark:hover:bg-blue-500/5';
      case 'typescript':
        return 'hover:border-blue-600/30 hover:text-blue-500 dark:hover:bg-blue-600/5';
      case 'react':
        return 'hover:border-cyan-400/30 hover:text-cyan-400 dark:hover:bg-cyan-400/5';
      case 'next.js':
        return 'hover:border-white/30 hover:text-white dark:hover:bg-white/5';
      case 'fastapi':
        return 'hover:border-teal-400/30 hover:text-teal-400 dark:hover:bg-teal-400/5';
      case 'node.js':
        return 'hover:border-green-500/30 hover:text-green-400 dark:hover:bg-green-500/5';
      case 'aws':
        return 'hover:border-orange-500/40 hover:text-aws-orange dark:hover:bg-orange-500/5';
      case 'postgresql':
        return 'hover:border-blue-400/30 hover:text-blue-400 dark:hover:bg-blue-400/5';
      case 'docker':
        return 'hover:border-sky-500/30 hover:text-sky-400 dark:hover:bg-sky-500/5';
      case 'firebase':
        return 'hover:border-yellow-500/30 hover:text-yellow-500 dark:hover:bg-yellow-500/5';
      case 'redis':
        return 'hover:border-red-500/30 hover:text-red-500 dark:hover:bg-red-500/5';
      case 'tailwind':
        return 'hover:border-teal-300/30 hover:text-teal-300 dark:hover:bg-teal-300/5';
      case 'openai':
        return 'hover:border-emerald-500/30 hover:text-emerald-400 dark:hover:bg-emerald-500/5';
      case 'gemini':
        return 'hover:border-violet-400/30 hover:text-violet-400 dark:hover:bg-violet-400/5';
      default:
        return 'hover:border-aws-orange/30 hover:text-aws-orange dark:hover:bg-aws-orange/5';
    }
  };

  return (
    <section
      id="tech-stack"
      className={`py-24 transition-colors duration-300 border-t ${
        darkMode ? 'bg-dark-bg text-white border-white/5' : 'bg-white text-slate-900 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            07 &bull; Integrated Systems
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Interactive Tech Stack
          </h3>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          <span className={`text-xs font-mono font-bold uppercase tracking-wider mr-2 hidden sm:inline-flex items-center space-x-1 ${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`}>
            <Sliders size={12} />
            <span>Category:</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all border ${
                activeCategory === cat.id
                  ? 'bg-aws-orange text-white border-aws-orange shadow-md shadow-aws-orange/20'
                  : darkMode
                  ? 'border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                  : 'border-black/5 bg-white text-slate-600 hover:text-slate-900 hover:bg-black/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredLogos.map((tech) => {
              const Icon = getIcon(tech.iconName);
              const hoverStyle = getBrandColors(tech.name);

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={tech.name}
                  className={`group relative p-5 rounded-2xl border transition-all duration-300 flex items-center justify-start space-x-4 cursor-pointer select-none ${
                    darkMode
                      ? 'bg-white/[0.03] border-white/10 text-gray-300'
                      : 'bg-slate-50 border-slate-100 text-slate-700'
                  } ${hoverStyle}`}
                >
                  {/* Brand Spot Highlight backing */}
                  <div className="absolute top-1/2 left-4 -translate-y-1/2 w-8 h-8 rounded-full filter blur-md opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none bg-current" />

                  <div className="relative z-10 p-2.5 rounded-xl bg-gray-500/5 group-hover:bg-current/[0.04] transition-all group-hover:scale-105">
                    <Icon size={20} className="transition-transform group-hover:rotate-3" />
                  </div>

                  <div className="text-left relative z-10">
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-current transition-colors">
                      {tech.name}
                    </h4>
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase font-semibold">
                      {tech.category}
                    </span>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
