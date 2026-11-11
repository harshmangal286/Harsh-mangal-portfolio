/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ChevronDown, ChevronUp, Compass, Sparkles, HelpCircle } from 'lucide-react';
import { timelineEntries, operatingPrinciples } from '../data';

interface JourneyProps {
  darkMode: boolean;
}

export default function Journey({ darkMode }: JourneyProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showPrinciples, setShowPrinciples] = useState<boolean>(true);

  const categories = ['all', 'Academics', 'Leadership', 'Internship', 'Engineering'];

  const filteredEntries =
    activeCategory === 'all'
      ? timelineEntries
      : timelineEntries.filter((item) => item.category === activeCategory);

  return (
    <section
      id="journey"
      className={`py-24 border-t transition-colors duration-300 ${
        darkMode ? 'border-white/10 text-text' : 'border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center space-x-2 text-xs font-mono text-secondary mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="uppercase tracking-widest">Section 02 &bull; Professional Evolution</span>
          </div>

          <h2 className="font-display font-medium text-3xl sm:text-5xl tracking-tight text-text mb-3">
            My Journey &bull; Timeline &amp; Working Principles
          </h2>

          <p className="text-sm sm:text-base font-sans text-muted leading-relaxed">
            A chronological timeline of verified academic milestones, engineering exploration, institutional leadership, and applied internship experience.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-white/10">
          <span className="text-xs font-mono text-muted mr-2">Filter Timeline:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs font-mono transition-colors border cursor-pointer ${
                activeCategory === cat
                  ? darkMode
                    ? 'bg-secondary text-surface border-secondary font-semibold'
                    : 'bg-slate-900 text-white border-slate-900 font-semibold'
                  : darkMode
                  ? 'border-white/10 bg-surface/50 text-muted hover:border-white/25 hover:text-text'
                  : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat === 'all' ? 'All Milestones' : cat}
            </button>
          ))}
        </div>

        {/* Vertical Timeline Stream */}
        <div className="relative border-l border-white/15 dark:border-white/15 ml-3 sm:ml-6 pl-5 sm:pl-8 space-y-10 mb-16">
          {filteredEntries.map((milestone, idx) => (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="relative group"
            >
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[27px] sm:-left-[39px] top-1 w-3.5 h-3.5 rounded-full border-2 border-secondary bg-[#120b12] group-hover:bg-secondary transition-colors" />

              <div
                className={`p-5 sm:p-6 rounded-lg border transition-all ${
                  darkMode
                    ? 'bg-surface/60 border-white/10 hover:border-secondary/30'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center space-x-2 text-xs font-mono">
                    <span className="px-2 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20 font-semibold">
                      {milestone.period}
                    </span>
                    <span className="text-muted">&bull; {milestone.designationOrType}</span>
                  </div>

                  <span className="text-[10px] font-mono text-muted uppercase tracking-wider">
                    {milestone.category}
                  </span>
                </div>

                <h3 className="font-display font-medium text-lg sm:text-xl text-text mb-0.5">
                  {milestone.title}
                </h3>

                <div className="text-xs font-mono text-muted mb-3">
                  {milestone.organization}
                </div>

                <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integrated Operating Philosophy (5 Principles) */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-medium text-2xl text-text">
                Working Principles in Practice
              </h3>
              <p className="text-xs font-mono text-muted">
                Five grounded operating principles developed through engineering exploration and institutional responsibilities.
              </p>
            </div>

            <button
              onClick={() => setShowPrinciples(!showPrinciples)}
              className="px-3 py-1.5 rounded border text-xs font-mono flex items-center space-x-1.5 transition-colors border-white/10 hover:border-secondary/30 text-secondary cursor-pointer"
            >
              <span>{showPrinciples ? 'Hide Principles' : 'View Principles'}</span>
              {showPrinciples ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          </div>

          <AnimatePresence>
            {showPrinciples && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {operatingPrinciples.map((pillar) => (
                  <div
                    key={pillar.id}
                    className={`p-5 rounded-lg border flex flex-col justify-between ${
                      darkMode
                        ? 'bg-surface/50 border-white/10'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/15 text-primary uppercase font-bold">
                          Principle {pillar.number}
                        </span>
                      </div>

                      <h4 className="font-display font-semibold text-lg text-text mb-2">
                        {pillar.title}
                      </h4>

                      <p className="text-xs font-sans text-muted leading-relaxed mb-4">
                        {pillar.summary}
                      </p>
                    </div>

                    <div
                      className={`p-3 rounded border text-[11px] font-mono leading-relaxed ${
                        darkMode
                          ? 'bg-[#120b12]/60 border-white/5 text-muted'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className="text-secondary font-medium">In Practice: </span>
                      {pillar.inPractice}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
