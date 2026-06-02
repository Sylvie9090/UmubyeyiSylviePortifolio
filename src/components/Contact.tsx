/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Dribbble, Instagram, MessageSquare, ArrowRight } from 'lucide-react';
import { PortfolioData } from '../types';
import { ACCENT_MAP } from '../utils';

interface ContactProps {
  data: PortfolioData;
}

export default function Contact({ data }: ContactProps) {
  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  return (
    <section id="contact" className="py-24 bg-slate-900 overflow-hidden relative">
      {/* Visual Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

        {/* Section Header */}
        <div className="flex flex-col items-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-950 border border-slate-800 mb-4">
            <Mail className={`w-4 h-4 ${accent.text}`} />
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Connection
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-100">
            Get In <span className={`${accent.text} font-semibold`}>Touch</span>
          </h2>
          <div className="w-12 h-[3px] bg-slate-800 mt-4 rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto space-y-12">
          {/* Header text */}
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-display font-semibold text-slate-100 mb-3">
              Have a vision? Let&apos;s build it.
            </h3>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl mx-auto">
              I am currently open to contracting roles, private consultancies, and technical advisory services. Reach out directly through any of the channels below.
            </p>
          </div>

          {/* Direct Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {/* Direct Email Card */}
            <a
              id="contact-card-email"
              href={`mailto:${data.contact.email}`}
              className="p-6 rounded-2xl bg-slate-950 border border-slate-900 hover:border-slate-800 hover:shadow-lg hover:shadow-violet-500/5 transition-all text-left flex flex-col justify-between min-h-[140px] group cursor-pointer"
            >
              <div className="space-y-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center border shrink-0 ${accent.bgAlpha10} ${accent.border}`}>
                  <Mail className={`w-5 h-5 ${accent.text}`} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase mb-1">Direct Email</p>
                  <p className="text-sm font-semibold text-slate-100 break-all group-hover:brightness-110 transition-all">
                    {data.contact.email}
                  </p>
                </div>
              </div>
            </a>

            {/* Direct Phone Card */}
            {data.contact.phone ? (
              <a
                id="contact-card-phone"
                href={`tel:${data.contact.phone}`}
                className="p-6 rounded-2xl bg-slate-950 border border-slate-900 hover:border-slate-800 hover:shadow-lg hover:shadow-violet-500/5 transition-all text-left flex flex-col justify-between min-h-[140px] group cursor-pointer"
              >
                <div className="space-y-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center border shrink-0 ${accent.bgAlpha10} ${accent.border}`}>
                    <Phone className={`w-5 h-5 ${accent.text}`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-mono uppercase mb-1">Call Directly</p>
                    <p className="text-sm font-semibold text-slate-100 group-hover:brightness-110 transition-all">
                      {data.contact.phone}
                    </p>
                  </div>
                </div>
              </a>
            ) : (
              <div className="p-6 rounded-2xl bg-slate-950/30 border border-slate-950 border-dashed flex items-center justify-center text-slate-650 text-xs text-center font-mono italic">
                No active phone line registered
              </div>
            )}

            {/* Headquarters Card */}
            <div
              id="contact-card-location"
              className="p-6 rounded-2xl bg-slate-950 border border-slate-900 hover:border-slate-800 transition-all text-left flex flex-col justify-between min-h-[140px]"
            >
              <div className="space-y-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center border shrink-0 ${accent.bgAlpha10} ${accent.border}`}>
                  <MapPin className={`w-5 h-5 ${accent.text}`} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase mb-1">Headquarters</p>
                  <p className="text-sm font-semibold text-slate-100">
                    {data.contact.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social pipelines */}
          <div className="pt-6 border-t border-slate-900/40 flex flex-col items-center space-y-4">
            <p className="text-xs font-mono font-bold uppercase text-slate-500 tracking-wider">
              Social Pipelines
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {data.contact.socials.github && (
                <a
                  href={data.contact.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 rounded-2xl transition-all flex items-center justify-center"
                  title="Github"
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
              {data.contact.socials.linkedin && (
                <a
                  href={data.contact.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 rounded-2xl transition-all flex items-center justify-center"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {data.contact.socials.twitter && (
                <a
                  href={data.contact.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 rounded-2xl transition-all flex items-center justify-center"
                  title="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {data.contact.socials.instagram && (
                <a
                  href={data.contact.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 rounded-2xl transition-all flex items-center justify-center"
                  title="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {data.contact.socials.whatsapp && (
                <a
                  href={data.contact.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 rounded-2xl transition-all flex items-center justify-center"
                  title="WhatsApp"
                >
                  <MessageSquare className="w-5 h-5" />
                </a>
              )}
              {data.contact.socials.dribbble && (
                <a
                  href={data.contact.socials.dribbble}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 rounded-2xl transition-all flex items-center justify-center"
                  title="Dribbble"
                >
                  <Dribbble className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Primary Call to Action */}
          <div className="pt-4">
            <a
              id="contact-primary-mailto-btn"
              href={`mailto:${data.contact.email}?subject=Consultation Inquiry`}
              className={`inline-flex items-center space-x-2 px-8 py-4 rounded-2xl font-semibold tracking-wide text-sm text-slate-950 cursor-pointer ${accent.bg} ${accent.bgHover} transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/10 active:scale-98`}
            >
              <span>Initiate Direct Mail Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
