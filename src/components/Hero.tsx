import { useEffect, useState } from 'react';

interface HeroProps {
  onSeeWorkClick: () => void;
  onStartProjectClick: () => void;
}

export default function Hero({ onSeeWorkClick, onStartProjectClick }: HeroProps) {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const nameLetters = Array.from("AMARA EZE");

  // Grid tiles animation delay assignment
  const tiles = [
    { class: 'animate-tile-1', delay: '0s' },
    { class: 'animate-tile-2', delay: '1s' },
    { class: 'animate-tile-3', delay: '3s' },
    { class: 'animate-tile-4', delay: '2s' },
    { class: 'animate-tile-2', delay: '5s' },
    { class: 'animate-tile-1', delay: '4s' },
    { class: 'animate-tile-3', delay: '1.5s' },
    { class: 'animate-tile-4', delay: '3.5s' },
    { class: 'animate-tile-1', delay: '2.5s' },
    { class: 'animate-tile-2', delay: '0.5s' },
    { class: 'animate-tile-4', delay: '4.5s' },
    { class: 'animate-tile-3', delay: '5s' },
  ];

  return (
    <section 
      id="hero" 
      className="relative w-full h-screen overflow-hidden flex items-center bg-brand-black"
    >
      {/* 12 CSS Grid Tiles - Living Colour Field */}
      <div className="absolute inset-0 w-full h-full grid grid-cols-2 md:grid-cols-4 grid-rows-6 md:grid-rows-3 pointer-events-none">
        {tiles.map((tile, i) => (
          <div
            key={i}
            className={`w-full h-full border-[0.5px] border-brand-black/20 ${tile.class}`}
            style={{ animationDelay: tile.delay }}
          />
        ))}
      </div>

      {/* Subtle legibility dark overlay at left-third */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black/95 via-brand-black/75 to-transparent md:w-3/5 w-full z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-brand-black/40 z-5 pointer-events-none" />

      {/* Hero Content Panel */}
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 z-20 flex flex-col items-start pt-16">
        {/* Eyebrow */}
        <span 
          className="text-xs md:text-sm font-bold tracking-[0.25em] text-brand-cream/80 uppercase mb-4 animate-fade-in"
          style={{ animationDelay: '200ms' }}
          id="hero-eyebrow"
        >
          BRAND IDENTITY · ABUJA, NIGERIA · 5 YEARS
        </span>

        {/* Letter-by-letter Animated Name */}
        <h1 
          className="text-[54px] sm:text-[72px] md:text-[120px] font-black text-brand-cream leading-none tracking-tight select-none mb-4 flex flex-wrap"
          id="hero-name"
        >
          {isMounted && nameLetters.map((char, index) => (
            <span
              key={index}
              className="inline-block transform translate-y-8 opacity-0 animate-[fadeInUp_0.7s_cubic-bezier(0.16,1,0.3,1)_forwards]"
              style={{ animationDelay: `${index * 10}ms` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <h2 
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-saffron tracking-tight mb-4 opacity-0 animate-[fadeInUp_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]"
          style={{ animationDelay: '600ms' }}
          id="hero-tagline"
        >
          I build brands that mean something.
        </h2>

        {/* Bio */}
        <p 
          className="text-base sm:text-lg md:text-xl text-brand-cream/80 max-w-xl font-normal leading-relaxed mb-10 opacity-0 animate-[fadeInUp_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]"
          style={{ animationDelay: '800ms' }}
          id="hero-bio"
        >
          Brand strategist and visual identity designer helping African businesses, cultural organisations, and creative entrepreneurs look the part they were built to play.
        </p>

        {/* Call to Actions */}
        <div 
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto opacity-0 animate-[fadeInUp_0.8s_cubic-bezier(0.16,1,0.3,1)_forwards]"
          style={{ animationDelay: '1000ms' }}
          id="hero-ctas"
        >
          <button
            onClick={onSeeWorkClick}
            className="px-8 py-4 bg-brand-saffron text-brand-black text-sm font-black uppercase tracking-widest hover:bg-brand-cream hover:text-brand-black transition-all duration-300 shadow-lg hover:shadow-brand-saffron/20 text-center cursor-pointer transform hover:-translate-y-1"
            id="hero-cta-work"
          >
            See My Work
          </button>
          <button
            onClick={onStartProjectClick}
            className="px-8 py-4 border-2 border-brand-cream text-brand-cream text-sm font-black uppercase tracking-widest hover:bg-brand-cream hover:text-brand-black transition-all duration-300 text-center cursor-pointer transform hover:-translate-y-1"
            id="hero-cta-contact"
          >
            Start a Project
          </button>
        </div>
      </div>
    </section>
  );
}
