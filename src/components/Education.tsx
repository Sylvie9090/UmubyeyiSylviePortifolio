/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GraduationCap, Award, Calendar, CheckSquare } from 'lucide-react';
import { PortfolioData } from '../types';
import { ACCENT_MAP } from '../utils';

interface EducationProps {
  data: PortfolioData;
}

export default function Education({ data }: EducationProps) {
  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  return (
    <section id="education" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 mb-4">
            <GraduationCap className={`w-4 h-4 ${accent.text}`} />
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Academic
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-100">
            Education & <span className={`${accent.text} font-semibold`}>Certifications</span>
          </h2>
          <div className="w-12 h-[3px] bg-slate-800 mt-4 mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Education Records list */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl">
          {data.education.map((edu) => (
            <div
              key={edu.id}
              id={`edu-card-${edu.id}`}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900/25 border border-slate-900/80 hover:border-slate-850 flex flex-col md:flex-row gap-6 items-start text-left transition-all hover:scale-101"
            >
              
              {/* Logo icon frame */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${accent.bgAlpha10} ${accent.border}`}>
                <GraduationCap className={`w-6 h-6 ${accent.text}`} />
              </div>

              {/* Text metadata */}
              <div className="space-y-4 flex-grow">
                <div>
                  <h3 className="text-lg font-semibold text-slate-100 font-display">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-slate-400 font-medium font-sans">
                    {edu.school}
                  </p>
                </div>

                {/* Sub row duration and GPA badge */}
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-850 text-slate-400 flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.duration}</span>
                  </span>
                  {edu.gpa && (
                    <span className={`px-2.5 py-1 rounded bg-slate-950 border border-slate-850 ${accent.text} font-bold`}>
                      GPA: {edu.gpa}
                    </span>
                  )}
                </div>

                {/* Achievements block */}
                {edu.achievements && edu.achievements.length > 0 && (
                  <div className="pt-4 border-t border-slate-900 space-y-2">
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1">
                      <Award className={`w-3.5 h-3.5 ${accent.text}`} />
                      <span>Distinctions & Specializations</span>
                    </h4>
                    
                    <ul className="space-y-1.5 pt-1">
                      {edu.achievements.map((ach, idx) => (
                        <li key={idx} className="text-xs text-slate-400 flex items-start space-x-1.5">
                          <span className={`w-1 h-1 rounded-full ${accent.bg} mt-1.5 shrink-0`} />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
