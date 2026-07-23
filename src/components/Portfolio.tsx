import { useState } from 'react';
import { PORTFOLIO_PROJECTS, Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filterTabs = [
    { label: 'All', id: 'all' },
    { label: 'Brand Identity', id: 'brand' },
    { label: 'Packaging', id: 'packaging' },
    { label: 'Print Systems', id: 'print' },
    { label: 'Digital', id: 'digital' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(project => project.category === activeFilter);

  return (
    <section 
      id="work" 
      className="bg-brand-black text-brand-cream py-24 md:py-32 px-6 md:px-12 relative"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block with Saffron Accent */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-brand-cream/10 pb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.25em] text-brand-saffron block mb-3">
              Selected Works (2021 — 2026)
            </span>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              Design Systems
            </h3>
          </div>
          
          {/* JavaScript Filtering Controls */}
          <div className="flex flex-wrap gap-2 md:gap-3 self-start md:self-end">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 text-xs md:text-sm font-black uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-brand-saffron text-brand-black border-brand-saffron'
                    : 'bg-transparent text-brand-cream/70 border-brand-cream/20 hover:text-brand-cream hover:border-brand-cream'
                }`}
                id={`filter-tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric CSS Grid Container */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 min-h-[800px]"
          id="portfolio-grid"
        >
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden bg-[#151313] border border-brand-cream/10 h-[380px] md:h-[450px] transition-all duration-500 ease-out transform scale-100 ${project.gridArea}`}
              id={`portfolio-card-${project.id}`}
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subdued Persistent Footer Label for Accessibility when not hovered */}
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent z-10 md:opacity-100 transition-opacity duration-300 group-hover:opacity-0 flex justify-between items-end">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-saffron block mb-1">
                    {project.categoryLabel}
                  </span>
                  <h4 className="text-xl font-black text-brand-cream uppercase leading-tight">
                    {project.title}
                  </h4>
                </div>
                <div className="w-8 h-8 rounded-none border border-brand-cream/20 flex items-center justify-center text-brand-cream">
                  <ArrowUpRight size={16} />
                </div>
              </div>

              {/* Saffron TranslateY Overlay (revealed on Hover) */}
              <div 
                className="absolute inset-0 bg-brand-saffron p-8 md:p-10 flex flex-col justify-between z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
                id={`portfolio-overlay-${project.id}`}
              >
                {/* Overlay Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-black uppercase tracking-widest text-brand-black/60 block mb-1">
                      {project.categoryLabel}
                    </span>
                    <h4 className="text-3xl md:text-4xl font-black text-brand-black uppercase leading-none">
                      {project.title}
                    </h4>
                  </div>
                  <div className="w-10 h-10 rounded-none border-2 border-brand-black/20 flex items-center justify-center text-brand-black">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

                {/* Overlay Footer & Mockup specs */}
                <div className="border-t-2 border-brand-black/15 pt-6 mt-auto">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-black/60 block mb-2">
                    Scope & Mockup Deliverables:
                  </span>
                  <p className="text-brand-black text-base md:text-lg font-extrabold mb-3 leading-snug">
                    {project.subtitle}
                  </p>
                  <p className="text-brand-black/80 text-xs sm:text-sm font-bold leading-relaxed">
                    {project.mockupDescription}
                  </p>
                </div>
              </div>

            </div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="col-span-full flex flex-col justify-center items-center py-20 text-center">
              <span className="text-xl font-black text-brand-cream/50 mb-4">No projects found in this category.</span>
              <button 
                onClick={() => setActiveFilter('all')}
                className="px-6 py-3 bg-brand-saffron text-brand-black font-black uppercase text-xs tracking-wider"
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
