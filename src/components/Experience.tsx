/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Briefcase, Calendar, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { PortfolioData } from '../types';
import { ACCENT_MAP } from '../utils';

interface ExperienceProps {
  data: PortfolioData;
}

export default function Experience({ data }: ExperienceProps) {
  const [expandedId, setExpandedId] = useState<string | null>('exp-1');
  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 mb-4">
            <Briefcase className={`w-4 h-4 ${accent.text}`} />
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Employment
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-100">
            Professional <span className={`${accent.text} font-semibold`}>Experience</span>
          </h2>
          <div className="w-12 h-[3px] bg-slate-800 mt-4 mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Timeline Hierarchy */}
        <div className="relative border-l border-slate-850 ml-4 md:ml-6 space-y-12 max-w-4xl">
          {data.experience.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div key={exp.id} className="relative pl-8 md:pl-10 group">
                
                {/* Timeline Dot Indicator */}
                <div
                  className={`absolute -left-[11px] top-6 w-5 h-5 rounded-full border-4 border-slate-950 transition-colors duration-300 ${
                    isExpanded
                      ? `${accent.bg}`
                      : 'bg-slate-800 group-hover:bg-slate-700'
                  }`}
                />

                {/* Main Card */}
                <div
                  id={`experience-card-${exp.id}`}
                  onClick={() => toggleExpand(exp.id)}
                  className={`p-6 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                    isExpanded
                      ? `bg-slate-900 border-slate-800 shadow-md shadow-violet-500/5`
                      : 'bg-slate-950/40 border-slate-900/60 hover:border-slate-850 hover:bg-slate-900/10'
                  }`}
                >
                  {/* Card Title Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-100 font-display">
                        {exp.role}
                      </h3>
                      <p className={`text-sm font-medium ${accent.text}`}>
                        {exp.company}
                      </p>
                    </div>
                    
                    {/* Duration badge */}
                    <div className="flex items-center space-x-1 text-xs text-slate-400 font-mono bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-850 self-start md:self-center">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  {/* Location & Metadata */}
                  <div className="flex items-center space-x-4 text-xs text-slate-500 mb-4 font-mono">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{exp.location}</span>
                    </span>
                  </div>

                  {/* High level description */}
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Expandable Highlight Highlights & Tools */}
                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-slate-850 animate-fade-in space-y-4">
                      {/* Achievements Bullets */}
                      <div>
                        <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2.5">
                          Key Achievements & Outcomes
                        </h4>
                        <ul className="space-y-2">
                          {exp.highlights.map((highlight, hIdx) => (
                            <li key={hIdx} className="text-sm text-slate-300 flex items-start space-x-2">
                              <span className={`w-1.5 h-1.5 rounded-full ${accent.bg} mt-2 shrink-0`} />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technical Stack Tags */}
                      <div className="pt-2">
                        <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2.5">
                          Technologies Utilized
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className={`text-xs px-2.5 py-1 rounded-md bg-slate-950 text-slate-400 border border-slate-850`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Collapsible toggle visual feedback */}
                  <div className="mt-4 flex justify-end text-slate-500 hover:text-slate-300 transition-colors">
                    {isExpanded ? (
                      <div className="flex items-center space-x-1 text-xs">
                        <span>Show Less</span>
                        <ChevronUp className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 text-xs">
                        <span>View Deliverables & Tech Stack</span>
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
