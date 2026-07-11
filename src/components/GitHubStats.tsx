/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Github, Star, GitPullRequest, Milestone, Sparkles, Terminal, Flame, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { githubStats } from '../data';

interface GitHubStatsProps {
  darkMode: boolean;
}

export default function GitHubStats({ darkMode }: GitHubStatsProps) {
  // Generate mock contribution grid data (7 rows of days, 24 columns for responsive display)
  const rows = 7;
  const cols = 26;
  const activityLevels = [0, 1, 2, 3, 4, 1, 2, 3, 0, 1, 2, 4, 3, 2, 1, 0, 1, 2, 3, 2, 1, 4, 3, 2, 1, 0];

  const getColorClass = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-amber-600/20 border-amber-600/30';
      case 2:
        return 'bg-amber-500/40 border-amber-500/50';
      case 3:
        return 'bg-aws-orange/70 border-aws-orange/80';
      case 4:
        return 'bg-aws-orange border-amber-400';
      default:
        return darkMode ? 'bg-white/[0.02] border-white/5' : 'bg-slate-100 border-slate-200';
    }
  };

  return (
    <section
      id="github"
      className={`py-24 transition-colors duration-300 relative ${
        darkMode ? 'bg-dark-bg text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            08 &bull; Engine Telemetry
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Open-Source contribution Analytics
          </h3>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Main GitHub Contribution Heatmap Card (Left, Col-8) */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div
              className={`p-6 rounded-3xl border flex flex-col justify-between h-full ${
                darkMode
                  ? 'bg-white/[0.03] border-white/10 shadow-2xl'
                  : 'bg-white border-slate-100 shadow-xl'
              }`}
            >
              <div className="text-left space-y-2 mb-6">
                <div className="flex justify-between items-center">
                  <h4 className="font-display font-extrabold text-lg flex items-center space-x-2.5">
                    <Github size={18} className="text-aws-orange" />
                    <span>@harshmangal286 GitHub Heatmap</span>
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-gray-500 bg-gray-500/5 px-2 py-0.5 rounded border border-gray-500/10">
                    Telemetry: Verified
                  </span>
                </div>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Dynamic mock visualizing real-time system commits and deployment trigger cycles.
                </p>
              </div>

              {/* Grid Box */}
              <div className="overflow-x-auto pb-4">
                <div className="min-w-[480px] space-y-1.5">
                  {Array.from({ length: rows }).map((_, rIdx) => (
                    <div key={rIdx} className="flex space-x-1.5 items-center justify-between">
                      {/* Day Name Indicator */}
                      <span className="text-[8px] font-mono text-gray-500 w-4 block text-left">
                        {rIdx === 1 ? 'Mon' : rIdx === 3 ? 'Wed' : rIdx === 5 ? 'Fri' : ''}
                      </span>
                      
                      {/* Contributions Row Cells */}
                      <div className="flex-1 flex gap-1">
                        {Array.from({ length: cols }).map((_, cIdx) => {
                          const levelIdx = (rIdx + cIdx) % activityLevels.length;
                          const level = activityLevels[levelIdx];
                          const colorClass = getColorClass(level);
                          
                          return (
                            <div
                              key={cIdx}
                              className={`flex-1 aspect-square rounded-sm border ${colorClass} transition-colors hover:scale-115 cursor-pointer`}
                              title={`Commits: ${level === 0 ? 'No' : level * 2 + 1} activity`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grid Legend Row */}
              <div className="flex justify-between items-center mt-4 text-[10px] font-mono text-gray-500">
                <span>Less</span>
                <div className="flex space-x-1.5 items-center">
                  <div className={`w-2.5 h-2.5 rounded-sm border ${getColorClass(0)}`} />
                  <div className={`w-2.5 h-2.5 rounded-sm border ${getColorClass(1)}`} />
                  <div className={`w-2.5 h-2.5 rounded-sm border ${getColorClass(2)}`} />
                  <div className={`w-2.5 h-2.5 rounded-sm border ${getColorClass(3)}`} />
                  <div className={`w-2.5 h-2.5 rounded-sm border ${getColorClass(4)}`} />
                </div>
                <span>More</span>
              </div>
            </div>
          </div>

          {/* Quick Metrics Cards Column (Right, Col-4) */}
          <div className="lg:col-span-4 grid grid-cols-1 gap-4">
            
            {/* Streak Counter Card */}
            <div
              className={`p-5 rounded-3xl border flex items-center justify-between transition-all hover:scale-[1.02] ${
                darkMode
                  ? 'bg-white/[0.03] border-white/10'
                  : 'bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-200'
              }`}
            >
              <div className="text-left space-y-1">
                <span className={`text-[9px] font-mono font-bold uppercase tracking-widest ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Max Code Streak
                </span>
                <h5 className="text-3xl font-display font-extrabold tracking-tight text-aws-orange">
                  {githubStats.streakDays} Days
                </h5>
                <p className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Unbroken daily server commits.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-aws-orange/10 text-aws-orange animate-pulse">
                <Flame size={20} />
              </div>
            </div>

            {/* Total Commits */}
            <div
              className={`p-5 rounded-3xl border flex items-center justify-between transition-all hover:scale-[1.02] ${
                darkMode ? 'bg-white/[0.03] border-white/10' : 'bg-white border-slate-100 shadow-md'
              }`}
            >
              <div className="text-left space-y-1">
                <span className={`text-[9px] font-mono font-bold uppercase tracking-widest ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Yearly Contributions
                </span>
                <h5 className={`text-3xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {githubStats.contributionsCount}+
                </h5>
                <p className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Structured updates &amp; PR builds.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-sky-400/10 text-sky-400">
                <Zap size={20} />
              </div>
            </div>

            {/* Pull Requests & Issues */}
            <div
              className={`p-5 rounded-3xl border flex items-center justify-between transition-all hover:scale-[1.02] ${
                darkMode ? 'bg-white/[0.03] border-white/10' : 'bg-white border-slate-100 shadow-md'
              }`}
            >
              <div className="text-left space-y-1">
                <span className={`text-[9px] font-mono font-bold uppercase tracking-widest ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Pull Requests Merged
                </span>
                <h5 className={`text-2xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {githubStats.pullRequestsCount} Merged
                </h5>
                <p className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Open-source contributions.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-purple-500/10 text-purple-400">
                <GitPullRequest size={20} />
              </div>
            </div>

          </div>

        </div>

        {/* Language Breakdown bar bottom */}
        <div className="max-w-5xl mx-auto mt-6">
          <div
            className={`p-5 sm:p-6 rounded-3xl border text-left ${
              darkMode ? 'bg-white/[0.03] border-white/10' : 'bg-white border-slate-100 shadow-md'
            }`}
          >
            <h5 className="font-display font-extrabold text-sm mb-4.5 flex items-center space-x-2">
              <Terminal size={14} className="text-aws-orange" />
              <span>Language Distribution</span>
            </h5>

            {/* Combined Segment Bar */}
            <div className="h-3 rounded-full overflow-hidden flex mb-4 bg-gray-800">
              {githubStats.topLanguages.map((lang, idx) => (
                <div
                  key={idx}
                  style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                  className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-500 hover:opacity-85"
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>

            {/* Legend Labels */}
            <div className="flex flex-wrap gap-4.5">
              {githubStats.topLanguages.map((lang, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                  <span className={`text-xs font-semibold ${darkMode ? 'text-gray-300' : 'text-slate-700'}`}>
                    {lang.name}
                  </span>
                  <span className="text-[10px] font-mono text-gray-400">
                    {lang.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
