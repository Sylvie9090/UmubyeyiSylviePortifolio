/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Award, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { PortfolioData } from '../types';
import { ACCENT_MAP } from '../utils';

interface SkillsProps {
  data: PortfolioData;
}

export default function Skills({ data }: SkillsProps) {
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  // Derive descriptive proficiency label based on rate percentage
  const getProficiencyLabel = (level: number) => {
    if (level >= 95) return 'Enterprise Architect';
    if (level >= 90) return 'Subject Expert';
    if (level >= 80) return 'Highly Proficient';
    if (level >= 70) return 'Competent Developer';
    return 'Intermediate Practitioner';
  };

  return (
    <section id="skills" className="py-24 bg-slate-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-950 border border-slate-800 mb-4">
            <Layers className={`w-4 h-4 ${accent.text}`} />
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Competencies
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-100">
            Skills & <span className={`${accent.text} font-semibold`}>Expertise</span>
          </h2>
          <div className="w-12 h-[3px] bg-slate-800 mt-4 mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Master Category Selector (Toggles tabs) */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-10">
          {data.skills.map((group, groupIdx) => (
            <button
              key={group.id}
              id={`skills-tab-${group.id}`}
              onClick={() => setActiveGroupIdx(groupIdx)}
              className={`px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer border ${
                activeGroupIdx === groupIdx
                  ? `${accent.bg} ${accent.border} text-slate-950 shadow-md font-semibold`
                  : 'bg-slate-950/50 hover:bg-slate-950 text-slate-400 border-slate-900/60 hover:text-slate-200'
              }`}
            >
              {group.category}
            </button>
          ))}
        </div>

        {/* Selected Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Main Visual Progress bars (Left Column) */}
          <div id="skills-progress-list" className="space-y-6 bg-slate-950/30 p-6 rounded-2xl border border-slate-850/60 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-slate-200 font-display flex items-center space-x-2 mb-4">
              <Award className={`w-5 h-5 ${accent.text}`} />
              <span>Skill Matrix: {data.skills[activeGroupIdx]?.category}</span>
            </h3>

            {data.skills[activeGroupIdx]?.items.map((skill, skillIdx) => (
              <div key={skillIdx} className="space-y-2 group">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-200 group-hover:text-slate-100 transition-colors">
                    {skill.name}
                  </span>
                  <div className="flex items-center space-x-2 font-mono text-xs">
                    <span className="text-slate-500 italic">
                      {getProficiencyLabel(skill.level)}
                    </span>
                    <span className={`font-semibold ${accent.text}`}>
                      {skill.level}%
                    </span>
                  </div>
                </div>

                {/* Progress bar wrapper */}
                <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden p-[1px] border border-slate-850">
                  <div
                    id={`skill-bar-${skill.name}`}
                    style={{ width: `${skill.level}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${accent.gradientFrom} ${accent.gradientTo} transition-all duration-1000 cubic-bezier(0.4, 0, 0.2, 1)`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Contextual description (Right Column) */}
          <div className="flex flex-col justify-between bg-slate-950/30 p-6 rounded-2xl border border-slate-850/60 backdrop-blur-sm space-y-6">
            <div>
              <div className="flex items-center space-x-2 text-slate-300 font-display font-medium text-lg mb-4">
                <Sparkles className={`w-5 h-5 ${accent.text}`} />
                <span>Competency Principles & Standards</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Proficiencies are rated based on production architectural execution, open-source publishing records, and depth of theoretical systems understanding. My engineering values focus heavily on:
              </p>

              <div className="space-y-3">
                <div className="flex items-start space-x-3 text-sm text-slate-350">
                  <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${accent.text}`} />
                  <span><strong>Optimal Performance</strong> — Reducing execution, compilation and layout rendering wait time.</span>
                </div>
                <div className="flex items-start space-x-3 text-sm text-slate-350">
                  <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${accent.text}`} />
                  <span><strong>Maintainability</strong> — Writing clear self-describing code with modular and atomic typing models.</span>
                </div>
                <div className="flex items-start space-x-3 text-sm text-slate-350">
                  <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${accent.text}`} />
                  <span><strong>Intuitive Aesthetics</strong> — Elevating user focus through dynamic motion, consistent scales, and spatial alignment.</span>
                </div>
              </div>
            </div>

            {/* Quick Summary status banner */}
            <div className={`p-4 rounded-xl font-mono text-xs border ${accent.border} ${accent.bgAlpha10} flex items-center justify-between`}>
              <span className="text-slate-400">Selected Track Mastery:</span>
              <span className={`font-bold uppercase ${accent.text}`}>
                {data.skills[activeGroupIdx]?.items.length} Active Modules
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
