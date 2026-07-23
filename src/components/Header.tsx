import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
}

export default function Header({ onNavClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active link tracker
      const sections = ['work', 'process', 'services', 'contact'];
      let currentSection = '';

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavClick(id);
  };

  const navItems = [
    { label: 'Work', targetId: 'work' },
    { label: 'Process', targetId: 'process' },
    { label: 'Services', targetId: 'services' },
    { label: 'Contact', targetId: 'contact' },
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 bg-brand-black transition-all duration-300 py-6 px-6 md:px-12 flex justify-between items-center ${
          isScrolled ? 'border-b-2 border-brand-saffron py-4' : 'border-b-2 border-transparent'
        }`}
      >
        {/* Monogram AE Logo */}
        <button
          onClick={() => handleLinkClick('hero')}
          className="text-2xl font-black text-brand-cream hover:text-brand-saffron transition-colors cursor-pointer tracking-wider"
          aria-label="Amara Eze Design - Back to top"
          id="nav-logo"
        >
          AE
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.targetId}
              onClick={() => handleLinkClick(item.targetId)}
              className={`text-base font-bold tracking-wide uppercase transition-colors hover:text-brand-saffron cursor-pointer ${
                activeSection === item.targetId ? 'text-brand-saffron' : 'text-brand-cream'
              }`}
              id={`nav-link-${item.targetId}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-brand-cream hover:text-brand-saffron transition-colors cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          id="mobile-menu-toggle"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Fullscreen Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-brand-black flex flex-col justify-center items-center transition-all duration-500 ease-in-out px-8 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        id="mobile-navigation-overlay"
      >
        <div className="flex flex-col gap-8 text-center">
          {navItems.map((item) => (
            <button
              key={item.targetId}
              onClick={() => handleLinkClick(item.targetId)}
              className="text-4xl font-extrabold text-brand-cream hover:text-brand-saffron transition-colors cursor-pointer uppercase tracking-tight py-2"
              id={`mobile-nav-link-${item.targetId}`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleLinkClick('contact')}
            className="mt-8 px-8 py-4 bg-brand-saffron text-brand-black font-extrabold uppercase tracking-widest text-sm hover:bg-brand-cream transition-colors"
          >
            Start a Project
          </button>
        </div>
      </div>
    </>
  );
}
