import { SERVICE_BLOCKS } from '../types';
import { Sparkles, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onStartProjectClick: () => void;
}

export default function Services({ onStartProjectClick }: ServicesProps) {
  return (
    <section 
      id="services" 
      className="bg-brand-black text-brand-cream py-24 md:py-32 px-6 md:px-12 relative border-t border-brand-cream/10"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 md:mb-24">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.25em] text-brand-saffron block mb-3">
              Commercial Services
            </span>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              Tiers & Rates
            </h3>
          </div>
          <p className="text-brand-cream/60 text-sm md:text-base max-w-sm">
            Professional engagement packages crafted for growing companies, cultural agencies, and modern startups requiring world-class design systems.
          </p>
        </div>

        {/* 3 large full-width blocks, separated by thin cream rule lines */}
        <div className="flex flex-col border-t border-brand-cream/10">
          {SERVICE_BLOCKS.map((service, index) => (
            <div
              key={index}
              className="group py-12 md:py-16 border-b border-brand-cream/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 transition-all duration-300 hover:bg-[#110F0F] px-4 md:px-8"
              id={`service-block-${index}`}
            >
              {/* Left Block: Title & Deliverables */}
              <div className="flex-1 max-w-3xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold text-brand-saffron bg-brand-saffron/10 px-3 py-1 uppercase tracking-widest">
                    Tier 0{index + 1}
                  </span>
                  <div className="text-brand-terracotta opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Sparkles size={16} />
                  </div>
                </div>

                <h4 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight group-hover:text-brand-saffron transition-colors duration-300 mb-6">
                  {service.title}
                </h4>

                {/* Deliverables List */}
                <div className="flex flex-wrap gap-2">
                  {service.deliverables.map((item, dIndex) => (
                    <span 
                      key={dIndex}
                      className="text-xs md:text-sm text-brand-cream/70 border border-brand-cream/10 bg-brand-cream/5 px-3 py-1.5 font-medium hover:border-brand-saffron transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Block: Price, Timeline & CTA */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between lg:justify-center gap-6 lg:text-right w-full lg:w-auto border-t lg:border-t-0 border-brand-cream/10 pt-6 lg:pt-0">
                <div>
                  <span className="text-xs uppercase tracking-widest text-brand-cream/40 block mb-1">
                    Investment
                  </span>
                  <span className="text-2xl md:text-3xl font-black text-brand-saffron block leading-none">
                    {service.price}
                  </span>
                  <span className="text-[10px] text-brand-cream/40 uppercase tracking-widest block mt-1">
                    Base project cost
                  </span>
                </div>

                <div className="lg:mt-4">
                  <span className="text-xs uppercase tracking-widest text-brand-cream/40 block mb-1">
                    Timeline
                  </span>
                  <span className="text-base md:text-lg font-extrabold text-brand-cream block leading-none">
                    {service.timeline}
                  </span>
                </div>

                <button
                  onClick={onStartProjectClick}
                  className="mt-2 px-6 py-3 bg-brand-terracotta hover:bg-brand-saffron hover:text-brand-black text-brand-cream text-xs font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 cursor-pointer self-start sm:self-center lg:self-end"
                >
                  Inquire <ArrowRight size={14} />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Footer info message */}
        <div className="mt-16 text-center text-xs md:text-sm text-brand-cream/40 font-medium">
          * Custom quotes available for complex enterprise platforms, brand strategy retreats, and agency retainer contracts.
        </div>

      </div>
    </section>
  );
}
