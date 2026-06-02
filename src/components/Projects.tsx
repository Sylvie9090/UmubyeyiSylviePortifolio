/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LayoutGrid, ExternalLink, Github, ZoomIn, X, Cpu, CheckSquare } from 'lucide-react';
import { PortfolioData, Project } from '../types';
import { ACCENT_MAP } from '../utils';

interface ProjectsProps {
  data: PortfolioData;
}

export default function Projects({ data }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const accent = ACCENT_MAP[data.accentColor] || ACCENT_MAP.violet;

  // Derive unique list of categories dynamically
  const categories = ['All', ...Array.from(new Set(data.projects.map((p) => p.category)))];

  // Filter projects list
  const filteredProjects = selectedCategory === 'All'
    ? data.projects
    : data.projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 mb-4">
            <LayoutGrid className={`w-4 h-4 ${accent.text}`} />
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Portfolio
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-100">
            Featured <span className={`${accent.text} font-semibold`}>Projects</span>
          </h2>
          <div className="w-12 h-[3px] bg-slate-800 mt-4 mx-auto md:mx-0 rounded-full" />
        </div>

        {/* Category Filters Grid */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`project-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? `${accent.bg} ${accent.border} text-slate-950 font-semibold shadow-md`
                  : 'bg-slate-900/50 hover:bg-slate-900 hover:text-slate-200 text-slate-400 border-slate-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid Display */}
        <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="group relative rounded-2xl bg-slate-900/35 border border-slate-900/80 overflow-hidden flex flex-col hover:border-slate-800 transition-all duration-300 hover:scale-101 hover:shadow-xl hover:shadow-violet-950/5"
            >
              {/* Card Image Container */}
              <div className="relative overflow-hidden aspect-video bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 text-xs text-slate-600 flex items-center justify-center"
                />
                
                {/* Visual Glassmorphism hover overlay */}
                <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 space-x-3 pointer-events-auto">
                  <button
                    id={`view-details-btn-${project.id}`}
                    onClick={() => setActiveModalProject(project)}
                    className={`p-3 rounded-full bg-slate-900 border ${accent.border} text-slate-200 hover:scale-110 active:scale-95 transition-all cursor-pointer`}
                    title="View Technical Details"
                  >
                    <ZoomIn className={`w-5 h-5 ${accent.text}`} />
                  </button>
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 hover:scale-110 transition-all"
                      title="GitHub Repository"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                </div>

                {/* Subtile tag prefix on upper left */}
                <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-slate-300 font-mono text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-sm border border-slate-800">
                  {project.category}
                </span>
              </div>

              {/* Card Text parameters */}
              <div className="p-6 flex flex-col flex-grow text-left">
                <h3 className="text-lg font-semibold text-slate-100 font-display mb-2 group-hover:text-slate-200 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 line-clamp-3 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Technical Mini Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-900">
                  {project.tags.slice(0, 4).map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono font-bold text-slate-500 bg-slate-950 px-2 py-0.5 rounded-full border border-slate-950-80"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="text-[10px] font-mono text-slate-600 bg-slate-950 px-2 py-0.5 rounded-full">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Lightbox Modal */}
        {activeModalProject && (
          <div
            id="project-detail-modal"
            className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-y-auto"
          >
            {/* Dark glass backdrop overlay */}
            <div
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-xs transition-opacity"
              onClick={() => setActiveModalProject(null)}
            />

            {/* Modal Box Container */}
            <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col text-left text-slate-100 animate-fade-in">
              
              {/* Close Button UI */}
              <button
                id="close-modal-btn"
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950 border border-slate-850 hover:border-slate-700 text-slate-400 hover:text-slate-100 z-20 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto flex-grow">
                {/* Header Image cover */}
                <div className="relative aspect-video max-h-[360px] bg-slate-950">
                  <img
                    src={activeModalProject.image}
                    alt={activeModalProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  
                  {/* Category Title badges */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className={`inline-block text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-950 text-slate-300 border border-slate-800 mb-2`}>
                      {activeModalProject.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-50">
                      {activeModalProject.title}
                    </h3>
                  </div>
                </div>

                {/* Main Content Info */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Summary row */}
                  <p className="text-slate-350 text-base sm:text-lg leading-relaxed font-normal">
                    {activeModalProject.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-850">
                    
                    {/* Features list Column */}
                    <div className="space-y-4">
                      <h4 className="font-display font-semibold text-slate-200 text-sm uppercase tracking-wider flex items-center space-x-2">
                        <CheckSquare className={`w-4 h-4 ${accent.text}`} />
                        <span>Included Deliverables & Features</span>
                      </h4>
                      <ul className="space-y-2.5">
                        {activeModalProject.features.map((feature, idx) => (
                          <li key={idx} className="text-sm text-slate-400 flex items-start space-x-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${accent.bg} mt-2 shrink-0`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech details Column */}
                    <div className="space-y-4">
                      <h4 className="font-display font-semibold text-slate-200 text-sm uppercase tracking-wider flex items-center space-x-2">
                        <Cpu className={`w-4 h-4 ${accent.text}`} />
                        <span>System Architecture Details</span>
                      </h4>
                      <p className="text-sm text-slate-455 bg-slate-950 p-4 rounded-xl border border-slate-850/60 leading-relaxed">
                        {activeModalProject.techDetails}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {activeModalProject.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2.5 py-1 tracking-wide font-mono bg-slate-950 text-slate-400 border border-slate-850 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Sticky Footer actions bottom drawer */}
              <div className="p-6 bg-slate-950 border-t border-slate-850 flex items-center justify-end space-x-3">
                {activeModalProject.links.github && (
                  <a
                    href={activeModalProject.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl border border-slate-800 text-slate-400 hover:text-slate-100 flex items-center space-x-2 text-sm font-medium transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>Explore Codebase</span>
                  </a>
                )}
                {activeModalProject.links.live && (
                  <a
                    href={activeModalProject.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-5 py-2.5 rounded-xl text-slate-950 flex items-center space-x-2 text-sm font-semibold transition-all ${accent.bg} ${accent.bgHover}`}
                  >
                    <span>View Live Prototype</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
