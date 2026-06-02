/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { User, FileText, Download, CheckCircle, Terminal } from 'lucide-react';
import { PortfolioData } from '../types';
import { ACCENT_MAP } from '../utils';

interface AboutProps {
  data: PortfolioData;
}

export default function About({ data }: AboutProps) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  const handleDownloadCV = () => {
    setDownloadSuccess(true);
    // Start standard download mock
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 3000);
  };

  return (
    <section id="about" className="py-24 bg-slate-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-950 border border-slate-800 mb-4">
            <User className={`w-4 h-4 ${accent.text}`} />
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Biography
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-100 italic md:not-italic">
            About <span className={`${accent.text} font-semibold`}>Me</span>
          </h2>
          <div className="w-12 h-[3px] bg-slate-800 mt-4 mx-auto md:mx-0 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Avatar Portrait Block */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm w-full">
              {/* Outer decorative neon border rings */}
              <div className={`absolute inset-0 bg-gradient-to-tr ${accent.gradientFrom} ${accent.gradientTo} rounded-3xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-300 pointer-events-none`} />
              
              <div className={`relative rounded-3xl p-2 border border-slate-800 bg-slate-950/70 overflow-hidden`}>
                <img
                  src={data.about.portrait || "https://picsum.photos/seed/portrait/400/400"}
                  alt={data.hero.name}
                  referrerPolicy="no-referrer"
                  className="rounded-2xl w-full object-cover aspect-square grayscale-[25%] hover:grayscale-0 transition-all duration-300 hover:scale-[1.02]"
                />
                
                {/* Floating Overlay Badge in image */}
                <div className="absolute bottom-6 right-6 px-4 py-2 bg-slate-950/85 backdrop-blur-md rounded-2xl border border-slate-800 flex items-center space-x-1">
                  <Terminal className={`w-4 h-4 ${accent.text}`} />
                  <span className="text-xs font-mono text-slate-300">code_architect</span>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative Info Blocks */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="text-2xl font-display font-semibold text-slate-100 mb-4">
              Building standard digital futures
            </h3>
            
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              {data.about.bio}
            </p>

            {/* Bento Grid Facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {data.about.facts.map((fact, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-950/40 border border-slate-850 hover:border-slate-800 transition-colors"
                >
                  <p className="text-xs text-slate-500 font-mono uppercase mb-1">
                    {fact.label}
                  </p>
                  <p className="text-sm font-semibold text-slate-200">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>

          
           
          </div>

        </div>
      </div>
    </section>
  );
}
