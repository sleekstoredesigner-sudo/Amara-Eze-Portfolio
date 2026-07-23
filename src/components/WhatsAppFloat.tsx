import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Tooltip */}
      <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-brand-cream text-brand-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 border border-brand-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-md">
        WhatsApp Hotline
      </span>

      {/* Floating Button */}
      <a
        href="https://wa.me/2348026673300"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct message Amara Eze on WhatsApp"
        className="w-12 h-12 bg-brand-terracotta text-brand-cream rounded-none flex items-center justify-center hover:bg-brand-saffron hover:text-brand-black transition-all duration-300 shadow-xl cursor-pointer border border-brand-black/20"
        id="whatsapp-float-button"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
