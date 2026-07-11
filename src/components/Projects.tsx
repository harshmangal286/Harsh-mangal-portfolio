/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Github, ExternalLink, Code, Layers, AlertCircle, Sparkles, SlidersHorizontal, Info, Hammer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data';
import { Project } from '../types';

interface ProjectsProps {
  darkMode: boolean;
}

export default function Projects({ darkMode }: ProjectsProps) {
  const [filter, setFilter] = useState<string>('all');
  const [cardTabs, setCardTabs] = useState<{ [projectId: string]: 'overview' | 'challenge' | 'features' }>({});

  const categories = ['all', 'AI/ML', 'Cloud', 'DevTools', 'Full-Stack', 'Enterprise'];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category.toLowerCase() === filter.toLowerCase() || (filter === 'Enterprise' && p.category === 'Enterprise'));

  const getActiveTab = (projectId: string) => cardTabs[projectId] || 'overview';

  const setActiveTab = (projectId: string, tab: 'overview' | 'challenge' | 'features') => {
    setCardTabs(prev => ({ ...prev, [projectId]: tab }));
  };

  return (
    <section
      id="projects"
      className={`py-24 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-dark-bg text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            04 &bull; Technical Catalog
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Featured Projects &amp; Contributions
          </h3>
          <p className={`text-xs sm:text-sm font-mono mt-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Explore the architectural depth, real-world problems, and custom solutions of each build
          </p>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          <span className={`text-xs font-mono font-bold uppercase tracking-wider mr-2 hidden md:inline-flex items-center space-x-1 ${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`}>
            <SlidersHorizontal size={12} />
            <span>Filter:</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all border ${
                filter === cat
                  ? 'bg-aws-orange text-white border-aws-orange shadow-md shadow-aws-orange/20'
                  : darkMode
                  ? 'border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                  : 'border-black/5 bg-white text-slate-600 hover:text-slate-900 hover:bg-black/5'
              }`}
            >
              {cat === 'all' ? 'All Builds' : cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const activeTab = getActiveTab(project.id);
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className={`flex flex-col rounded-3xl overflow-hidden border transition-all duration-300 ${
                    darkMode
                      ? 'bg-white/[0.03] border-white/10 hover:border-aws-orange/25 shadow-2xl shadow-black/10'
                      : 'bg-white border-slate-100 hover:border-aws-orange/20 shadow-xl shadow-slate-100/50'
                  }`}
                >
                  
                  {/* Image Header with Hover Accent overlay */}
                  <div className="relative h-48 sm:h-56 overflow-hidden bg-aws-slate">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-102"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/25 to-transparent pointer-events-none" />
                    
                    {/* Category Overlay Tag */}
                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-aws-slate/90 border border-white/10 text-white backdrop-blur-sm shadow-md">
                      {project.category}
                    </span>

                    {/* Quick Tech Badges over image */}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech, tIdx) => (
                        <span key={tIdx} className="px-2 py-0.5 rounded text-[10px] font-mono bg-aws-orange/85 text-white font-bold uppercase shadow-sm">
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-dark-bg/80 text-gray-300 font-bold uppercase shadow-sm">
                          +{project.techStack.length - 3} More
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Intersecting Content Card Tabs */}
                  <div className="flex border-b border-gray-800/10 dark:border-white/5 bg-gray-50 dark:bg-white/[0.02]">
                    <button
                      onClick={() => setActiveTab(project.id, 'overview')}
                      className={`flex-1 py-3 text-center text-xs font-mono font-semibold uppercase tracking-wider transition-all border-b-2 flex items-center justify-center space-x-1.5 ${
                        activeTab === 'overview'
                          ? 'border-aws-orange text-aws-orange font-bold bg-aws-orange/[0.02]'
                          : 'border-transparent text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      <Info size={11} />
                      <span>Overview</span>
                    </button>
                    <button
                      onClick={() => setActiveTab(project.id, 'challenge')}
                      className={`flex-1 py-3 text-center text-xs font-mono font-semibold uppercase tracking-wider transition-all border-b-2 flex items-center justify-center space-x-1.5 ${
                        activeTab === 'challenge'
                          ? 'border-aws-orange text-aws-orange font-bold bg-aws-orange/[0.02]'
                          : 'border-transparent text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      <Hammer size={11} />
                      <span>Problem &bull; Sol</span>
                    </button>
                    <button
                      onClick={() => setActiveTab(project.id, 'features')}
                      className={`flex-1 py-3 text-center text-xs font-mono font-semibold uppercase tracking-wider transition-all border-b-2 flex items-center justify-center space-x-1.5 ${
                        activeTab === 'features'
                          ? 'border-aws-orange text-aws-orange font-bold bg-aws-orange/[0.02]'
                          : 'border-transparent text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      <Sparkles size={11} />
                      <span>Features</span>
                    </button>
                  </div>

                  {/* Tab Contents Frame */}
                  <div className="flex-1 p-6 text-left flex flex-col justify-between">
                    
                    {/* Tab 1: Overview */}
                    {activeTab === 'overview' && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4 flex-1"
                      >
                        <div className="space-y-1">
                          <h4 className="font-display font-black text-xl tracking-tight text-white dark:text-white">
                            {project.title}
                          </h4>
                        </div>
                        <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          {project.description}
                        </p>

                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold block">
                            Full Stack Layers:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.map((tech, idx) => (
                              <span
                                key={idx}
                                className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                                  darkMode
                                    ? 'bg-white/5 border border-white/5 text-gray-300'
                                    : 'bg-black/5 border border-black/5 text-slate-700'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Tab 2: Challenge / Problem vs Solution */}
                    {activeTab === 'challenge' && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4.5 flex-1"
                      >
                        {/* The Problem */}
                        <div className="p-3.5 rounded-xl border border-red-500/10 bg-red-500/5 space-y-1">
                          <h5 className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-400 flex items-center space-x-1.5">
                            <AlertCircle size={10} />
                            <span>Operational Challenge</span>
                          </h5>
                          <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            {project.problem}
                          </p>
                        </div>

                        {/* The Solution */}
                        <div className="p-3.5 rounded-xl border border-emerald-500/10 bg-emerald-500/5 space-y-1">
                          <h5 className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 flex items-center space-x-1.5">
                            <Code size={10} />
                            <span>Technical Realization</span>
                          </h5>
                          <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            {project.solution}
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* Tab 3: Key Features */}
                    {activeTab === 'features' && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4 flex-1"
                      >
                        <h5 className="text-[10px] font-mono font-bold uppercase tracking-widest text-aws-orange block">
                          Capabilities &amp; Features
                        </h5>
                        <ul className="space-y-2.5">
                          {project.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start space-x-2">
                              <div className="p-0.5 rounded bg-sky-400/10 text-sky-400 shrink-0 mt-0.5">
                                <Layers size={10} />
                              </div>
                              <span className={`text-xs leading-relaxed ${
                                darkMode ? 'text-gray-300' : 'text-gray-600'
                              }`}>
                                {feat}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}

                    {/* Footer Row (Links) */}
                    <div className="flex items-center space-x-3 pt-6 border-t border-gray-800/10 dark:border-white/5 mt-6">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold font-mono transition-all duration-300 border ${
                            darkMode
                              ? 'border-white/10 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10'
                              : 'border-black/10 bg-white text-slate-700 hover:text-slate-900 hover:bg-black/5'
                          }`}
                        >
                          <Github size={12} />
                          <span>Repository</span>
                        </a>
                      )}
                      
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold font-mono transition-all duration-300 bg-aws-orange/15 hover:bg-aws-orange/25 text-aws-orange border border-aws-orange/20"
                        >
                          <ExternalLink size={12} />
                          <span>Live Showcase</span>
                        </a>
                      )}
                    </div>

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
