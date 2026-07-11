/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Brain, Cloud, Cpu, Layout, Database, Terminal, Settings, Wrench, Shield, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SkillsProps {
  darkMode: boolean;
}

interface Skill {
  name: string;
  level: number; // 0 to 100
  info: string;
}

interface SkillGroup {
  id: string;
  name: string;
  description: string;
  icon: any;
  skills: Skill[];
}

export default function Skills({ darkMode }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const skillsData: SkillGroup[] = [
    {
      id: 'ai-ml',
      name: 'AI & Machine Learning',
      description: 'Generative AI pipeline design, LLM alignments, and fine-tuning',
      icon: Brain,
      skills: [
        { name: 'LLM Fine-Tuning & Alignment (DPO/PPO)', level: 85, info: 'Optimizing open-source weights using PyTorch and HF alignment models.' },
        { name: 'RAG Pipeline Architectures', level: 92, info: 'Dense retrieval systems with semantic chunking and metadata filtering.' },
        { name: 'Prompt Engineering & Guardrails', level: 95, info: 'Prompt chaining, model security, and structural outputs.' },
        { name: 'Synthetic Data Engineering', level: 88, info: 'Auto-generation of coding and reasoning datasets for instruction training.' },
        { name: 'PyTorch & Hugging Face SDKs', level: 82, info: 'Model evaluations, pipeline creation, and tokenization.' },
        { name: 'LangChain & LlamaIndex Frameworks', level: 90, info: 'Advanced agentic orchestration and multi-document index routing.' }
      ]
    },
    {
      id: 'cloud',
      name: 'Cloud Infrastructure',
      description: 'Designing resilient, secure, and auto-scaling cloud topologies',
      icon: Cloud,
      skills: [
        { name: 'AWS core (EC2, VPC, IAM, S3)', level: 94, info: 'Standard corporate VPC setups with multi-AZ secure routing.' },
        { name: 'AWS Bedrock AI Integration', level: 90, info: 'Model gateway orchestration and dynamic cloud-native LLM calls.' },
        { name: 'Serverless Workloads (Lambda, Gateway)', level: 92, info: 'Zero-idle serverless APIs backed by scale-to-zero databases.' },
        { name: 'Google Cloud Platform (GCP)', level: 78, info: 'App Engine deployments and Cloud Run configuration.' }
      ]
    },
    {
      id: 'backend',
      name: 'Backend Engineering',
      description: 'Formulating robust, low-latency APIs and server nodes',
      icon: Cpu,
      skills: [
        { name: 'Python (FastAPI, Flask)', level: 95, info: 'Engineered high-throughput endpoints with clean pydantic validation.' },
        { name: 'Node.js & Express', level: 88, info: 'Sleek server layers handling background queuing and routing.' },
        { name: 'RESTful API Design & SSE', level: 92, info: 'Scalable routes with standard rate-limiters and Server-Sent Events.' },
        { name: 'WebSockets & Event-Driven Dev', level: 84, info: 'Duplex communication lines for real-time dashboards.' }
      ]
    },
    {
      id: 'frontend',
      name: 'Frontend Development',
      description: 'Building elegant, highly responsive in-browser SaaS clients',
      icon: Layout,
      skills: [
        { name: 'React', level: 90, info: 'Reusable component architecture utilizing custom hook lifecycles.' },
        { name: 'Next.js App Router', level: 85, info: 'Optimized server-side rendering and client routing caches.' },
        { name: 'TypeScript', level: 88, info: 'Strict typing patterns to eliminate runtime exceptions.' },
        { name: 'Tailwind CSS', level: 94, info: 'Semantic style declarations utilizing utility tokens.' }
      ]
    },
    {
      id: 'databases',
      name: 'Databases & Cache',
      description: 'Relational, document, caching, and vector indexing engines',
      icon: Database,
      skills: [
        { name: 'PostgreSQL Database', level: 88, info: 'Complex relational indexing, window functions, and join operations.' },
        { name: 'Redis (Caching & Queuing)', level: 82, info: 'Sub-millisecond semantic caching and task queue queues.' },
        { name: 'Firebase & Firestore', level: 90, info: 'NoSQL collections with real-time sync listeners and auth.' },
        { name: 'Pinecone Vector DB', level: 86, info: 'Dense vector search indices for similarity checks.' }
      ]
    },
    {
      id: 'devops',
      name: 'DevOps & GitOps',
      description: 'CI/CD automatons, environments, and server containerization',
      icon: Shield,
      skills: [
        { name: 'Docker & Microservices', level: 86, info: 'Multi-stage Dockerfile builds and docker-compose services.' },
        { name: 'CI/CD (GitHub Actions)', level: 82, info: 'Automated linter checking, build tests, and image publishing.' },
        { name: 'Linux / Bash scripting', level: 80, info: 'Server setups, log filters, and automation shell scripts.' }
      ]
    },
    {
      id: 'tools',
      name: 'Tools & Utilities',
      description: 'Primary programs supporting software engineering workflow',
      icon: Wrench,
      skills: [
        { name: 'GitHub & Advanced Git Workflows', level: 92, info: 'Clean branches, pull requests, semantic merge resolutions.' },
        { name: 'VS Code & Jupyter Notebooks', level: 94, info: 'Optimized environment configurations for fast building.' },
        { name: 'Postman & API Client Suites', level: 90, info: 'Detailed automated tests for validating API boundaries.' },
        { name: 'Figma Canvas Mockups', level: 75, info: 'Translating designs and responsive visual grids.' }
      ]
    },
    {
      id: 'languages',
      name: 'Programming Languages',
      description: 'Languages used to formulate scalable products',
      icon: Terminal,
      skills: [
        { name: 'Python', level: 95, info: 'Primary language for AI pipelines, server scripts, and mathematical data.' },
        { name: 'TypeScript / JavaScript', level: 90, info: 'Primary language for responsive frontends and node runtimes.' },
        { name: 'SQL (Structured Query Language)', level: 88, info: 'Detailed relational database queries and indices.' },
        { name: 'C / C++', level: 75, info: 'Data structures, syntax logic, and basic low-level routines.' }
      ]
    }
  ];

  const filteredGroups = activeCategory === 'all' 
    ? skillsData 
    : skillsData.filter(g => g.id === activeCategory);

  return (
    <section
      id="skills"
      className={`py-24 transition-colors duration-300 ${
        darkMode ? 'bg-dark-bg text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            02 &bull; Engineering Matrix
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Skills &amp; Technical Proficiency
          </h3>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all border ${
              activeCategory === 'all'
                ? 'bg-aws-orange text-white border-aws-orange shadow-md shadow-aws-orange/20'
                : darkMode
                ? 'border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                : 'border-black/5 bg-white text-slate-600 hover:text-slate-900 hover:bg-black/5'
            }`}
          >
            All Areas
          </button>
          {skillsData.map((group) => {
            const Icon = group.icon;
            return (
              <button
                key={group.id}
                onClick={() => setActiveCategory(group.id)}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all border ${
                  activeCategory === group.id
                    ? 'bg-aws-orange text-white border-aws-orange shadow-md shadow-aws-orange/20'
                    : darkMode
                    ? 'border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                    : 'border-black/5 bg-white text-slate-600 hover:text-slate-900 hover:bg-black/5'
                }`}
              >
                <Icon size={12} />
                <span>{group.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group) => {
              const Icon = group.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={group.id}
                  className={`p-6 rounded-3xl border ${
                    darkMode
                      ? 'bg-white/[0.03] border-white/10 shadow-xl'
                      : 'bg-white border-slate-100 shadow-lg shadow-slate-100/50'
                  }`}
                >
                  {/* Category Header */}
                  <div className="flex items-center space-x-3.5 mb-2">
                    <div className="p-2.5 rounded-lg bg-aws-orange/10 text-aws-orange">
                      <Icon size={20} />
                    </div>
                    <div className="text-left">
                      <h4 className="font-display font-extrabold text-lg tracking-tight">
                        {group.name}
                      </h4>
                      <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="h-px bg-gray-800/10 dark:bg-white/5 my-5" />

                  {/* Skills Progress Lines */}
                  <div className="space-y-4.5">
                    {group.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5 group">
                        <div className="flex justify-between items-baseline">
                          <span className={`text-xs font-semibold flex items-center space-x-1.5 ${
                            darkMode ? 'text-gray-200' : 'text-slate-800'
                          }`}>
                            <CheckCircle2 size={10} className="text-aws-orange" />
                            <span>{skill.name}</span>
                          </span>
                          <span className="text-xs font-mono font-bold text-aws-orange">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Animated Slider Bar */}
                        <div className={`h-2 rounded-full overflow-hidden ${
                          darkMode ? 'bg-gray-800' : 'bg-slate-100'
                        }`}>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-aws-orange to-amber-500 rounded-full"
                          />
                        </div>

                        {/* Skill Extra Explanation Description (revealed on card hover / subtle text) */}
                        <p className={`text-[11px] leading-relaxed pl-4 font-mono transition-colors ${
                          darkMode ? 'text-gray-500 group-hover:text-gray-400' : 'text-gray-400 group-hover:text-gray-500'
                        }`}>
                          {skill.info}
                        </p>
                      </div>
                    ))}
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
