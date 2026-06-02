/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Palette, Save, RotateCcw, Edit, User, Mail, Grid, Layers, UserCheck } from 'lucide-react';
import { PortfolioData } from '../types';
import { ACCENT_MAP } from '../utils';

interface CustomizePanelProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
  onUpdateData: (newData: PortfolioData) => void;
  onResetData: () => void;
}

const ACCENT_COLORS = [
  { id: 'violet', label: 'Violet', hex: '#8b5cf6', bg: 'bg-violet-500' },
  { id: 'indigo', label: 'Indigo', hex: '#6366f1', bg: 'bg-indigo-500' },
  { id: 'cyan', label: 'Cyan', hex: '#06b6d4', bg: 'bg-cyan-500' },
  { id: 'emerald', label: 'Emerald', hex: '#10b981', bg: 'bg-emerald-500' },
  { id: 'amber', label: 'Amber', hex: '#f59e0b', bg: 'bg-amber-500' },
  { id: 'orange', label: 'Orange', hex: '#f97316', bg: 'bg-orange-500' },
  { id: 'rose', label: 'Rose', hex: '#f43f5e', bg: 'bg-rose-500' },
];

export default function CustomizePanel({ isOpen, onClose, data, onUpdateData, onResetData }: CustomizePanelProps) {
  const [activeTab, setActiveTab] = useState<'visuals' | 'hero' | 'contact'>('visuals');
  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  if (!isOpen) return null;

  const handleColorSelect = (colorId: string) => {
    onUpdateData({
      ...data,
      accentColor: colorId,
    });
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextName = e.target.value;
    onUpdateData({
      ...data,
      hero: { ...data.hero, name: nextName },
      contact: { ...data.contact, email: data.contact.email },
    });
  };

  const handleTaglineChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdateData({
      ...data,
      hero: { ...data.hero, tagline: e.target.value },
    });
  };

  const handleBioChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdateData({
      ...data,
      about: { ...data.about, bio: e.target.value },
    });
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateData({
      ...data,
      contact: { ...data.contact, email: e.target.value },
    });
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateData({
      ...data,
      contact: { ...data.contact, phone: e.target.value },
    });
  };

  const handleRoleChange = (index: number, val: string) => {
    const updatedRoles = [...data.hero.roles];
    updatedRoles[index] = val;
    onUpdateData({
      ...data,
      hero: { ...data.hero, roles: updatedRoles },
    });
  };

  const handleAddRoleField = () => {
    onUpdateData({
      ...data,
      hero: { ...data.hero, roles: [...data.hero.roles, 'Brand Consultant'] },
    });
  };

  const handleRemoveRoleField = (index: number) => {
    const filtered = data.hero.roles.filter((_, idx) => idx !== index);
    onUpdateData({
      ...data,
      hero: { ...data.hero, roles: filtered.length > 0 ? filtered : ['Developer'] },
    });
  };

  return (
    <div
      id="builder-drawer-wrapper"
      className="fixed inset-0 z-50 flex justify-end overflow-hidden focus:outline-none"
    >
      {/* Dimmed slide-out backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Primary Slide-in drawer container */}
      <div className="relative w-full max-w-md bg-slate-950 border-l border-slate-900 h-full flex flex-col shadow-2xl z-10 animate-slide-in text-slate-100">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-slate-900 flex justify-between items-center bg-slate-900/40">
          <div className="flex items-center space-x-2">
            <Palette className={`w-5 h-5 ${accent.text}`} />
            <h3 className="text-md font-display font-bold uppercase tracking-wide">
              Portfolio Customization Suite
            </h3>
          </div>
          <button
            id="close-customize-drawer"
            className="text-slate-400 hover:text-slate-200 p-1.5 hover:bg-slate-900 rounded-lg cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic sub tab selectors */}
        <div className="grid grid-cols-3 border-b border-slate-900 text-xs text-center font-mono uppercase bg-slate-950/20">
          <button
            onClick={() => setActiveTab('visuals')}
            className={`py-3 border-b-2 hover:text-slate-200 transition-colors ${
              activeTab === 'visuals' ? `border-${data.accentColor}-500 text-slate-100 font-semibold` : 'border-transparent text-slate-500'
            }`}
          >
            Design
          </button>
          <button
            onClick={() => setActiveTab('hero')}
            className={`py-3 border-b-2 hover:text-slate-200 transition-colors ${
              activeTab === 'hero' ? `border-${data.accentColor}-500 text-slate-100 font-semibold` : 'border-transparent text-slate-500'
            }`}
          >
            Credentials
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            className={`py-3 border-b-2 hover:text-slate-200 transition-colors ${
              activeTab === 'contact' ? `border-${data.accentColor}-500 text-slate-100 font-semibold` : 'border-transparent text-slate-500'
            }`}
          >
            Communications
          </button>
        </div>

        {/* Scrollable controls panel body */}
        <div className="flex-grow overflow-y-auto p-6 space-y-8 text-left">
          
          {/* TAB 1: VISUALS */}
          {activeTab === 'visuals' && (
            <div className="space-y-6 animate-fade-in">
              {/* Accent Picker */}
              <div className="space-y-3">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Design Accent Color Scheme
                </label>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Select a primary palette. This changes highlights, tags, CTA matrices, and dynamic gradient scales immediately across all sections.
                </p>
                <div className="grid grid-cols-4 gap-2.5 pt-2">
                  {ACCENT_COLORS.map((c) => {
                    const isSelected = data.accentColor === c.id;
                    return (
                      <button
                        key={c.id}
                        id={`accent-picker-${c.id}`}
                        onClick={() => handleColorSelect(c.id)}
                        className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-[10px] uppercase font-mono cursor-pointer ${
                          isSelected
                            ? `border-slate-500 bg-slate-900 text-slate-200`
                            : 'border-slate-900 bg-slate-950 hover:bg-slate-900 text-slate-400'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full ${c.bg} border border-slate-950`} />
                        <span>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Theme explanation banner */}
              <div className="p-4 rounded-xl border border-slate-900 bg-slate-900/10 space-y-2">
                <h4 className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
                  <UserCheck className="w-4 h-4 text-slate-405" />
                  <span>Interactive Live View Mode</span>
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Changes made within this suite take direct visual effect in the viewport instantly. Scroll around to inspect modified styling alignments.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: HERO BIO */}
          {activeTab === 'hero' && (
            <div className="space-y-6 animate-fade-in">
              
              {/* Name field */}
              <div className="space-y-1.5">
                <label id="lbl-builder-name" className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Author Name (Site branding)
                </label>
                <input
                  type="text"
                  id="builder-name-input"
                  value={data.hero.name}
                  onChange={handleNameChange}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-xl text-sm focus:outline-none text-slate-100 transition-colors"
                />
              </div>

              {/* Subheading bio */}
              <div className="space-y-1.5">
                <label id="lbl-builder-tagline" className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Tagline Bio (Hero Screen)
                </label>
                <textarea
                  id="builder-tagline-input"
                  value={data.hero.tagline}
                  rows={3}
                  onChange={handleTaglineChange}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-xl text-sm focus:outline-none text-slate-100 transition-colors resize-none text-left"
                />
              </div>

              {/* About story bio */}
              <div className="space-y-1.5">
                <label id="lbl-builder-bio" className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Main Career Biography
                </label>
                <textarea
                  id="builder-bio-input"
                  value={data.about.bio}
                  rows={4}
                  onChange={handleBioChange}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-xl text-sm focus:outline-none text-slate-100 transition-colors resize-none text-left"
                />
              </div>

              {/* Typing carousel roles fields */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Roles Carousel List
                </label>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Modify, insert, or discard roles displayed inside the landing screen’s terminal typing ticker.
                </p>
                <div className="space-y-2.5">
                  {data.hero.roles.map((role, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <input
                        type="text"
                        id={`builder-role-${idx}`}
                        value={role}
                        onChange={(e) => handleRoleChange(idx, e.target.value)}
                        className="flex-grow px-3.5 py-2 bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-lg text-xs focus:outline-none text-slate-200"
                      />
                      <button
                        type="button"
                        id={`builder-role-remove-${idx}`}
                        disabled={data.hero.roles.length <= 1}
                        onClick={() => handleRemoveRoleField(idx)}
                        className="text-slate-500 hover:text-rose-400 p-2 border border-slate-900 hover:border-slate-800 bg-slate-950/40 rounded-lg disabled:opacity-40"
                        title="Remove Role"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    id="add-role-ticker"
                    onClick={handleAddRoleField}
                    className="w-full py-2 border border-dashed border-slate-800 hover:border-slate-700 bg-slate-950 hover:bg-slate-900/50 rounded-xl text-xs font-mono text-slate-400 cursor-pointer"
                  >
                    + Insert Carousel Track
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: CONTACT */}
          {activeTab === 'contact' && (
            <div className="space-y-6 animate-fade-in">
              {/* Contact Email */}
              <div className="space-y-1.5">
                <label id="lbl-builder-email" className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Default Communication Email
                </label>
                <input
                  type="text"
                  id="builder-email-input"
                  value={data.contact.email}
                  onChange={handleEmailChange}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-xl text-sm focus:outline-none text-slate-100 transition-colors"
                />
              </div>

              {/* Contact Phone */}
              <div className="space-y-1.5">
                <label id="lbl-builder-phone" className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Direct Work Phone Line
                </label>
                <input
                  type="text"
                  id="builder-phone-input"
                  value={data.contact.phone || ''}
                  onChange={handlePhoneChange}
                  className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-xl text-sm focus:outline-none text-slate-100 transition-colors"
                />
              </div>
            </div>
          )}

        </div>

        {/* Fixed Footer actions */}
        <div className="p-6 border-t border-slate-900 bg-slate-950 flex items-center justify-between">
          <button
            type="button"
            id="reset-builder-btn"
            onClick={onResetData}
            className="flex items-center space-x-1.5 py-3 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-slate-900 border border-slate-800 text-slate-450 hover:text-slate-105 active:scale-95 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            id="save-builder-btn"
            onClick={onClose}
            className={`flex items-center space-x-1.5 py-3 px-5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r ${accent.gradientFrom} ${accent.gradientTo} active:scale-95 transition-all cursor-pointer`}
          >
            <Save className="w-3.5 h-3.5" />
            <span>Confirm & Close</span>
          </button>
        </div>

      </div>
    </div>
  );
}
