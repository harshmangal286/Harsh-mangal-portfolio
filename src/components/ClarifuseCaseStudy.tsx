/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import {
  Compass,
  Lightbulb,
  Users,
  Target,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { clarifuseCaseStudy } from '../data';

interface ClarifuseCaseStudyProps {
  darkMode: boolean;
}

export default function ClarifuseCaseStudy({ darkMode }: ClarifuseCaseStudyProps) {
  return (
    <section
      id="clarifuse"
      className={`py-24 border-t transition-colors duration-300 ${
        darkMode ? 'border-white/10 text-text' : 'border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center space-x-2 text-xs font-mono text-secondary mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="uppercase tracking-widest">Section 05 &bull; Product Thinking Case Study</span>
          </div>

          <h2 className="font-display font-medium text-3xl sm:text-5xl tracking-tight text-text mb-3">
            {clarifuseCaseStudy.title}
          </h2>

          <p className="text-sm sm:text-base font-sans text-secondary font-mono leading-relaxed">
            {clarifuseCaseStudy.tagline}
          </p>
        </div>

        {/* Core Exploration Deep Dive Card */}
        <div
          className={`p-6 sm:p-10 rounded-xl border transition-all ${
            darkMode
              ? 'bg-surface/80 border-white/10 shadow-xl'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          {/* Metadata Banner */}
          <div className="pb-6 mb-8 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono px-3 py-1 rounded bg-secondary/10 border border-secondary/20 text-secondary font-medium">
              {clarifuseCaseStudy.category}
            </span>

            <span className="text-xs font-mono text-muted">
              Initiative Lead &bull; 6–8 Classmate Collaboration Group
            </span>
          </div>

          {/* Narrative Grid: Origin & Problem Context */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-secondary font-semibold flex items-center space-x-1.5">
                <Compass size={14} />
                <span>The Originating Observation</span>
              </span>
              <p className="text-sm font-sans text-muted leading-relaxed">
                {clarifuseCaseStudy.originContext}
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-secondary font-semibold flex items-center space-x-1.5">
                <HelpCircle size={14} />
                <span>The Core Problem</span>
              </span>
              <p className="text-sm font-sans text-muted leading-relaxed">
                {clarifuseCaseStudy.problemStatement}
              </p>
            </div>
          </div>

          {/* Exploration Journey Narrative */}
          <div
            className={`p-5 rounded-lg border text-xs sm:text-sm font-sans leading-relaxed mb-10 ${
              darkMode ? 'bg-[#120b12]/60 border-white/5 text-text/85' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <div className="text-secondary font-mono text-xs uppercase font-semibold mb-2">
              The Exploration Journey
            </div>
            {clarifuseCaseStudy.explorationJourney}
          </div>

          {/* 4 Key Areas Explored */}
          <div className="mb-10">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-4">
              Key Areas Explored &bull; Problem Space
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {clarifuseCaseStudy.keyAreasExplored.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-lg border ${
                    darkMode
                      ? 'bg-surface/50 border-white/5'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center space-x-2 text-xs font-mono font-semibold text-text mb-1">
                    <span className="text-secondary">0{idx + 1}.</span>
                    <span>{item.area}</span>
                  </div>
                  <p className="text-xs font-sans text-muted leading-relaxed pl-5">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Lessons Learned */}
          <div className="mb-8">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-4">
              Lessons Learned &bull; Product &amp; People
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {clarifuseCaseStudy.lessonsLearned.map((lesson, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded border text-xs font-sans leading-relaxed flex items-start space-x-2 ${
                    darkMode ? 'bg-secondary/5 border-secondary/20 text-text/90' : 'bg-amber-50 border-amber-200 text-slate-800'
                  }`}
                >
                  <CheckCircle2 size={13} className="text-secondary mt-0.5 shrink-0" />
                  <span>{lesson}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Status Disclaimer */}
          <div className="pt-5 border-t border-white/10 flex items-start space-x-2 text-xs font-mono text-muted">
            <ShieldAlert size={14} className="text-secondary mt-0.5 shrink-0" />
            <span>{clarifuseCaseStudy.currentStatus}</span>
          </div>

        </div>

      </div>
    </section>
  );
}

