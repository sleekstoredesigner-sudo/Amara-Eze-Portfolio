export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'brand' | 'packaging' | 'print' | 'digital';
  categoryLabel: string;
  mockupDescription: string;
  image: string;
  gridArea: string; // Used for custom asymmetric layout styling
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceBlock {
  title: string;
  deliverables: string[];
  price: string;
  timeline: string;
}

export interface SocialLink {
  name: string;
  url: string;
  iconType: 'linkedin' | 'behance' | 'instagram' | 'whatsapp';
  ariaLabel: string;
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'aguntasoolo',
    title: 'Agùntáṣǫólò Restaurant',
    subtitle: 'Full Brand Identity System',
    category: 'brand',
    categoryLabel: 'Brand Identity',
    mockupDescription: 'Logo on menu cover, branded takeaway bag, matchbox, loyalty card',
    image: '/src/assets/images/aguntasoolo_brand_1784818294946.jpg',
    gridArea: 'col-span-1 md:col-span-2 row-span-1 md:row-span-2', // Large landscape Card
  },
  {
    id: 'abuja-film',
    title: 'Abuja Film Festival',
    subtitle: 'Visual Identity System',
    category: 'digital',
    categoryLabel: 'Digital System',
    mockupDescription: 'Event poster, festival badge, programme booklet — bold Syne typography',
    image: '/src/assets/images/abuja_film_festival_1784818310773.jpg',
    gridArea: 'col-span-1', // Small Card
  },
  {
    id: 'ikenna-foods',
    title: 'Ikenna Foods',
    subtitle: 'Premium Packaging Design',
    category: 'packaging',
    categoryLabel: 'Packaging',
    mockupDescription: 'Spice jars, sauce bottles, carton box — Afrocentric pattern labels',
    image: '/src/assets/images/ikenna_foods_brand_1784818327777.jpg',
    gridArea: 'col-span-1', // Small Card
  },
  {
    id: 'nwanyi-fashion',
    title: 'NWANYỊ Fashion',
    subtitle: 'Brand Identity & Strategy',
    category: 'brand',
    categoryLabel: 'Brand Identity',
    mockupDescription: 'Clothing tag, shopping bag, brand book — Ankara-inspired accents',
    image: '/src/assets/images/nwanyi_fashion_brand_1784818339618.jpg',
    gridArea: 'col-span-1 md:col-span-2', // Wide Card
  },
  {
    id: 'karu-ngo',
    title: 'Karu Youth Foundation',
    subtitle: 'NGO Brand System',
    category: 'print',
    categoryLabel: 'Print & Stationery',
    mockupDescription: 'Letterhead, social media templates, roll-up banner',
    image: '/src/assets/images/karu_ngo_brand_1784818357325.jpg',
    gridArea: 'col-span-1', // Small Card
  },
  {
    id: 'palmdrop',
    title: 'PalmDrop Beverages',
    subtitle: 'Logo & Packaging Design',
    category: 'packaging',
    categoryLabel: 'Packaging',
    mockupDescription: 'Bottled drink packaging, gift box — bold and premium design',
    image: '/src/assets/images/palmdrop_beverages_1784818371412.jpg',
    gridArea: 'col-span-1', // Small Card
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We talk. I listen. I ask the uncomfortable questions to extract your core mission.'
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Positioning, target audience alignment, and visual direction defined before drawing a single line.'
  },
  {
    number: '03',
    title: 'Design',
    description: 'Identity systems handcrafted in Illustrator and Figma, presented in real-world brand mockups.'
  },
  {
    number: '04',
    title: 'Delivery',
    description: 'Every production-ready file format, comprehensive brand guidelines documentation, and a direct handover call.'
  }
];

export const SERVICE_BLOCKS: ServiceBlock[] = [
  {
    title: 'Brand Identity System',
    deliverables: ['Logo Mark & Wordmark', 'Brand Color Palette', 'Corporate Typography Guidance', 'Full Brand Guidelines Document', 'Stationery Set (Letterhead, Business Cards, Envelope)'],
    price: '₦250,000',
    timeline: '3–5 weeks'
  },
  {
    title: 'Visual Strategy & Art Direction',
    deliverables: ['Brand Positioning & Strategy', 'Photography Direction', 'Visual Campaign Guidelines', 'Social Media Templates', 'Brand Voice & Tone Guidance'],
    price: '₦180,000',
    timeline: '2–4 weeks'
  },
  {
    title: 'Packaging & Print Design',
    deliverables: ['Product Label & Box Design', 'Promotional Brochures & Lookbooks', 'Cultural & Event Posters', 'Exhibition Signage & Wayfinding', 'Manufacturer File Handover'],
    price: '₦120,000',
    timeline: '1–3 weeks'
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/amaraeze',
    iconType: 'linkedin',
    ariaLabel: "Follow Amara Eze's professional network on LinkedIn"
  },
  {
    name: 'Behance',
    url: 'https://behance.net/amaraeze',
    iconType: 'behance',
    ariaLabel: "Explore Amara Eze's portfolio projects on Behance"
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/amaraeze.design',
    iconType: 'instagram',
    ariaLabel: "Follow Amara Eze's visual diaries and daily designs on Instagram"
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/2348156345678',
    iconType: 'whatsapp',
    ariaLabel: 'Message Amara Eze Design Studio on WhatsApp'
  }
];
