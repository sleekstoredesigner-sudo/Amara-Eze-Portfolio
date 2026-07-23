import { Award, BookOpen, MapPin, Briefcase } from 'lucide-react';

export default function About() {
  const credentials = [
    'Syne Typography',
    'Adobe Suite',
    'Brand Strategy',
    'Packaging',
    'Art Direction',
    'Cultural Systems'
  ];

  return (
    <section 
      id="about" 
      className="bg-brand-cream text-brand-black py-24 md:py-32 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Asymmetric Bold Pull-Quote */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full">
            <div className="relative">
              {/* Massive stylistic quotes in terracotta */}
              <span className="text-[120px] font-black text-brand-terracotta/15 absolute -top-16 -left-4 select-none leading-none">
                “
              </span>
              <h3 
                className="text-4xl sm:text-5xl md:text-[52px] font-black text-brand-black leading-tight tracking-tight relative z-10"
                id="about-quote"
              >
                Africa has some of the world's most powerful stories. They just need the right visual language.
              </h3>
            </div>
            
            {/* Professional bio summary under quote for balance */}
            <div className="mt-12 md:mt-20 border-t-2 border-brand-black/10 pt-8">
              <h4 className="text-sm font-black uppercase tracking-widest text-brand-terracotta mb-4">
                Creative Philosophy
              </h4>
              <p className="text-lg text-brand-black/80 font-normal leading-relaxed max-w-2xl">
                My approach combines deep cultural strategy with contemporary design rigor. By matching the rich history of West African visual storytelling with cutting-edge global typography standards, I build brands that demand attention, foster community trust, and scale seamlessly.
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Portrait & Credentials */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Image Frame with offset borders - design proof of skill */}
            <div className="relative group max-w-sm mx-auto lg:mx-0 w-full">
              <div className="absolute inset-0 border-2 border-brand-terracotta translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300 pointer-events-none" />
              <img
                src="/src/assets/images/amara_portrait_1784818278460.jpg"
                alt="Amara Eze, Brand Identity Designer & Creative Director"
                referrerPolicy="no-referrer"
                className="w-full aspect-[3/4] object-cover border-2 border-brand-black relative z-10 grayscale hover:grayscale-0 transition-all duration-500 shadow-xl"
                id="about-portrait"
              />
              <div className="absolute bottom-6 right-6 bg-brand-saffron text-brand-black px-4 py-2 text-xs font-black uppercase tracking-widest z-20 shadow-md">
                Abuja · Remote
              </div>
            </div>

            {/* Quick stats and credentials */}
            <div className="flex flex-col gap-6 mt-4">
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest text-brand-terracotta mb-3">
                  Core Expertise
                </h4>
                <div className="flex flex-wrap gap-2">
                  {credentials.map((cred, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-brand-terracotta text-brand-cream text-xs font-bold uppercase tracking-wider rounded-none"
                    >
                      {cred}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-brand-black/10 pt-6">
                <div className="flex items-start gap-3">
                  <div className="text-brand-terracotta mt-1">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <span className="block text-lg font-black text-brand-black leading-none">5+ Years</span>
                    <span className="text-xs text-brand-black/60 font-medium">Professional Experience</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-brand-terracotta mt-1">
                    <Award size={20} />
                  </div>
                  <div>
                    <span className="block text-lg font-black text-brand-black leading-none">60+ Brands</span>
                    <span className="text-xs text-brand-black/60 font-medium">Built & Launched</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-brand-terracotta mt-1">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <span className="block text-base font-black text-brand-black leading-tight">B.A Fine Arts</span>
                    <span className="text-xs text-brand-black/60 font-medium">University of Abuja, 2019</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="text-brand-terracotta mt-1">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-base font-black text-brand-black leading-tight">Global Ingress</span>
                    <span className="text-xs text-brand-black/60 font-medium">Nigeria · Ghana · UK clients</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
