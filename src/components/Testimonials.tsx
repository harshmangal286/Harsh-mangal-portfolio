/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Quote, MessageSquare, Star, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { testimonials } from '../data';

interface TestimonialsProps {
  darkMode: boolean;
}

export default function Testimonials({ darkMode }: TestimonialsProps) {
  return (
    <section
      id="testimonials"
      className={`py-24 transition-colors duration-300 border-t ${
        darkMode ? 'bg-dark-bg text-white border-white/5' : 'bg-white text-slate-900 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            09 &bull; Endorsements
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Recommendations &amp; Feedback
          </h3>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={test.id}
              className={`p-6 sm:p-7 rounded-3xl border flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-1 ${
                darkMode
                  ? 'bg-white/[0.03] border-white/10 shadow-2xl'
                  : 'bg-slate-50 border-slate-100 shadow-lg shadow-slate-100/50'
              }`}
            >
              {/* Giant Background Quote Mark */}
              <div className="absolute top-4 right-4 text-gray-500/10 pointer-events-none select-none">
                <Quote size={56} className="transform rotate-180" />
              </div>

              {/* Top Row: Feedback Rating Indicators */}
              <div className="flex items-center space-x-1 mb-5 z-10 text-aws-orange">
                {Array.from({ length: 5 }).map((_, rIdx) => (
                  <Star key={rIdx} size={12} fill="currentColor" />
                ))}
                <span className="text-[10px] font-mono font-bold text-gray-400 pl-1.5">
                  5.0
                </span>
              </div>

              {/* Feedback Content Text */}
              <div className="flex-1 text-left relative z-10 mb-6">
                <p className={`text-xs sm:text-sm leading-relaxed italic ${
                  darkMode ? 'text-gray-300' : 'text-slate-600'
                }`}>
                  &ldquo;{test.feedback}&rdquo;
                </p>
              </div>

              {/* Author Row Header */}
              <div className="flex items-center space-x-3.5 border-t border-gray-800/10 dark:border-white/5 pt-5 text-left relative z-10">
                <div className="relative">
                  <img
                    src={test.avatarUrl}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border border-aws-orange/20 shadow-sm"
                  />
                  {/* Small check bubble */}
                  <div className="absolute -bottom-1 -right-1 w-4.5 h-4.5 rounded-full bg-aws-orange flex items-center justify-center text-white scale-90 border border-dark-bg">
                    <Sparkles size={8} />
                  </div>
                </div>

                <div className="space-y-0.5">
                  <h5 className="font-display font-extrabold text-sm text-white dark:text-white">
                    {test.name}
                  </h5>
                  <p className="text-[10px] font-sans font-medium text-gray-400 leading-tight">
                    {test.role} at <span className="text-aws-orange">{test.company}</span>
                  </p>
                  <span className="inline-block text-[8px] font-mono font-bold tracking-widest uppercase text-sky-400 mt-1">
                    Relation: {test.relation}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
