/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, MapPin, Award, CheckCircle2, DollarSign, FileCheck, Shield, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { experiences } from '../data';

interface ExperienceProps {
  darkMode: boolean;
}

export default function Experience({ darkMode }: ExperienceProps) {
  return (
    <section
      id="experience"
      className={`py-24 transition-colors duration-300 border-t ${
        darkMode ? 'bg-dark-bg text-white border-white/5' : 'bg-white text-slate-900 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            03 &bull; Professional Timeline
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Work Experience &amp; Leadership
          </h3>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        {/* Vertical Timeline Wrapper */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Central Line Decorator (Hidden on tiny mobile, absolute positioning) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-2 bottom-2 w-0.5 bg-gray-800/10 dark:bg-white/5" />

          {/* Timeline Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-center md:justify-between ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot Node (Hidden on mobile) */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full border-4 border-dark-bg dark:border-dark-bg bg-gradient-to-tr from-aws-orange to-amber-500 items-center justify-center text-white font-mono font-bold text-xs shadow-md shadow-aws-orange/20 z-10">
                    {index + 1}
                  </div>

                  {/* Spacer Column */}
                  <div className="hidden md:block w-5/12" />

                  {/* Card Content Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="w-full md:w-5/12 z-10"
                  >
                    <div
                      className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 hover:shadow-xl ${
                        darkMode
                          ? 'bg-white/[0.03] border-white/10 shadow-2xl'
                          : 'bg-slate-50 border-slate-100 shadow-lg shadow-slate-100/50'
                      }`}
                    >
                      {/* Role metadata header */}
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                        <div className="text-left">
                          <span className="text-[10px] font-mono font-bold tracking-widest text-aws-orange uppercase bg-aws-orange/5 px-2 py-1 rounded-full border border-aws-orange/15">
                            {exp.type}
                          </span>
                          <h4 className="font-display font-extrabold text-lg sm:text-xl tracking-tight mt-2">
                            {exp.role}
                          </h4>
                          <h5 className="font-sans font-bold text-sm text-sky-400">
                            {exp.company}
                          </h5>
                        </div>

                        {/* Logo Text Block */}
                        <div className="w-10 h-10 rounded-lg bg-aws-orange flex items-center justify-center text-white font-display font-black text-xs shadow-md shadow-aws-orange/15">
                          {exp.logoText}
                        </div>
                      </div>

                      {/* Period & Location Metadata */}
                      <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-500 dark:text-gray-400 mb-5">
                        <span className="flex items-center space-x-1">
                          <Calendar size={12} className="text-aws-orange" />
                          <span>{exp.period}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MapPin size={12} />
                          <span>{exp.location}</span>
                        </span>
                      </div>

                      {/* Custom Specific Badges (Stipend / Recommendation) */}
                      {(exp.stipend || exp.recommendationUrl) && (
                        <div className="flex flex-wrap gap-2.5 mb-5">
                          {exp.stipend && (
                            <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <DollarSign size={11} />
                              <span>{exp.stipend} Stipend</span>
                            </div>
                          )}
                          {exp.recommendationUrl && (
                            <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                              <FileCheck size={11} />
                              <span>Recommendation Letter</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Bullet achievements list */}
                      <div className="space-y-2.5 text-left mb-6">
                        {exp.achievements.map((ach, aIdx) => (
                          <div key={aIdx} className="flex items-start space-x-2">
                            <div className="p-0.5 rounded bg-aws-orange/10 text-aws-orange shrink-0 mt-1">
                              <CheckCircle2 size={10} />
                            </div>
                            <p className={`text-xs sm:text-sm leading-relaxed ${
                              darkMode ? 'text-gray-300' : 'text-gray-600'
                            }`}>
                              {ach}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="h-px bg-gray-800/10 dark:bg-white/5 my-4" />

                      {/* Skills Acquired Tags */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 block text-left">
                          Core Competencies
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.skillsGained.map((sk, skIdx) => (
                            <span
                              key={skIdx}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-medium ${
                                darkMode
                                  ? 'bg-white/5 border border-white/5 text-gray-300'
                                  : 'bg-black/5 border border-black/5 text-slate-700'
                              }`}
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
