/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
  Clock,
  Compass,
  Cpu,
  Users,
  Code2,
} from 'lucide-react';
import { nowAreas, personalInfo } from '../data';

interface NowContactProps {
  darkMode: boolean;
}

export default function NowContact({ darkMode }: NowContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please fill out all required fields.');
      setStatus('error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    setTimeout(() => {
      try {
        const existingLogs = JSON.parse(localStorage.getItem('portfolio_inquiries') || '[]');
        existingLogs.push({ ...formData, timestamp: new Date().toISOString() });
        localStorage.setItem('portfolio_inquiries', JSON.stringify(existingLogs));
      } catch (err) {
        console.warn('LocalStorage error:', err);
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  const areaIcons: Record<string, any> = {
    'AI Engineering': Cpu,
    'Product Thinking': Compass,
    'Leadership & Initiatives': Users,
    'Engineering Fundamentals': Code2,
  };

  const contactChannels = [
    {
      id: 'email',
      label: 'Direct Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      desc: 'Best for detailed messages, project inquiries, and collaboration.',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn Network',
      value: 'in/harshmangal',
      href: personalInfo.linkedinUrl,
      icon: Linkedin,
      desc: 'Professional connections, industry conversations, and updates.',
    },
    {
      id: 'github',
      label: 'GitHub Repositories',
      value: 'github.com/harshmangal286',
      href: personalInfo.githubUrl,
      icon: Github,
      desc: 'Source code, personal prototypes, and technical experiments.',
    },
  ];

  return (
    <section
      id="now-contact"
      className={`py-24 border-t transition-colors duration-300 ${
        darkMode ? 'border-white/10 text-text' : 'border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subsection 1: Now — Current Focus */}
        <div className="mb-20">
          <div className="max-w-3xl mb-10">
            <div className="flex items-center space-x-2 text-xs font-mono text-secondary mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="uppercase tracking-widest">Section 06A &bull; Current Focus</span>
            </div>

            <h2 className="font-display font-medium text-3xl sm:text-5xl tracking-tight text-text mb-3">
              Now &bull; Active Areas of Exploration
            </h2>

            <p className="text-sm sm:text-base font-sans text-muted leading-relaxed">
              Genuinely active pursuits across technical skills, product inquiry, institutional leadership, and engineering fundamentals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {nowAreas.map((area) => {
              const Icon = areaIcons[area.category] || Compass;

              return (
                <div
                  key={area.title}
                  className={`p-5 rounded-lg border flex flex-col justify-between transition-colors ${
                    darkMode
                      ? 'bg-surface/60 border-white/10 hover:border-secondary/30'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary/10 border border-secondary/20 text-secondary uppercase tracking-wider font-semibold">
                        {area.category}
                      </span>
                      <span className="text-xs font-mono text-muted flex items-center space-x-1">
                        <Clock size={11} />
                        <span>Active</span>
                      </span>
                    </div>

                    <h3 className="font-display font-medium text-xl text-text mb-2">
                      {area.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Subsection 2: Contact & Direct Dialogue */}
        <div className="pt-12 border-t border-white/10">
          <div className="max-w-3xl mb-12">
            <div className="flex items-center space-x-2 text-xs font-mono text-secondary mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="uppercase tracking-widest">Section 06B &bull; Direct Dialogue</span>
            </div>

            <h2 className="font-display font-medium text-3xl sm:text-5xl tracking-tight text-text mb-3">
              Get in Touch
            </h2>

            <p className="text-sm sm:text-base font-sans text-muted leading-relaxed">
              I welcome constructive conversations around practical AI applications, student initiatives, software engineering, and collaborative projects.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Contact Channels Column */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="text-xs font-mono uppercase tracking-wider text-muted mb-2">
                Primary Channels
              </div>

              {contactChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.id !== 'email' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={`p-4 rounded-lg border block transition-all group ${
                      darkMode
                        ? 'bg-surface/50 border-white/10 hover:border-secondary/30 hover:bg-surface'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="p-1.5 rounded bg-secondary/10 text-secondary">
                          <Icon size={14} />
                        </div>
                        <span className="text-[11px] font-mono text-muted uppercase">
                          {channel.label}
                        </span>
                      </div>
                      <ArrowUpRight size={13} className="text-muted group-hover:text-secondary transition-colors" />
                    </div>

                    <div className="font-display font-semibold text-base text-text group-hover:text-secondary transition-colors">
                      {channel.value}
                    </div>

                    <p className="text-xs font-sans text-muted mt-1 leading-relaxed">
                      {channel.desc}
                    </p>
                  </a>
                );
              })}

              <div
                className={`p-4 rounded-lg border text-xs font-mono leading-relaxed mt-4 ${
                  darkMode ? 'bg-surface/30 border-white/5 text-muted' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <span className="text-text font-medium">Institution &amp; Location:</span>
                <br />
                {personalInfo.university} &bull; {personalInfo.location}
              </div>
            </div>

            {/* Note Submission Form */}
            <div className="lg:col-span-7">
              <div
                className={`p-6 sm:p-8 rounded-lg border ${
                  darkMode
                    ? 'bg-surface/70 border-white/10 shadow-lg'
                    : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="pb-4 mb-5 border-b border-white/10">
                  <h3 className="font-display font-medium text-xl text-text mb-1">
                    Send a Message
                  </h3>
                  <p className="text-xs font-mono text-muted">
                    Reach out directly with questions, opportunities, or feedback.
                  </p>
                </div>

                {/* Status Messages */}
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 mb-5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center space-x-2"
                    >
                      <CheckCircle size={15} />
                      <span>Message logged successfully. Thank you for getting in touch!</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 mb-5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono flex items-center space-x-2"
                    >
                      <AlertCircle size={15} />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-muted uppercase tracking-wider block">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        required
                        className={`w-full px-3 py-2 rounded border text-sm font-sans outline-none transition-colors ${
                          darkMode
                            ? 'bg-[#120b12] border-white/10 text-text focus:border-secondary'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-slate-500'
                        }`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-muted uppercase tracking-wider block">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Your email"
                        required
                        className={`w-full px-3 py-2 rounded border text-sm font-sans outline-none transition-colors ${
                          darkMode
                            ? 'bg-[#120b12] border-white/10 text-text focus:border-secondary'
                            : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-slate-500'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-muted uppercase tracking-wider block">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Inquiring about Clarifuse product exploration"
                      className={`w-full px-3 py-2 rounded border text-sm font-sans outline-none transition-colors ${
                        darkMode
                          ? 'bg-[#120b12] border-white/10 text-text focus:border-secondary'
                          : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-slate-500'
                      }`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-muted uppercase tracking-wider block">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your note here..."
                      required
                      className={`w-full px-3 py-2 rounded border text-sm font-sans outline-none resize-none transition-colors ${
                        darkMode
                          ? 'bg-[#120b12] border-white/10 text-text focus:border-secondary'
                          : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-slate-500'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto px-5 py-2.5 rounded bg-secondary text-surface font-semibold text-xs font-mono flex items-center justify-center space-x-2 hover:bg-secondary/90 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Send size={12} />
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

