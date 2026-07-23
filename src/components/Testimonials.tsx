import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Amara didn't just design our logo. She gave us a visual language for who we are.",
      author: "Ikenna O.",
      role: "Founder, Ikenna Foods",
      location: "Abuja, Nigeria"
    },
    {
      quote: "The packaging Amara created sells the product before customers even taste it.",
      author: "Emeka P.",
      role: "CEO, PalmDrop Beverages",
      location: "Lagos, Nigeria"
    }
  ];

  return (
    <section 
      id="testimonials" 
      className="bg-brand-cream text-brand-black py-24 md:py-32 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center">
          <span className="text-xs font-black uppercase tracking-[0.25em] text-brand-terracotta block mb-3">
            Client Endorsements
          </span>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
            Partnership Impact
          </h3>
        </div>

        {/* Big italic pull quotes - No cards */}
        <div className="flex flex-col gap-20 md:gap-24">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className={`relative pl-8 md:pl-16 border-l-4 border-brand-terracotta max-w-4xl ${
                i % 2 === 1 ? 'md:self-end md:text-right md:border-l-0 md:border-r-4 md:border-brand-terracotta md:pl-0 md:pr-16' : ''
              }`}
              id={`testimonial-quote-${i}`}
            >
              {/* Massive background quote mark */}
              <div className={`absolute text-[150px] font-black text-brand-terracotta/10 select-none leading-none pointer-events-none -top-16 ${
                i % 2 === 1 ? 'md:-right-12' : '-left-12'
              }`}>
                “
              </div>

              {/* Quote text */}
              <blockquote className="text-2xl sm:text-3xl md:text-4xl font-extrabold italic leading-snug tracking-tight text-brand-black mb-6">
                “{t.quote}”
              </blockquote>

              {/* Author signature details */}
              <cite className="not-italic flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 justify-start md:group-odd:justify-start md:group-even:justify-end text-sm">
                <span className="font-black text-brand-terracotta uppercase tracking-wider text-base">
                  {t.author}
                </span>
                <span className="hidden sm:inline text-brand-black/30">|</span>
                <span className="font-bold text-brand-black/70">
                  {t.role}
                </span>
                <span className="text-brand-black/40 text-xs">
                  ({t.location})
                </span>
              </cite>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
