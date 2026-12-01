/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, ArrowUpRight, Cpu, Compass, Users, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { personalInfo, coreDimensions } from '../data';

interface HeroProps {
  darkMode: boolean;
}

export default function Hero({ darkMode }: HeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 72;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const dimensionIcons: Record<string, any> = {
    'ai-engineering': Cpu,
    'product-thinking': Compass,
    'leadership-execution': Users,
  };

  return (
    <section
      id="intro"
      className="relative pt-32 pb-20 transition-colors duration-300 text-text"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Academic Status Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-stone-200/80 dark:border-white/10"
        >
          <div className="flex items-center space-x-2 text-xs font-mono text-muted">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="uppercase tracking-wider">
              {personalInfo.university} &bull; {personalInfo.degree}
            </span>
          </div>

          <div className="text-xs font-mono text-muted flex items-center space-x-3">
            <span>{personalInfo.academicDuration} ({personalInfo.currentSemester})</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="hidden sm:inline">{personalInfo.currentLeadership}</span>
          </div>
        </motion.div>

        {/* Central Identity & Intro Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          <div className="lg:col-span-8 space-y-6">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="font-display font-medium text-4xl sm:text-6xl text-text tracking-tight mb-2"
              >
                {personalInfo.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-base sm:text-xl font-mono text-secondary tracking-tight font-medium"
              >
                {personalInfo.tagline}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base sm:text-lg font-sans leading-relaxed max-w-3xl text-text/85"
            >
              {personalInfo.introSummary}
            </motion.p>

            {/* Quick Action Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pt-2 flex flex-wrap gap-2.5 text-xs font-mono"
            >
              <button
                onClick={() => scrollTo('journey')}
                className="px-4 py-2.5 rounded bg-secondary text-surface font-semibold hover:opacity-90 transition-opacity flex items-center space-x-2 cursor-pointer shadow-sm"
              >
                <span>View Journey &amp; Principles</span>
                <ArrowRight size={13} />
              </button>

              <button
                onClick={() => scrollTo('clarifuse')}
                className={`px-4 py-2.5 rounded border transition-colors flex items-center space-x-2 cursor-pointer ${
                  darkMode
                    ? 'border-white/15 bg-surface/70 text-text hover:border-secondary/40'
                    : 'border-stone-300 bg-white text-stone-900 hover:border-stone-400 shadow-sm'
                }`}
              >
                <span>Clarifuse Case Study</span>
              </button>

              <button
                onClick={() => scrollTo('projects')}
                className={`px-4 py-2.5 rounded border transition-colors flex items-center space-x-2 cursor-pointer ${
                  darkMode
                    ? 'border-white/10 text-muted hover:text-text hover:border-white/25'
                    : 'border-stone-200 bg-white text-stone-700 hover:text-stone-950 shadow-sm'
                }`}
              >
                <span>What I&apos;ve Built</span>
              </button>

              {/* Direct Email Redirection Button */}
              <a
                href={`mailto:${personalInfo.email}?subject=Hello%20Harsh%20-%20Inquiry%20from%20Portfolio`}
                className={`px-3.5 py-2.5 rounded border transition-colors flex items-center space-x-1.5 ${
                  darkMode
                    ? 'border-secondary/30 bg-secondary/10 text-secondary hover:bg-secondary/20'
                    : 'border-secondary/40 bg-secondary/10 text-secondary font-medium hover:bg-secondary/20 shadow-sm'
                }`}
                title="Send direct email"
              >
                <Mail size={13} />
                <span>Email Me</span>
                <ArrowUpRight size={12} />
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3.5 py-2.5 rounded border transition-colors flex items-center space-x-1 ${
                  darkMode
                    ? 'border-white/10 text-muted hover:text-text'
                    : 'border-stone-200 bg-white text-stone-700 hover:text-stone-950 shadow-sm'
                }`}
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={12} />
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3.5 py-2.5 rounded border transition-colors flex items-center space-x-1 ${
                  darkMode
                    ? 'border-white/10 text-muted hover:text-text'
                    : 'border-stone-200 bg-white text-stone-700 hover:text-stone-950 shadow-sm'
                }`}
              >
                <span>GitHub</span>
                <ArrowUpRight size={12} />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Verified Snapshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className={`lg:col-span-4 p-6 rounded-lg border ${
              darkMode
                ? 'bg-surface/70 border-white/10 shadow-lg'
                : 'bg-white border-stone-200 shadow-sm'
            }`}
          >
            <div className="space-y-3.5 text-xs font-mono">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200/80 dark:border-white/10">
                <span className="uppercase tracking-wider text-muted font-semibold">
                  Verified Snapshot
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-secondary/10 text-secondary font-medium">
                  {personalInfo.currentSemester}
                </span>
              </div>

              <div>
                <span className="text-muted block text-[11px] uppercase">Academic Focus</span>
                <span className="text-text font-medium">{personalInfo.degree}</span>
              </div>

              <div>
                <span className="text-muted block text-[11px] uppercase">Institution</span>
                <span className="text-text font-medium">{personalInfo.university}</span>
              </div>

              <div>
                <span className="text-muted block text-[11px] uppercase">Applied Internship</span>
                <span className="text-text font-medium">{personalInfo.internship}</span>
                <span className="text-muted block text-[11px]">({personalInfo.internshipDuration})</span>
              </div>

              <div>
                <span className="text-muted block text-[11px] uppercase">Current Leadership</span>
                <span className="text-text font-medium">{personalInfo.currentLeadership}</span>
              </div>

              <div>
                <span className="text-muted block text-[11px] uppercase">AWS Recognition</span>
                <span className="text-text font-medium">{personalInfo.awsRecognition}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Section: Three Core Dimensions */}
        <div className="pt-8 border-t border-stone-200/80 dark:border-white/10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-muted font-semibold">
              Three Dimensions of My Journey
            </h2>
            <span className="text-xs font-mono text-secondary font-medium">
              AI Engineering &bull; Product Thinking &bull; Leadership &amp; Execution
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreDimensions.map((dim) => {
              const Icon = dimensionIcons[dim.id] || Cpu;
              return (
                <div
                  key={dim.id}
                  className={`p-6 rounded-lg border flex flex-col justify-between transition-colors ${
                    darkMode
                      ? 'bg-surface/50 border-white/10 hover:border-secondary/30'
                      : 'bg-white border-stone-200 hover:border-stone-400 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-display font-semibold text-xl text-text">
                        {dim.title}
                      </h3>
                      <div className="p-2 rounded bg-secondary/10 text-secondary">
                        <Icon size={16} />
                      </div>
                    </div>

                    <p className="text-xs font-sans text-muted leading-relaxed mb-4">
                      {dim.summary}
                    </p>
                  </div>

                  {/* Bullet Focus Areas */}
                  <div className="pt-3 border-t border-stone-200/80 dark:border-white/10 space-y-1.5">
                    {dim.focusAreas.map((area, idx) => (
                      <div key={idx} className="text-[11px] font-mono text-muted flex items-start space-x-1.5">
                        <span className="text-secondary">&bull;</span>
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
