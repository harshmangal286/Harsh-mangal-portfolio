/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Trophy, Compass, Star, Code, ArrowUpRight, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { achievements } from '../data';

interface AchievementsProps {
  darkMode: boolean;
}

export default function Achievements({ darkMode }: AchievementsProps) {
  const getIcon = (category: string) => {
    switch (category) {
      case 'Hackathon':
        return Trophy;
      case 'Competition':
        return Star;
      case 'Leadership':
        return Compass;
      default:
        return Code;
    }
  };

  return (
    <section
      id="achievements"
      className={`py-24 transition-colors duration-300 ${
        darkMode ? 'bg-dark-bg text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            06 &bull; Leadership &amp; Impact
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Key Achievements &amp; Wins
          </h3>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((ach, index) => {
            const IconComponent = getIcon(ach.category);

            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={ach.id}
                className={`p-6 sm:p-7 rounded-3xl border flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] ${
                  darkMode
                    ? 'bg-white/[0.03] border-white/10 shadow-2xl'
                    : 'bg-white border-slate-100 shadow-xl shadow-slate-100/50'
                }`}
              >
                <div className="text-left space-y-4">
                  {/* Category Header Row */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-extrabold tracking-widest uppercase text-sky-400 bg-sky-400/5 border border-sky-400/10 px-2.5 py-1 rounded-full">
                      {ach.category}
                    </span>
                    <span className="text-xs font-mono text-gray-500 font-medium">
                      {ach.date}
                    </span>
                  </div>

                  {/* Title & Organization */}
                  <div className="space-y-1">
                    <h4 className="font-display font-black text-lg sm:text-xl leading-snug text-white dark:text-white">
                      {ach.title}
                    </h4>
                    <p className="text-xs font-semibold text-aws-orange font-mono">
                      Issued by: {ach.organization}
                    </p>
                  </div>

                  {/* Detailed Description */}
                  <p className={`text-xs sm:text-sm leading-relaxed ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {ach.description}
                  </p>
                </div>

                {/* Bottom Highlight Row */}
                {ach.highlightText && (
                  <div className="mt-6 pt-4 border-t border-gray-800/10 dark:border-white/5 flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 font-bold bg-emerald-500/5 border border-emerald-500/10 px-2.5 py-1 rounded-lg">
                      <IconComponent size={12} />
                      <span>{ach.highlightText}</span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-aws-orange/10 flex items-center justify-center text-aws-orange">
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                )}

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
