/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import * as Icons from 'lucide-react';

export interface AccentClasses {
  text: string;
  textHover: string;
  bg: string;
  bgHover: string;
  bgAlpha10: string;
  bgAlpha20: string;
  border: string;
  borderFocus: string;
  ring: string;
  gradientTo: string;
  gradientFrom: string;
  accentHex: string;
}

export const ACCENT_MAP: Record<string, AccentClasses> = {
  violet: {
    text: 'text-violet-400',
    textHover: 'hover:text-violet-300',
    bg: 'bg-violet-600',
    bgHover: 'hover:bg-violet-700',
    bgAlpha10: 'bg-violet-500/10',
    bgAlpha20: 'bg-violet-500/20',
    border: 'border-violet-500/30',
    borderFocus: 'focus:border-violet-400',
    ring: 'focus:ring-violet-500/20',
    gradientFrom: 'from-violet-500',
    gradientTo: 'to-indigo-600',
    accentHex: '#8b5cf6',
  },
  emerald: {
    text: 'text-emerald-400',
    textHover: 'hover:text-emerald-300',
    bg: 'bg-emerald-600',
    bgHover: 'hover:bg-emerald-700',
    bgAlpha10: 'bg-emerald-500/10',
    bgAlpha20: 'bg-emerald-500/20',
    border: 'border-emerald-500/30',
    borderFocus: 'focus:border-emerald-400',
    ring: 'focus:ring-emerald-500/20',
    gradientFrom: 'from-emerald-500',
    gradientTo: 'to-teal-600',
    accentHex: '#10b981',
  },
  amber: {
    text: 'text-amber-400',
    textHover: 'hover:text-amber-300',
    bg: 'bg-amber-600',
    bgHover: 'hover:bg-amber-700',
    bgAlpha10: 'bg-amber-500/10',
    bgAlpha20: 'bg-amber-500/20',
    border: 'border-amber-500/30',
    borderFocus: 'focus:border-amber-400',
    ring: 'focus:ring-amber-500/20',
    gradientFrom: 'from-amber-500',
    gradientTo: 'to-orange-600',
    accentHex: '#f59e0b',
  },
  rose: {
    text: 'text-rose-400',
    textHover: 'hover:text-rose-300',
    bg: 'bg-rose-600',
    bgHover: 'hover:bg-rose-700',
    bgAlpha10: 'bg-rose-500/10',
    bgAlpha20: 'bg-rose-500/20',
    border: 'border-rose-500/30',
    borderFocus: 'focus:border-rose-400',
    ring: 'focus:ring-rose-500/20',
    gradientFrom: 'from-rose-500',
    gradientTo: 'to-pink-600',
    accentHex: '#f43f5e',
  },
  cyan: {
    text: 'text-cyan-400',
    textHover: 'hover:text-cyan-300',
    bg: 'bg-cyan-600',
    bgHover: 'hover:bg-cyan-700',
    bgAlpha10: 'bg-cyan-500/10',
    bgAlpha20: 'bg-cyan-500/20',
    border: 'border-cyan-500/30',
    borderFocus: 'focus:border-cyan-400',
    ring: 'focus:ring-cyan-500/20',
    gradientFrom: 'from-cyan-500',
    gradientTo: 'to-blue-600',
    accentHex: '#06b6d4',
  },
  indigo: {
    text: 'text-indigo-400',
    textHover: 'hover:text-indigo-300',
    bg: 'bg-indigo-600',
    bgHover: 'hover:bg-indigo-700',
    bgAlpha10: 'bg-indigo-500/10',
    bgAlpha20: 'bg-indigo-500/20',
    border: 'border-indigo-500/30',
    borderFocus: 'focus:border-indigo-400',
    ring: 'focus:ring-indigo-500/20',
    gradientFrom: 'from-indigo-500',
    gradientTo: 'to-purple-600',
    accentHex: '#6366f1',
  },
  orange: {
    text: 'text-orange-400',
    textHover: 'hover:text-orange-300',
    bg: 'bg-orange-600',
    bgHover: 'hover:bg-orange-700',
    bgAlpha10: 'bg-orange-500/10',
    bgAlpha20: 'bg-orange-500/20',
    border: 'border-orange-500/30',
    borderFocus: 'focus:border-orange-400',
    ring: 'focus:ring-orange-500/20',
    gradientFrom: 'from-orange-500',
    gradientTo: 'to-red-600',
    accentHex: '#f97316',
  },
};

/**
 * Renders a Lucide icon dynamically based on its string key.
 */
export function renderLucideIcon(iconName: string, className = "w-5 h-5") {
  // Check if standard key matches
  const IconComponent = (Icons as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
  if (IconComponent) {
    return React.createElement(IconComponent, { className });
  }
  // Default to HelpCircle if not found
  return React.createElement(Icons.HelpCircle, { className });
}
