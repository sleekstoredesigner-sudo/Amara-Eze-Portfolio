import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import WhatsAppFloat from './components/WhatsAppFloat';
import Footer from './components/Footer';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-brand-black min-h-screen text-brand-cream relative selection:bg-brand-saffron selection:text-brand-black">
      {/* Top sticky editorial navigation bar */}
      <Header onNavClick={scrollToSection} />

      <main>
        {/* Full viewport animated color-block hero section */}
        <Hero 
          onSeeWorkClick={() => scrollToSection('work')} 
          onStartProjectClick={() => scrollToSection('contact')} 
        />

        {/* About section containing pull-quotes, portrait, and credential stats */}
        <About />

        {/* Dynamic portfolio grid with custom JavaScript category filters */}
        <Portfolio />

        {/* Process workflow section */}
        <Process />

        {/* Naira rates and timelines service tiers */}
        <Services onStartProjectClick={() => scrollToSection('contact')} />

        {/* Big italic pull quotes testimonials */}
        <Testimonials />

        {/* Professional contact planner form */}
        <Contact />
      </main>

      {/* Terracotta WhatsApp Floating Widget */}
      <WhatsAppFloat />

      {/* Dark sleek footer with Saffron accent and back to top */}
      <Footer onBackToTopClick={() => scrollToSection('hero')} />
    </div>
  );
}
