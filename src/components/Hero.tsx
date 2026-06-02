/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowDown, Code, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { PortfolioData } from '../types';
import { ACCENT_MAP } from '../utils';

interface HeroProps {
  data: PortfolioData;
  onCtaClick: (sectionId: string) => void;
}

export default function Hero({ data, onCtaClick }: HeroProps) {
  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  // Modern Typing Carousel Effect
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = data.hero.roles && data.hero.roles.length > 0 ? data.hero.roles : ['Developer'];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 30 : 85;

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText((prev) => fullText.substring(0, prev.length + 1));
        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2100); // Wait before deleting
        } else {
          timer = setTimeout(handleTyping, typingSpeed);
        }
      } else {
        setCurrentText((prev) => fullText.substring(0, prev.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
          timer = setTimeout(handleTyping, typingSpeed);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950 text-slate-100"
    >
      {/* Visual Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[130px] animate-pulse-glow-1 pointer-events-none" />
      <div className={`absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full ${accent.bg} opacity-10 blur-[140px] animate-pulse-glow-2 pointer-events-none`} />
      <div className="absolute top-1/2 left-2/3 w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-[110px] animate-pulse-glow-3 pointer-events-none" />

      {/* Grid Pattern Mesh overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,41,59,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,41,59,0.2)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        {/* Dynamic Greet Badge */}
        <div className="flex items-center space-x-2 px-4 py-2 rounded-full border border-slate-800 bg-slate-900/60 backdrop-blur-md mb-8 animate-fade-in">
          <Sparkles className={`w-4 h-4 ${accent.text}`} />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Available for Custom Consulting
          </span>
        </div>

        {/* Headline Name */}
        <h1 className="font-display font-bold tracking-tight mb-4 text-4xl sm:text-6xl md:text-7xl leading-none">
          Hello, I&apos;m{' '}
          <span className={`bg-gradient-to-r ${accent.gradientFrom} ${accent.gradientTo} bg-clip-text text-transparent hover:brightness-110 transition-all duration-300`}>
            {data.hero.name}
          </span>
        </h1>

        {/* Interactive Typing Subtitle */}
        <div className="h-10 sm:h-12 flex items-center justify-center mb-6">
          <p className="text-xl sm:text-3xl font-display font-medium text-slate-300 flex items-center">
            <span className={`inline-block mr-2 text-slate-400`}>I&apos;m a</span>
            <span className={`font-semibold ${accent.text}`}>
              {currentText}
            </span>
            <span className={`inline-block w-[3px] h-6 sm:h-8 ml-1 ${accent.bg} animate-pulse`} />
          </p>
        </div>

        {/* Dynamic Tagline Bio */}
        <p className="max-w-2xl text-slate-400 text-base sm:text-lg leading-relaxed mb-10">
          {data.hero.tagline}
        </p>

        {/* Hero Interactive Commands Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mb-16">
          <button
            id="hero-cta-projects"
            onClick={() => onCtaClick('projects')}
            className={`w-full sm:w-auto px-8 py-4 rounded-xl font-medium tracking-wide flex items-center justify-center space-x-2 text-slate-950 cursor-pointer ${accent.bg} ${accent.bgHover} active:scale-98 transition-all hover:shadow-lg hover:shadow-violet-500/10`}
          >
            <span>{data.hero.ctaText}</span>
            <Code className="w-4 h-4" />
          </button>

          <button
            id="hero-cta-contact"
            onClick={() => onCtaClick('contact')}
            className={`w-full sm:w-auto px-8 py-4 rounded-xl font-medium tracking-wide border border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900/80 hover:text-slate-200 transition-all flex items-center justify-center space-x-2 cursor-pointer`}
          >
            <span>{data.hero.secondaryCtaText}</span>
            <MessageCircle className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {/* Centered Scrolling Helper Cue */}
        <button
          id="scroll-helper-arrow"
          onClick={() => onCtaClick('about')}
          className="text-slate-500 hover:text-slate-300 transition-colors animate-bounce cursor-pointer flex flex-col items-center space-y-2 mt-4 text-xs tracking-widest uppercase"
        >
          <span>Explore Biography</span>
          <ArrowDown className={`w-5 h-5 ${accent.text}`} />
        </button>
      </div>
    </section>
  );
}
