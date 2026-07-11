/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Database, Cpu, Users, Link, ShieldCheck, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { certifications } from '../data';

interface CertificationsProps {
  darkMode: boolean;
}

export default function Certifications({ darkMode }: CertificationsProps) {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Database':
        return Database;
      case 'Cpu':
        return Cpu;
      case 'Users':
        return Users;
      default:
        return Award;
    }
  };

  const getIssuerBadge = (issuer: string) => {
    switch (issuer) {
      case 'AWS':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Google Cloud':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'IBM':
        return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
      case 'Hack2Skill':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    }
  };

  return (
    <section
      id="certifications"
      className={`py-24 transition-colors duration-300 border-t ${
        darkMode ? 'bg-dark-bg text-white border-white/5' : 'bg-white text-slate-900 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-aws-orange uppercase mb-3">
            05 &bull; Certified Accolades
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Professional Certifications
          </h3>
          <div className="h-1.5 w-16 bg-aws-orange mx-auto mt-4 rounded-full" />
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const IconComponent = getIcon(cert.iconName);
            const badgeStyles = getIssuerBadge(cert.issuer);

            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                key={cert.id}
                className={`group relative p-6 rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? 'bg-white/[0.03] border-white/10 hover:border-aws-orange/20 shadow-2xl'
                    : 'bg-slate-50 border-slate-100 hover:border-aws-orange/20 shadow-lg shadow-slate-100/50'
                }`}
              >
                {/* Visual Glow Spotlight */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-aws-orange/10 to-sky-400/5 filter blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="flex items-start justify-between">
                  {/* Left Certificate Info */}
                  <div className="text-left space-y-4">
                    <span className={`inline-flex px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border ${badgeStyles}`}>
                      {cert.issuer}
                    </span>

                    <div className="space-y-1">
                      <h4 className="font-display font-extrabold text-base sm:text-lg leading-tight tracking-tight text-white dark:text-white">
                        {cert.title}
                      </h4>
                      <p className="text-[10px] font-mono text-gray-500 dark:text-gray-400">
                        Date of issue: {cert.date}
                      </p>
                    </div>

                    {cert.credentialId && (
                      <div className="flex items-center space-x-1.5 pt-1.5">
                        <ShieldCheck size={12} className="text-aws-orange" />
                        <span className="text-[11px] font-mono font-bold text-gray-400 dark:text-gray-400">
                          ID: {cert.credentialId}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Right Custom Certification Icon */}
                  <div className="p-3 rounded-xl bg-aws-orange/10 text-aws-orange group-hover:scale-110 transition-transform">
                    <IconComponent size={24} />
                  </div>
                </div>

                {/* Bottom Verification Trigger */}
                {cert.verificationUrl && (
                  <div className="mt-6 pt-4 border-t border-gray-800/10 dark:border-white/5 flex items-center justify-between">
                    <span className={`text-[10px] font-mono tracking-widest uppercase ${
                      darkMode ? 'text-gray-500' : 'text-gray-400'
                    }`}>
                      Security Audited
                    </span>
                    <a
                      href={cert.verificationUrl}
                      className="flex items-center space-x-1 text-xs font-semibold font-mono text-aws-orange group-hover:text-amber-500 transition-colors"
                    >
                      <span>Verify</span>
                      <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </a>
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
