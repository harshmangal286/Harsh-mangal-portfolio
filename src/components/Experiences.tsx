/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Users,
  Target,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Workflow,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Award,
} from 'lucide-react';
import { leadershipExperiences, muAnantCaseStudy } from '../data';

interface ExperiencesProps {
  darkMode: boolean;
}

export default function Experiences({ darkMode }: ExperiencesProps) {
  const [showMuAnantDetails, setShowMuAnantDetails] = useState<boolean>(true);

  return (
    <section
      id="experience"
      className={`py-24 border-t transition-colors duration-300 ${
        darkMode ? 'border-white/10 text-text' : 'border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center space-x-2 text-xs font-mono text-secondary mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="uppercase tracking-widest">Section 03 &bull; Responsibility &amp; Operations</span>
          </div>

          <h2 className="font-display font-medium text-3xl sm:text-5xl tracking-tight text-text mb-3">
            Experience &amp; Leadership
          </h2>

          <p className="text-sm sm:text-base font-sans text-muted leading-relaxed">
            Taking responsibility for institutional operations, applied AI internship workflows, and university-level student initiatives.
          </p>
        </div>

        {/* Featured Case Study: MU ANANT 1.0 */}
        <div
          className={`p-6 sm:p-9 rounded-xl border mb-14 transition-all ${
            darkMode
              ? 'bg-surface/80 border-white/10 shadow-xl'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          {/* Header Row */}
          <div className="pb-6 mb-6 border-b border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-secondary/10 border border-secondary/20 text-secondary font-medium">
                University Initiative Case Study
              </span>

              <div className="flex items-center space-x-3 text-xs font-mono text-muted">
                <span className="flex items-center space-x-1">
                  <Calendar size={13} className="text-secondary" />
                  <span>{muAnantCaseStudy.period}</span>
                </span>
                <span>&bull;</span>
                <span>Mandsaur University</span>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-3 mb-2">
              <h3 className="font-display font-medium text-2xl sm:text-3xl text-text">
                MU ANANT 1.0
              </h3>
              <span className="text-secondary font-mono italic text-sm sm:text-base">
                &ldquo;{muAnantCaseStudy.tagline}&rdquo;
              </span>
            </div>

            <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed max-w-4xl">
              {muAnantCaseStudy.scope}
            </p>
          </div>

          {/* Key Verified Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div
              className={`p-4 rounded-lg border text-center ${
                darkMode ? 'bg-[#120b12]/60 border-white/5' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="font-display font-bold text-2xl sm:text-3xl text-secondary">
                {muAnantCaseStudy.teamsCount}
              </div>
              <div className="text-[11px] font-mono text-muted uppercase mt-0.5">
                Participating Teams
              </div>
            </div>

            <div
              className={`p-4 rounded-lg border text-center ${
                darkMode ? 'bg-[#120b12]/60 border-white/5' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="font-display font-bold text-2xl sm:text-3xl text-secondary">
                {muAnantCaseStudy.projectsCount}
              </div>
              <div className="text-[11px] font-mono text-muted uppercase mt-0.5">
                Project Outputs
              </div>
            </div>

            <div
              className={`p-4 rounded-lg border text-center ${
                darkMode ? 'bg-[#120b12]/60 border-white/5' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="font-display font-bold text-2xl sm:text-3xl text-secondary">
                {muAnantCaseStudy.hackathonDurationHours}h
              </div>
              <div className="text-[11px] font-mono text-muted uppercase mt-0.5">
                Physical Hackathon
              </div>
            </div>

            <div
              className={`p-4 rounded-lg border text-center ${
                darkMode ? 'bg-[#120b12]/60 border-white/5' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="font-display font-bold text-2xl sm:text-3xl text-secondary">
                1st Year
              </div>
              <div className="text-[11px] font-mono text-muted uppercase mt-0.5">
                Volunteer Mentorship
              </div>
            </div>
          </div>

          {/* Toggle Narrative Details Button */}
          <div className="flex items-center justify-between pt-2 pb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-muted font-medium">
              Case Study Narrative &bull; Operational Execution
            </span>

            <button
              onClick={() => setShowMuAnantDetails(!showMuAnantDetails)}
              className="px-3 py-1.5 rounded border text-xs font-mono flex items-center space-x-1.5 transition-colors border-white/10 hover:border-secondary/30 text-secondary cursor-pointer"
            >
              <span>{showMuAnantDetails ? 'Collapse Details' : 'Read Full Case Study'}</span>
              {showMuAnantDetails ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          </div>

          {/* Expandable Case Study Narrative */}
          <AnimatePresence>
            {showMuAnantDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 pt-2 border-t border-white/10"
              >
                {/* Problem Context & Objectives */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-secondary font-semibold flex items-center space-x-1.5">
                      <Target size={13} />
                      <span>Problem Context</span>
                    </span>
                    <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed">
                      {muAnantCaseStudy.problemContext}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-secondary font-semibold flex items-center space-x-1.5">
                      <CheckCircle2 size={13} />
                      <span>Event Objectives</span>
                    </span>
                    <div className="space-y-1.5">
                      {muAnantCaseStudy.objectives.map((obj, i) => (
                        <div key={i} className="text-xs sm:text-sm font-sans text-muted leading-relaxed flex items-start space-x-1.5">
                          <span className="text-secondary">&bull;</span>
                          <span>{obj}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Planning, Execution & Team Coordination */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-secondary font-semibold flex items-center space-x-1.5">
                      <Workflow size={13} />
                      <span>Planning &amp; Execution</span>
                    </span>
                    <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed">
                      {muAnantCaseStudy.planningAndExecution}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-secondary font-semibold flex items-center space-x-1.5">
                      <Users size={13} />
                      <span>Working With First-Year Volunteers</span>
                    </span>
                    <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed">
                      {muAnantCaseStudy.teamCoordination}
                    </p>
                  </div>
                </div>

                {/* Challenges & Participant Management */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div
                    className={`p-4 rounded-lg border text-xs sm:text-sm font-sans leading-relaxed ${
                      darkMode ? 'bg-primary/5 border-primary/20 text-muted' : 'bg-rose-50 border-rose-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 text-primary font-mono text-xs font-semibold mb-1.5">
                      <AlertTriangle size={13} />
                      <span>Operational Challenges</span>
                    </div>
                    {muAnantCaseStudy.operationalChallenges}
                  </div>

                  <div
                    className={`p-4 rounded-lg border text-xs sm:text-sm font-sans leading-relaxed ${
                      darkMode ? 'bg-[#120b12]/60 border-white/5 text-muted' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 text-secondary font-mono text-xs font-semibold mb-1.5">
                      <Users size={13} />
                      <span>Participant Management</span>
                    </div>
                    {muAnantCaseStudy.participantManagement}
                  </div>
                </div>

                {/* Lessons Learned */}
                <div
                  className={`p-5 rounded-lg border text-xs sm:text-sm font-sans leading-relaxed ${
                    darkMode ? 'bg-secondary/5 border-secondary/20' : 'bg-amber-50 border-amber-200'
                  }`}
                >
                  <div className="flex items-center space-x-1.5 text-secondary font-mono text-xs font-semibold mb-2">
                    <Lightbulb size={14} />
                    <span>Lessons Learned Through Execution</span>
                  </div>
                  <div className="space-y-1.5 text-text/90">
                    {muAnantCaseStudy.lessonsLearned.map((lesson, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <span className="text-secondary font-mono">0{idx + 1}.</span>
                        <span>{lesson}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Grounded Disclaimer */}
                <div className="text-[11px] font-mono text-muted pt-1">
                  Integrity Note: Verified university-level hackathon. No exaggerated prize amounts or unverified external partnerships.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Other Core Leadership & Applied Experiences Grid */}
        <div className="space-y-6">
          <div className="text-xs font-mono uppercase tracking-widest text-muted mb-2">
            Institutional Leadership &amp; Applied Internship
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadershipExperiences.map((exp) => (
              <div
                key={exp.id}
                className={`p-6 rounded-lg border flex flex-col justify-between transition-colors ${
                  darkMode
                    ? 'bg-surface/50 border-white/10 hover:border-secondary/30'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary/10 border border-secondary/20 text-secondary uppercase tracking-wider font-semibold">
                      {exp.typeBadge}
                    </span>
                    <span className="text-[11px] font-mono text-muted">
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="font-display font-semibold text-lg sm:text-xl text-text mb-1">
                    {exp.title}
                  </h4>

                  <div className="text-xs font-mono text-secondary mb-3">
                    {exp.role} &bull; <span className="text-muted">{exp.organization}</span>
                  </div>

                  <p className="text-xs font-sans text-muted leading-relaxed mb-4">
                    {exp.summary}
                  </p>

                  <div className="space-y-1.5 mb-4">
                    {exp.responsibilities.map((resp, i) => (
                      <div key={i} className="text-[11px] font-sans text-muted flex items-start space-x-1.5">
                        <span className="text-secondary">&bull;</span>
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`p-3 rounded border text-[11px] font-mono leading-relaxed mt-2 ${
                    darkMode ? 'bg-[#120b12]/60 border-white/5 text-muted' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <span className="text-text font-medium">Core Takeaway: </span>
                  {exp.keyTakeaway}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
