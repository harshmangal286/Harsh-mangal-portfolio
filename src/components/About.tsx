/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, GraduationCap, MapPin, Target, Sparkles, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutProps {
  darkMode: boolean;
}

export default function About({ darkMode }: AboutProps) {
  const quickFacts = [
    {
      label: 'AWS Leadership',
      value: 'Campus Leader',
      description: 'Official representative appointed by AWS DevRel team',
      color: 'from-orange-500/20 to-amber-500/20',
      textColor: 'text-aws-orange',
    },
    {
      label: 'Internship Stipend',
      value: '₹70,000 / mo',
      description: 'Highly competitive LLM post-training alignment role',
      color: 'from-emerald-500/20 to-teal-500/20',
      textColor: 'text-emerald-400',
    },
    {
      label: 'Hackathons won',
      value: '1st National',
      description: 'Winner out of 450+ engineering teams in National AI event',
      color: 'from-indigo-500/20 to-sky-500/20',
      textColor: 'text-indigo-400',
    },
    {
      label: 'Core code commits',
      value: '1,400+ Stats',
      description: 'Active open-source developer with ecosystem PRs',
      color: 'from-pink-500/20 to-rose-500/20',
      textColor: 'text-rose-400',
    },
  ];

  const journeyPoints = [
    {
      title: 'Specialized Academics',
      desc: 'Pursuing B.Tech in Computer Science and Engineering with a deep focus on Artificial Intelligence and Cloud Architectures at Medi-Caps University.',
      icon: GraduationCap,
    },
    {
      title: 'The AI Shift',
      desc: 'Fascinated by high-performance systems and semantic engineering. Transitioned from general full-stack web dev to LLM post-training alignments, fine-tuning, and RAG architectures.',
      icon: Target,
    },
    {
      title: 'Campus Enablement',
      desc: 'Passionate about democratizing access to cloud tech. Guided 150+ fellow students in cloud certification, establishing modern learning tracks.',
      icon: BookOpen,
    },
  ];

  return (
    <section
      id="about"
      className={`py-24 transition-colors duration-300 relative border-t ${
        darkMode ? 'bg-dark-bg text-white border-white/5' : 'bg-white text-slate-900 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            01 &bull; Personal Narrative
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            About My Professional Journey
          </h3>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative Column (Left) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-4">
              <h4 className="text-xl sm:text-2xl font-display font-bold flex items-center space-x-2">
                <Sparkles size={20} className="text-aws-orange" />
                <span>AI Practitioner &amp; Systems Builder</span>
              </h4>
              <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                I am a senior computer science student with a laser focus on AI product development, serverless systems, and cloud optimization. Rather than building static sites, I focus on the intersection of generative AI and practical software engineering, engineering solutions that solve operational pain-points.
              </p>
              <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Whether working as a post-training intern evaluating LLM alignments, orchestrating multi-agent systems, or scaling serverless cloud-native pipelines on AWS, I thrive in fast-paced environments requiring high technical ownership and collaborative problem-solving.
              </p>
            </div>

            {/* Journey Grid */}
            <div className="space-y-4 pt-2">
              <h5 className="text-sm font-mono font-bold uppercase tracking-wider text-sky-400">
                Core Pillars
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {journeyPoints.map((pt, i) => {
                  const Icon = pt.icon;
                  return (
                    <div
                      key={i}
                      className={`p-4 rounded-xl border transition-all hover:scale-[1.02] ${
                        darkMode
                          ? 'bg-white/5 border-white/5 hover:bg-white/10'
                          : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-aws-orange/10 flex items-center justify-center mb-3">
                        <Icon size={16} className="text-aws-orange" />
                      </div>
                      <h6 className="text-sm font-display font-bold mb-1.5">{pt.title}</h6>
                      <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {pt.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Current Focus / Objectives */}
            <div className={`p-4 sm:p-5 rounded-xl border ${
              darkMode ? 'bg-aws-slate/25 border-aws-orange/20' : 'bg-amber-50 border-amber-200'
            }`}>
              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-lg bg-aws-orange/10 text-aws-orange shrink-0 mt-0.5">
                  <Target size={18} />
                </div>
                <div>
                  <h6 className="font-display font-bold text-sm mb-1">Current Objectives</h6>
                  <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Active study and building: Refining RLHF pipelines, evaluating token pruning, exploring vector databases under latency constraints, and driving cloud security standards across modern student developer workflows.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Fact Grid (Right) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickFacts.map((fact, index) => (
              <div
                key={index}
                className={`group relative p-5 rounded-3xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? 'bg-white/[0.03] border-white/10 shadow-2xl shadow-black/25'
                    : 'bg-white border-slate-100 shadow-lg shadow-slate-100/50'
                }`}
              >
                {/* Visual hover color backing */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${fact.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

                <div className="relative z-10 space-y-4">
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {fact.label}
                  </span>
                  
                  <div>
                    <h5 className={`text-2xl sm:text-3xl font-display font-extrabold tracking-tight ${fact.textColor}`}>
                      {fact.value}
                    </h5>
                    <p className={`text-xs leading-relaxed mt-2.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {fact.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex justify-end items-center mt-6">
                  <div className="w-7 h-7 rounded-full bg-aws-orange/10 flex items-center justify-center text-aws-orange group-hover:scale-110 transition-transform">
                    <Sparkles size={12} />
                  </div>
                </div>
              </div>
            ))}

            {/* Education Summary Block */}
            <div
              className={`col-span-1 sm:col-span-2 p-5 rounded-3xl border ${
                darkMode ? 'bg-white/[0.03] border-white/10' : 'bg-slate-50 border-slate-100'
              }`}
            >
              <div className="flex items-center space-x-3 mb-3.5">
                <div className="p-2 rounded-lg bg-sky-400/10 text-sky-400">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <h6 className="font-display font-bold text-sm">B.Tech in Computer Science Engineering</h6>
                  <span className="text-[11px] font-mono text-gray-400">Specialization: Artificial Intelligence</span>
                </div>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400 font-mono">
                <span className="flex items-center space-x-1">
                  <MapPin size={12} className="text-aws-orange" />
                  <span>Medi-Caps University, Indore</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Calendar size={12} />
                  <span>Graduating 2026</span>
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
