/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Settings, LucideIcon } from 'lucide-react';
import { PortfolioData } from '../types';
import { ACCENT_MAP } from '../utils';

interface HeaderProps {
  data: PortfolioData;
  activeSection: string;
  onSectionClick: (section: string) => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About me' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ data, activeSection, onSectionClick, onOpenSettings }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  const handleNavClick = (id: string) => {
    onSectionClick(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-900 shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="cursor-pointer group flex items-center space-x-2"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-md group-hover:scale-105 transition-transform duration-200">
              <img
                src={data.about.portrait}
                alt={data.hero.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display font-semibold tracking-tight text-slate-100 text-lg group-hover:text-slate-300 transition-colors duration-200">
              {data.hero.name}
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative cursor-pointer ${
                  activeSection === item.id
                    ? `${accent.text} bg-slate-900/50`
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/20'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span
                    id={`active-indicator-${item.id}`}
                    className={`absolute bottom-0 left-1/4 right-1/4 h-[3px] rounded-full bg-gradient-to-r ${accent.gradientFrom} ${accent.gradientTo}`}
                  />
                )}
              </button>
            ))}

            <div className="w-[1px] h-6 bg-slate-800 mx-4" />

            {/* Customize Trigger */}
            <button
              id="header-customize-btn"
              onClick={onOpenSettings}
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border ${accent.border} text-sm font-medium text-slate-200 cursor-pointer transition-all duration-200 hover:scale-102`}
            >
              <Settings className={`w-4 h-4 animate-spin-hover ${accent.text}`} />
              <span>Customize</span>
            </button>
          </nav>

          {/* Mobile Menu Trigger & Customize icons */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              id="mobile-customize-btn"
              onClick={onOpenSettings}
              className={`p-2 rounded-lg bg-slate-900 border ${accent.border} text-slate-200 cursor-pointer`}
              title="Customize Profile"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {isMobileMenuOpen && (
        <div id="mobile-nav-panel" className="lg:hidden absolute top-full left-0 w-full bg-slate-950 border-b border-slate-900 shadow-2xl py-4 px-4 space-y-2 animate-fade-in">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              id={`mobile-nav-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                activeSection === item.id
                  ? `${accent.text} bg-slate-900`
                  : 'text-slate-400 hover:text-indigo-200 hover:bg-slate-900/55'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
