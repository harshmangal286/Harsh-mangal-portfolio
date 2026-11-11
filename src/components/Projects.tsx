/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  ExternalLink,
  Github,
  Layers,
  Cpu,
  AlertCircle,
  Lightbulb,
  CheckCircle2,
  SlidersHorizontal,
  Workflow,
  ArrowUpRight,
  UserCheck,
} from 'lucide-react';
import { projectItems } from '../data';
import { ProjectItem } from '../types';

interface ProjectsProps {
  darkMode: boolean;
}

export default function Projects({ darkMode }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(projectItems[0].id);

  const categories = [
    'all',
    'AI / Document Processing',
    'Computer Vision',
    'AI / Financial Insights',
    'Backend Systems',
    'Real-Time Networking',
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projectItems
      : projectItems.filter((p) => p.category === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className={`py-24 border-t transition-colors duration-300 ${
        darkMode ? 'border-white/10 text-text' : 'border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center space-x-2 text-xs font-mono text-secondary mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="uppercase tracking-widest">Section 04 &bull; Engineering Portfolio</span>
          </div>

          <h2 className="font-display font-medium text-3xl sm:text-5xl tracking-tight text-text mb-3">
            What I&apos;ve Built &bull; Practical Systems
          </h2>

          <p className="text-sm sm:text-base font-sans text-muted leading-relaxed">
            Substantiated technical projects spanning document processing, computer vision experimentation, structured LLM reasoning, backend task pipelines, and real-time networking.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-white/10">
          <span className="text-xs font-mono text-muted mr-2 flex items-center space-x-1">
            <SlidersHorizontal size={12} />
            <span>Filter Domain:</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3 py-1.5 rounded text-xs font-mono transition-colors border cursor-pointer ${
                activeFilter === cat
                  ? darkMode
                    ? 'bg-secondary text-surface border-secondary font-semibold'
                    : 'bg-slate-900 text-white border-slate-900 font-semibold'
                  : darkMode
                  ? 'border-white/10 bg-surface/50 text-muted hover:border-white/20 hover:text-text'
                  : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat === 'all' ? 'All Builds' : cat}
            </button>
          ))}
        </div>

        {/* Projects Cards List */}
        <div className="space-y-6">
          {filteredProjects.map((project) => {
            const isExpanded = expandedProjectId === project.id;

            return (
              <motion.div
                layout
                key={project.id}
                className={`rounded-lg border transition-all duration-200 overflow-hidden ${
                  darkMode
                    ? 'bg-surface/70 border-white/10 hover:border-secondary/30'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                {/* Project Header Summary (Always Visible) */}
                <div
                  onClick={() => toggleExpand(project.id)}
                  className="p-6 cursor-pointer select-none transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-primary/15 text-primary uppercase font-bold tracking-wider">
                        {project.stage}
                      </span>
                      <span className="text-xs font-mono text-muted">
                        &bull; {project.category}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-secondary underline underline-offset-4">
                      {isExpanded ? 'Hide Architecture & Lessons' : 'Inspect Architecture & Lessons'}
                    </div>
                  </div>

                  <h3 className="font-display font-medium text-2xl text-text mb-1">
                    {project.title} &bull;{' '}
                    <span className="text-secondary font-serif italic text-lg sm:text-xl">
                      {project.tagline}
                    </span>
                  </h3>

                  <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed max-w-4xl mb-4">
                    {project.technicalFocus}
                  </p>

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded border ${
                          darkMode
                            ? 'bg-[#120b12] border-white/10 text-muted'
                            : 'bg-slate-100 border-slate-200 text-slate-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expanded Technical Blueprint */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="border-t border-white/10 p-6 bg-[#120b12]/50 space-y-6"
                    >
                      {/* Architecture Description */}
                      <div className="space-y-2">
                        <span className="text-xs font-mono uppercase tracking-wider text-secondary font-semibold flex items-center space-x-1.5">
                          <Layers size={13} />
                          <span>System Architecture &amp; Implementation</span>
                        </span>
                        <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed">
                          {project.architectureDescription}
                        </p>
                      </div>

                      {/* Individual Contribution vs Challenges Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div
                          className={`p-4 rounded border text-xs font-sans leading-relaxed ${
                            darkMode
                              ? 'bg-surface/60 border-white/5 text-muted'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center space-x-1.5 text-secondary font-mono text-xs font-semibold mb-1.5">
                            <UserCheck size={13} />
                            <span>Individual Contribution</span>
                          </div>
                          {project.individualContribution}
                        </div>

                        <div
                          className={`p-4 rounded border text-xs font-sans leading-relaxed ${
                            darkMode
                              ? 'bg-surface/60 border-white/5 text-muted'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center space-x-1.5 text-primary font-mono text-xs font-semibold mb-1.5">
                            <AlertCircle size={13} />
                            <span>Trade-offs &amp; Technical Challenges</span>
                          </div>
                          {project.challengesAndTradeoffs}
                        </div>
                      </div>

                      {/* Lessons Learned */}
                      <div
                        className={`p-4 rounded border text-xs font-sans leading-relaxed ${
                          darkMode ? 'bg-secondary/5 border-secondary/20' : 'bg-amber-50 border-amber-200'
                        }`}
                      >
                        <div className="flex items-center space-x-1.5 text-secondary font-mono text-xs font-semibold mb-1">
                          <Lightbulb size={13} />
                          <span>Key Technical Lesson</span>
                        </div>
                        <p className="text-text/90">{project.lessonsLearned}</p>
                      </div>

                      {/* External Links */}
                      {project.githubUrl && (
                        <div className="pt-1">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-xs font-mono text-secondary hover:underline underline-offset-4"
                          >
                            <Github size={13} />
                            <span>View on GitHub</span>
                            <ArrowUpRight size={12} />
                          </a>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
