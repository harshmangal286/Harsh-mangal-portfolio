/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Linkedin, Github, Globe, MapPin, Send, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { personalInfo } from '../data';

interface ContactProps {
  darkMode: boolean;
}

export default function Contact({ darkMode }: ContactProps) {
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

    // Client-side validation
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please fill out all required fields (*)');
      setStatus('error');
      return;
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    // Simulate database write / message forwarding
    setTimeout(() => {
      // Store in localStorage as historic inquiries log (great local state design)
      try {
        const existingLogs = JSON.parse(localStorage.getItem('portfolio_inquiries') || '[]');
        existingLogs.push({ ...formData, timestamp: new Date().toISOString() });
        localStorage.setItem('portfolio_inquiries', JSON.stringify(existingLogs));
      } catch (err) {
        console.warn('LocalStorage error:', err);
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const contactCards = [
    {
      id: 'email',
      label: 'Direct Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      accent: 'text-aws-orange bg-aws-orange/10 border-aws-orange/15',
    },
    {
      id: 'linkedin',
      label: 'Professional network',
      value: 'In/harshmangal',
      href: personalInfo.linkedinUrl,
      icon: Linkedin,
      accent: 'text-sky-400 bg-sky-400/10 border-sky-400/15',
    },
    {
      id: 'github',
      label: 'Code repositories',
      value: 'Github.com/harshmangal286',
      href: personalInfo.githubUrl,
      icon: Github,
      accent: 'text-gray-200 bg-white/5 border-white/10',
    },
    {
      id: 'location',
      label: 'Primary Location',
      value: personalInfo.location,
      href: '#',
      icon: MapPin,
      accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/15',
    },
  ];

  return (
    <section
      id="contact"
      className={`py-24 transition-colors duration-300 ${
        darkMode ? 'bg-dark-bg text-white' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            10 &bull; Signal Connection
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Get In Touch
          </h3>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Contact Details Column (Left, Col-5) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-4">
              <h4 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight">
                Let&rsquo;s discuss a project or collaboration!
              </h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                I am actively seeking technical software engineering and machine learning roles. Fill out the form or drop me a direct message via email or LinkedIn—I will respond within 24 hours.
              </p>
            </div>

            {/* Contact Detail Cards */}
            <div className="space-y-4 pt-2">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.id}
                    href={card.href}
                    target={card.id !== 'email' && card.id !== 'location' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={`flex items-center space-x-4 p-4 rounded-xl border transition-all duration-300 hover:scale-[1.01] ${
                      darkMode
                        ? 'bg-white/[0.03] border-white/10 hover:border-aws-orange/20 shadow-xl'
                        : 'bg-white border-slate-100 hover:border-aws-orange/20 shadow-lg'
                    }`}
                  >
                    <div className={`p-3 rounded-xl border ${card.accent}`}>
                      <Icon size={18} />
                    </div>
                    <div className="space-y-0.5">
                      <span className={`text-[10px] font-mono uppercase tracking-widest block font-semibold ${
                        darkMode ? 'text-gray-500' : 'text-gray-400'
                      }`}>
                        {card.label}
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold truncate block ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {card.value}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Form Column (Right, Col-7) */}
          <div className="lg:col-span-7">
            <div
              className={`p-6 sm:p-8 rounded-3xl border ${
                darkMode
                  ? 'bg-white/[0.03] border-white/10 shadow-2xl'
                  : 'bg-white border-slate-100 shadow-xl'
              }`}
            >
              <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                
                {/* Form status announcements */}
                <AnimatePresence mode="popLayout">
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl border border-red-500/10 bg-red-500/5 text-red-400 flex items-center space-x-3 text-xs sm:text-sm font-semibold"
                    >
                      <AlertCircle size={16} className="shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-5 rounded-xl border border-emerald-500/10 bg-emerald-500/5 text-emerald-400 space-y-2 text-center"
                    >
                      <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto text-emerald-400">
                        <CheckCircle size={20} />
                      </div>
                      <h5 className="font-display font-bold text-sm">Message Sent Successfully!</h5>
                      <p className="text-xs text-gray-400">
                        Thank you for reaching out. I have cached your inquiry and will respond shortly.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Grid Inputs: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Full Name <span className="text-aws-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      disabled={status === 'submitting' || status === 'success'}
                      className={`w-full px-4 py-3 rounded-lg border text-sm font-sans font-medium transition-all ${
                        darkMode
                          ? 'bg-dark-bg/50 border-white/5 text-white focus:border-aws-orange/40 focus:ring-1 focus:ring-aws-orange/35 focus:outline-none'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-aws-orange/40 focus:ring-1 focus:ring-aws-orange/35 focus:outline-none'
                      }`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Email Address <span className="text-aws-orange">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. name@company.com"
                      disabled={status === 'submitting' || status === 'success'}
                      className={`w-full px-4 py-3 rounded-lg border text-sm font-sans font-medium transition-all ${
                        darkMode
                          ? 'bg-dark-bg/50 border-white/5 text-white focus:border-aws-orange/40 focus:ring-1 focus:ring-aws-orange/35 focus:outline-none'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-aws-orange/40 focus:ring-1 focus:ring-aws-orange/35 focus:outline-none'
                      }`}
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Project Collaboration or Job Opportunity"
                    disabled={status === 'submitting' || status === 'success'}
                    className={`w-full px-4 py-3 rounded-lg border text-sm font-sans font-medium transition-all ${
                      darkMode
                        ? 'bg-dark-bg/50 border-white/5 text-white focus:border-aws-orange/40 focus:ring-1 focus:ring-aws-orange/35 focus:outline-none'
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-aws-orange/40 focus:ring-1 focus:ring-aws-orange/35 focus:outline-none'
                    }`}
                  />
                </div>

                {/* Message Textarea */}
                <div className="space-y-1.5">
                  <label className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                    Message Detail <span className="text-aws-orange">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Provide detailed inquiry information here..."
                    disabled={status === 'submitting' || status === 'success'}
                    className={`w-full px-4 py-3 rounded-lg border text-sm font-sans font-medium transition-all focus:outline-none ${
                      darkMode
                        ? 'bg-dark-bg/50 border-white/5 text-white focus:border-aws-orange/40 focus:ring-1 focus:ring-aws-orange/35'
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-aws-orange/40 focus:ring-1 focus:ring-aws-orange/35'
                    }`}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'submitting' || status === 'success'}
                  className={`w-full flex items-center justify-center space-x-2 px-6 py-3.5 rounded-lg text-white font-bold text-sm transition-all duration-300 shadow-md ${
                    status === 'submitting'
                      ? 'bg-aws-orange/50 cursor-wait'
                      : status === 'success'
                      ? 'bg-emerald-500 shadow-emerald-500/20'
                      : 'bg-gradient-to-r from-aws-orange to-amber-500 hover:from-aws-orange hover:to-amber-600 shadow-aws-orange/20 hover:shadow-lg hover:shadow-aws-orange/35 transform hover:-translate-y-0.5'
                  }`}
                >
                  {status === 'submitting' ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : status === 'success' ? (
                    <>
                      <CheckCircle size={16} />
                      <span>Message Transmitted!</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
