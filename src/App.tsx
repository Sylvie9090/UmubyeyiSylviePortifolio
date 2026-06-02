/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Settings, Sparkles, Heart } from 'lucide-react';
import { DEFAULT_PORTFOLIO_DATA } from './data';
import { PortfolioData } from './types';
import { ACCENT_MAP } from './utils';

// Import subcomponents
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Education from './components/Education';
import Contact from './components/Contact';
import CustomizePanel from './components/CustomizePanel';

const PORTFOLIO_DATA_VERSION = 2;

export default function App() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(DEFAULT_PORTFOLIO_DATA);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Load from local storage if available. If the saved data is stale, reset to defaults.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('professional_portfolio_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.version === PORTFOLIO_DATA_VERSION) {
          const { version, ...savedPortfolioData } = parsed;
          setPortfolioData(savedPortfolioData as PortfolioData);
          return;
        }
      }
      localStorage.setItem(
        'professional_portfolio_data',
        JSON.stringify({ ...DEFAULT_PORTFOLIO_DATA, version: PORTFOLIO_DATA_VERSION })
      );
    } catch (e) {
      console.error('Failed to parse saved portfolio data', e);
    }
  }, []);

  // Set up IntersectionObserver to update active navigation links during manual scrolling
  useEffect(() => {
    const sections = ['about', 'experience', 'skills', 'projects', 'services', 'education', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px', // Anchor vertical focus trigger
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    
    // Always observe hero screen
    const heroEl = document.getElementById('hero-section');
    if (heroEl) observer.observe(heroEl);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [portfolioData]);

  const handleUpdateData = (newData: PortfolioData) => {
    setPortfolioData(newData);
    try {
      localStorage.setItem(
        'professional_portfolio_data',
        JSON.stringify({ ...newData, version: PORTFOLIO_DATA_VERSION })
      );
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetData = () => {
    if (window.confirm('Do you want to restore default portfolio settings (Alex Rivera, Senior Full-Stack Developer)? This will replace your customized edits.')) {
      setPortfolioData(DEFAULT_PORTFOLIO_DATA);
      localStorage.setItem(
        'professional_portfolio_data',
        JSON.stringify({ ...DEFAULT_PORTFOLIO_DATA, version: PORTFOLIO_DATA_VERSION })
      );
    }
  };

  // Navigates smoothly to any given section ID
  const scrollToSection = (id: string) => {
    const fallbackId = id === 'about' ? 'about' : id;
    const el = document.getElementById(fallbackId === 'hero' ? 'hero-section' : fallbackId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  // Directs and triggers service inquiries directly via email client
  const handleSelectServiceInquiry = (serviceTitle: string) => {
    window.location.href = `mailto:${portfolioData.contact.email}?subject=Inquiry: ${serviceTitle} Consultation`;
  };

  const accent = ACCENT_MAP[portfolioData.accentColor] || ACCENT_MAP.violet;

  return (
    <div id="portfolio-app-root" className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-violet-500/30 overflow-x-hidden antialiased">
      {/* Dynamic Sticky Header */}
      <Header
        data={portfolioData}
        activeSection={activeSection}
        onSectionClick={scrollToSection}
        onOpenSettings={() => setIsCustomizeOpen(true)}
      />

      {/* Main Content Modules */}
      <main className="relative">
        <Hero data={portfolioData} onCtaClick={scrollToSection} />
        
        <About data={portfolioData} />
        
        <Experience data={portfolioData} />
        
        <Skills data={portfolioData} />
        
        <Projects data={portfolioData} />
        
        <Services data={portfolioData} onSelectServiceInquiry={handleSelectServiceInquiry} />
        
        <Education data={portfolioData} />
        
        <Contact data={portfolioData} />
      </main>

      {/* Complete Footer Section */}
      <footer id="app-footer" className="bg-slate-950 py-12 border-t border-slate-900/60 font-mono text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <span className="font-display font-semibold text-slate-450 text-sm">
              {portfolioData.hero.name}
            </span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>

      {/* Floating Customize Panel Drawer launcher */}
      <button
        id="floating-customize-launcher"
        onClick={() => setIsCustomizeOpen(true)}
        className={`fixed bottom-6 right-6 z-30 p-4 rounded-full bg-slate-900 text-slate-200 border ${accent.border} hover:scale-110 cursor-pointer shadow-xl transition-all duration-300 hover:shadow-violet-500/15 group`}
        title="Customize Theme & Details"
      >
        <Settings className={`w-5 h-5 animate-spin-hover ${accent.text}`} />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1 rounded-lg text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Live Builder Mode
        </span>
      </button>

      {/* Slidin Customize Panel side-drawer */}
      <CustomizePanel
        isOpen={isCustomizeOpen}
        onClose={() => setIsCustomizeOpen(false)}
        data={portfolioData}
        onUpdateData={handleUpdateData}
        onResetData={handleResetData}
      />
    </div>
  );
}
