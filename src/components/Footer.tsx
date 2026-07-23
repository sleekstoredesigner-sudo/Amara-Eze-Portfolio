interface FooterProps {
  onBackToTopClick: () => void;
}

export default function Footer({ onBackToTopClick }: FooterProps) {
  return (
    <footer 
      className="bg-brand-black text-brand-cream py-10 px-6 md:px-12 border-t border-brand-saffron relative"
      id="site-footer"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        
        {/* Left Side: Copyright */}
        <div className="text-xs md:text-sm text-brand-cream/60 font-medium">
          © 2025 Amara Eze Design Studio. Abuja, Nigeria. All Rights Reserved.
        </div>

        {/* Right Side: Back to Top & Monogram */}
        <div className="flex items-center gap-8 text-xs">
          <span className="text-brand-cream/40 uppercase tracking-widest font-black">
            Brand Strategist
          </span>
          <button
            onClick={onBackToTopClick}
            className="text-brand-saffron hover:text-brand-cream transition-colors uppercase tracking-widest font-black cursor-pointer"
            id="back-to-top"
          >
            Back to Top ↑
          </button>
        </div>

      </div>
    </footer>
  );
}
