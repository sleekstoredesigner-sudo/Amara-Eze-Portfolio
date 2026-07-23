import { useState, FormEvent, ChangeEvent } from 'react';
import { SOCIAL_LINKS } from '../types';
import { Send, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    service: '',
    budget: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const servicesList = [
    'Brand Identity System',
    'Visual Strategy & Art Direction',
    'Packaging & Print Design',
    'Other Creative Project'
  ];

  const budgetsList = [
    'Under ₦100k',
    '₦100–300k',
    '₦300k+',
    "Let's discuss"
  ];

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.service) newErrors.service = 'Please select a creative service.';
    if (!formData.budget) newErrors.budget = 'Please select a budget range.';
    if (!formData.message.trim()) newErrors.message = 'Please share a brief message about your project.';
    return newErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API Submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        company: '',
        service: '',
        budget: '',
        message: ''
      });
    }, 1200);
  };

  // Official SVG Icons according to guidelines
  const renderSocialIcon = (type: string) => {
    switch (type) {
      case 'linkedin':
        return (
          <svg className="w-8 h-8 rounded-none transition-transform duration-150 ease-out hover:scale-[1.1]" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" fill="#0A66C2"/>
            <path d="M9.13 11H13V23H9.13V11ZM11.07 9.17C9.82 9.17 9 8.32 9 7.28C9 6.2 9.85 5.37 11.1 5.37C12.35 5.37 13.15 6.2 13.15 7.28C13.15 8.32 12.35 9.17 11.07 9.17Z" fill="white"/>
            <path d="M15.13 11H19V12.63H19.05C19.6 11.62 20.9 10.57 22.82 10.57C26.83 10.57 27.57 13.2 27.57 16.63V23H23.7V16.92C23.7 15.47 23.67 13.6 21.68 13.6C19.66 13.6 19.35 15.18 19.35 16.82V23H15.48L15.13 11Z" fill="white"/>
          </svg>
        );
      case 'behance':
        return (
          <svg className="w-8 h-8 rounded-none transition-transform duration-150 ease-out hover:scale-[1.1]" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" fill="#1769FF"/>
            <path d="M12.9 15.82C13.72 15.53 14.33 14.86 14.33 13.7C14.33 11.67 12.72 11 10.42 11H6V21H10.55C13.04 21 14.67 20.08 14.67 17.95C14.67 16.73 13.93 16.03 12.9 15.82ZM8.42 12.83H10.22C11.38 12.83 12 13.13 12 13.88C12 14.63 11.38 14.93 10.22 14.93H8.42V12.83ZM10.37 19.17H8.42V16.7H10.37C11.6 16.7 12.27 17.05 12.27 17.93C12.27 18.82 11.6 19.17 10.37 19.17Z" fill="white"/>
            <path d="M21.1 14.5C18.9 14.5 17.22 15.87 17.22 18C17.22 20.13 18.82 21.3 21.15 21.3C22.95 21.3 24.22 20.45 24.58 19.15H22.38C22.18 19.53 21.75 19.78 21.15 19.78C20.3 19.78 19.67 19.3 19.52 18.27H24.78C24.83 17.97 24.87 17.5 24.87 17.15C24.87 15.25 23.33 14.5 21.1 14.5ZM19.52 16.77C19.72 15.93 20.3 15.53 21.1 15.53C21.9 15.53 22.42 15.93 22.58 16.77H19.52Z" fill="white"/>
            <rect x="18.5" y="12" width="5" height="1.2" fill="white"/>
          </svg>
        );
      case 'instagram':
        return (
          <svg className="w-8 h-8 rounded-none transition-transform duration-150 ease-out hover:scale-[1.1]" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="instaGrad" cx="0" cy="32" r="32" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#FFD600"/>
                <stop offset="0.25" stopColor="#FF7A00"/>
                <stop offset="0.5" stopColor="#FF0069"/>
                <stop offset="0.75" stopColor="#D300C5"/>
                <stop offset="1" stopColor="#7638FA"/>
              </radialGradient>
            </defs>
            <rect width="32" height="32" fill="url(#instaGrad)"/>
            <rect x="7" y="7" width="18" height="18" rx="5" stroke="white" strokeWidth="2"/>
            <circle cx="16" cy="16" r="4.5" stroke="white" strokeWidth="2"/>
            <circle cx="21.5" cy="10.5" r="1.25" fill="white"/>
          </svg>
        );
      case 'whatsapp':
        return (
          <svg className="w-8 h-8 rounded-none transition-transform duration-150 ease-out hover:scale-[1.1]" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" fill="#25D366"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M16 6C10.48 6 6 10.48 6 16C6 17.9 6.53 19.68 7.45 21.21L6.15 26L11.08 24.75C12.54 25.55 14.21 26 16 26C21.52 26 26 21.52 26 16C26 10.48 21.52 6 16 6ZM13.33 11.23C13.15 10.82 12.96 10.82 12.79 10.81C12.65 10.81 12.49 10.81 12.33 10.81C12.16 10.81 11.9 10.87 11.67 11.12C11.45 11.37 10.82 11.96 10.82 13.17C10.82 14.38 11.7 15.55 11.82 15.71C11.95 15.87 13.52 18.42 16 19.42C18.06 20.25 18.48 20.08 18.93 20.04C19.38 20 20.37 19.45 20.58 18.87C20.78 18.29 20.78 17.8 20.72 17.7C20.66 17.6 20.5 17.54 20.26 17.42C20.02 17.3 18.83 16.71 18.61 16.63C18.39 16.55 18.23 16.51 18.06 16.75C17.9 16.99 17.45 17.52 17.31 17.68C17.17 17.84 17.03 17.86 16.79 17.74C16.55 17.62 15.78 17.37 14.87 16.55C14.16 15.92 13.68 15.14 13.54 14.9C13.4 14.66 13.53 14.53 13.65 14.41C13.76 14.3 13.9 14.12 14.02 13.98C14.14 13.84 14.18 13.74 14.26 13.58C14.34 13.42 14.3 13.28 14.24 13.16C14.18 13.04 13.56 11.51 13.33 11.23Z" fill="white"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section 
      id="contact" 
      className="bg-brand-black text-brand-cream py-24 md:py-32 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Massive editorial heading in saffron */}
        <div className="mb-16 md:mb-20">
          <span className="text-xs font-black uppercase tracking-[0.25em] text-brand-terracotta block mb-4">
            LET'S WORK TOGETHER
          </span>
          <h3 
            className="text-[54px] sm:text-[72px] md:text-[90px] font-black text-brand-saffron leading-none tracking-tight uppercase"
            id="contact-heading"
          >
            Start a Project.
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Studio contact info & Social SVGs */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full lg:sticky lg:top-32">
            <div>
              <p className="text-xl text-brand-cream/80 font-normal leading-relaxed mb-10 max-w-md">
                I am currently open to brand strategy workshops, visual identity commissions, packaging design overhauls, and agency partnerships.
              </p>

              {/* Direct Communication Info */}
              <div className="flex flex-col gap-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 border border-brand-cream/10 bg-[#151313] flex items-center justify-center text-brand-saffron">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-cream/40 block">Email Address</span>
                    <a href="mailto:hello@amaraeze.design" className="text-base font-bold hover:text-brand-saffron transition-colors">
                      hello@amaraeze.design
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 border border-brand-cream/10 bg-[#151313] flex items-center justify-center text-brand-saffron">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-cream/40 block">WhatsApp Hotline</span>
                    <a href="tel:+2348156345678" className="text-base font-bold hover:text-brand-saffron transition-colors">
                      +234 815 634 5678
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 border border-brand-cream/10 bg-[#151313] flex items-center justify-center text-brand-saffron">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-cream/40 block">Studio Location</span>
                    <span className="text-base font-bold text-brand-cream/95">
                      Abuja, Nigeria · Available Worldwide
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Official Social Media SVG Links */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-terracotta mb-4">
                Digital Headquarters
              </h4>
              <div className="flex items-center gap-4" id="social-icons-container">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.ariaLabel}
                    className="block group"
                  >
                    {renderSocialIcon(link.iconType)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Project Planner Form */}
          <div className="lg:col-span-7 bg-[#110F0F] border border-brand-cream/10 p-8 md:p-12">
            
            {isSubmitted ? (
              <div className="text-center py-12 flex flex-col items-center" id="contact-success">
                <div className="text-brand-saffron mb-6">
                  <CheckCircle size={64} className="animate-bounce" />
                </div>
                <h4 className="text-3xl font-black uppercase tracking-tight text-brand-cream mb-4">
                  Message Transmitted!
                </h4>
                <p className="text-brand-cream/70 text-base max-w-md mx-auto mb-8">
                  Mase, your strategy inquiry is received. Amara will review your requirements and reach out via email within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 border-2 border-brand-saffron text-brand-saffron font-black uppercase text-xs tracking-widest hover:bg-brand-saffron hover:text-brand-black transition-all cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" id="project-form" noValidate>
                
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-brand-cream/60">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-brand-black border ${
                      errors.name ? 'border-brand-terracotta' : 'border-brand-cream/10 focus:border-brand-saffron'
                    } p-4 text-brand-cream font-bold outline-none transition-colors text-sm rounded-none`}
                    placeholder="Amadi Chukwu"
                    required
                  />
                  {errors.name && (
                    <span className="text-brand-terracotta text-xs font-bold uppercase tracking-wider">{errors.name}</span>
                  )}
                </div>

                {/* Company Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-xs font-black uppercase tracking-widest text-brand-cream/60">
                    Company / Organisation
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-brand-black border border-brand-cream/10 focus:border-brand-saffron p-4 text-brand-cream font-bold outline-none transition-colors text-sm rounded-none"
                    placeholder="Ikenna Foods Ltd"
                  />
                </div>

                {/* Service Dropdown */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="text-xs font-black uppercase tracking-widest text-brand-cream/60">
                    Required Creative Service *
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full bg-brand-black border ${
                        errors.service ? 'border-brand-terracotta' : 'border-brand-cream/10 focus:border-brand-saffron'
                      } p-4 text-brand-cream font-bold outline-none transition-colors text-sm rounded-none appearance-none cursor-pointer`}
                      required
                    >
                      <option value="">Select a service category</option>
                      {servicesList.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-brand-cream/50">
                      ▼
                    </div>
                  </div>
                  {errors.service && (
                    <span className="text-brand-terracotta text-xs font-bold uppercase tracking-wider">{errors.service}</span>
                  )}
                </div>

                {/* Budget Range Dropdown */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="budget" className="text-xs font-black uppercase tracking-widest text-brand-cream/60">
                    Investment Range (₦) *
                  </label>
                  <div className="relative">
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className={`w-full bg-brand-black border ${
                        errors.budget ? 'border-brand-terracotta' : 'border-brand-cream/10 focus:border-brand-saffron'
                      } p-4 text-brand-cream font-bold outline-none transition-colors text-sm rounded-none appearance-none cursor-pointer`}
                      required
                    >
                      <option value="">Select a budget scale</option>
                      {budgetsList.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-brand-cream/50">
                      ▼
                    </div>
                  </div>
                  {errors.budget && (
                    <span className="text-brand-terracotta text-xs font-bold uppercase tracking-wider">{errors.budget}</span>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-black uppercase tracking-widest text-brand-cream/60">
                    Brief Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full bg-brand-black border ${
                      errors.message ? 'border-brand-terracotta' : 'border-brand-cream/10 focus:border-brand-saffron'
                    } p-4 text-brand-cream font-bold outline-none transition-colors text-sm rounded-none resize-none`}
                    placeholder="Tell me about your brand mission, current friction points, and what success looks like."
                    required
                  />
                  {errors.message && (
                    <span className="text-brand-terracotta text-xs font-bold uppercase tracking-wider">{errors.message}</span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto self-start px-8 py-4 bg-brand-saffron text-brand-black text-sm font-black uppercase tracking-widest hover:bg-brand-cream transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  id="submit-contact"
                >
                  {isSubmitting ? 'Transmitting...' : 'Send →'}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
