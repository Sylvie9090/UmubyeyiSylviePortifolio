/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { PortfolioData } from '../types';
import { ACCENT_MAP, renderLucideIcon } from '../utils';

interface ServicesProps {
  data: PortfolioData;
  onSelectServiceInquiry: (serviceName: string) => void;
}

export default function Services({ data, onSelectServiceInquiry }: ServicesProps) {
  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  return (
    <section id="services" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-950 border border-slate-800 mb-4">
            <Sparkles className={`w-4 h-4 ${accent.text}`} />
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Consultancy
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-100">
            Professional <span className={`${accent.text} font-semibold`}>Services</span>
          </h2>
          <div className="w-12 h-[3px] bg-slate-800 mt-4 mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Services Cards Catalog */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {data.services.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="flex flex-col rounded-2xl bg-slate-950/40 border border-slate-850 hover:border-slate-800 p-6 sm:p-8 transition-all hover:scale-101 hover:shadow-lg hover:shadow-violet-950/5 text-left"
            >
              
              {/* Service Icon Panel */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-6 ${accent.bgAlpha10} ${accent.border}`}>
                {renderLucideIcon(service.icon, `w-6 h-6 ${accent.text}`)}
              </div>

              {/* Title & Price tag */}
              <h3 className="text-xl font-semibold text-slate-100 font-display mb-2">
                {service.title}
              </h3>

              <div className="flex items-baseline space-x-1 mb-6">
                <span className={`text-sm font-semibold ${accent.text}`}>
                  {service.pricing}
                </span>
                <span className="text-xs text-slate-500 font-mono">/ baseline</span>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-grow pb-6 border-b border-slate-900">
                {service.description}
              </p>

              {/* Included Deliverables checklist */}
              <div className="space-y-3 mb-8">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  Deliverables Checklist
                </h4>
                {service.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-sm text-slate-300">
                    <ShieldCheck className={`w-4 h-4 mt-0.5 shrink-0 ${accent.text}`} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Dynamic Service Inquiry Action CTA */}
              <button
                id={`service-cta-${service.id}`}
                onClick={() => onSelectServiceInquiry(service.title)}
                className={`w-full py-3 px-4 rounded-xl font-medium tracking-wide border border-slate-800 hover:border-slate-700 bg-slate-950 hover:bg-slate-900 text-slate-200 transition-all flex items-center justify-center space-x-2 cursor-pointer text-sm`}
              >
                <span>Initiate Consultation</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300" />
              </button>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
