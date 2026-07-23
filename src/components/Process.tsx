import { PROCESS_STEPS } from '../types';

export default function Process() {
  return (
    <section 
      id="process" 
      className="bg-brand-terracotta text-brand-cream py-24 md:py-32 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Decorative large background text for Afrocentric maximalism vibe */}
      <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 text-[220px] md:text-[380px] font-black text-brand-cream/5 select-none leading-none pointer-events-none uppercase">
        Amara
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="mb-16 md:mb-24 max-w-2xl">
          <span className="text-xs font-black uppercase tracking-[0.25em] text-brand-saffron block mb-3">
            Workflow & Integration
          </span>
          <h3 
            className="text-4xl sm:text-5xl md:text-[72px] font-black uppercase leading-none tracking-tight"
            id="process-heading"
          >
            How I Work
          </h3>
        </div>

        {/* 4 horizontal numbered steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <div 
              key={step.number} 
              className="flex flex-col items-start border-t border-brand-cream/20 pt-8 relative"
              id={`process-step-${step.number}`}
            >
              {/* Extra visual accent block */}
              <div className="w-6 h-[2px] bg-brand-saffron absolute top-0 left-0" />

              {/* Large Saffron Step Number */}
              <span className="text-5xl md:text-6xl font-black text-brand-saffron tracking-tighter leading-none mb-6">
                {step.number}
              </span>

              {/* Step Title */}
              <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-3">
                {step.title}
              </h4>

              {/* Step Description */}
              <p className="text-brand-cream/80 text-sm md:text-base font-normal leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Editorial Quote at the Bottom of Process */}
        <div className="mt-20 md:mt-28 p-8 md:p-12 border-2 border-brand-saffron/30 max-w-4xl">
          <p className="text-lg md:text-xl font-bold leading-relaxed text-brand-saffron">
            “No shortcuts, no templates. Every brand is constructed ground-up through research and custom cultural codes to ensure absolute market distinction.”
          </p>
        </div>

      </div>
    </section>
  );
}
