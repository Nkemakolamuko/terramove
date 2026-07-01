import type {
  Experience,
  PricingPackage,
  Service,
  Testimonial,
  Stat,
  NavItem,
} from '@/types'
import {
  EXPERIENCE_IMAGES,
  GALLERY_IMAGES,
} from '@/assets/images'

// ─── Navigation ────────────────────────────────────────────────────────────

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
]

// ─── Experiences ───────────────────────────────────────────────────────────

export const EXPERIENCES: Experience[] = [
  {
    id: 'gorilla-trekking',
    slug: 'gorilla-trekking',
    title: 'Gorilla Trekking',
    tagline: 'Face to face with the mountain giants',
    description:
      'Guided treks through Rwanda\'s Volcanoes National Park to witness mountain gorillas in their natural habitat. An encounter you will carry for life.',
    longDescription:
      'Deep in the mist-shrouded slopes of the Virunga Mountains, mountain gorillas move through ancient forest as they have for thousands of years. Our expert guides lead small, respectful groups through dense vegetation to reach gorilla families — allowing you one unforgettable hour in their presence. Every permit fee contributes directly to gorilla conservation and local community development.',
    duration: '1 Full Day',
    groupSize: 'Max 8 people',
    difficulty: 'Moderate',
    highlights: [
      'Volcanoes National Park access',
      'Professional certified tracker guide',
      'One hour with a habituated gorilla family',
      'Conservation briefing before trekking',
      'Certificate of participation',
    ],
    includes: [
      'Round-trip transport from Kigali',
      'Park entrance fees',
      'Packed lunch and water',
      'Walking poles if needed',
      'First aid kit on trail',
    ],
    image: EXPERIENCE_IMAGES.gorillaTrekking,
    gallery: GALLERY_IMAGES.gorillaTrekking,
    category: 'nature',
    featured: true,
    priceFrom: 'From $1,600 / person',
  },
  {
    id: 'waterfalls-nature',
    slug: 'waterfalls-nature',
    title: 'Waterfalls & Nature Tour',
    tagline: 'Rwanda\'s hidden green world',
    description:
      'Explore Rwanda\'s breathtaking landscapes — cascading waterfalls, dense forests, and panoramic hilltop views across the land of a thousand hills.',
    longDescription:
      'Rwanda\'s lush interior holds some of East Africa\'s most spectacular natural scenery. From the roaring Rusumo Falls on the Tanzanian border to the serene forest pools near Nyungwe, this tour is a full immersion in Rwanda\'s natural beauty. Our naturalist guides share the ecology, birdlife, and local folklore that bring every landscape to life.',
    duration: 'Full Day or Multi-Day',
    groupSize: 'Up to 12 people',
    difficulty: 'Easy',
    highlights: [
      'Multiple waterfall and viewpoint stops',
      'Guided forest nature walk',
      'Birdwatching opportunities (700+ species)',
      'Local village visit en route',
      'Scenic photography stops',
    ],
    includes: [
      'Private transport',
      'Naturalist guide',
      'Entrance fees',
      'Snacks and water',
    ],
    image: EXPERIENCE_IMAGES.waterfalls,
    gallery: GALLERY_IMAGES.waterfalls,
    category: 'nature',
    featured: true,
    priceFrom: 'From $120 / person',
  },
  {
    id: 'kigali-city-tour',
    slug: 'kigali-city-tour',
    title: 'Kigali City Tour',
    tagline: 'Africa\'s cleanest, most vibrant capital',
    description:
      'A guided journey through Kigali — its history, culture, architecture, markets, and the remarkable story of Rwanda\'s transformation.',
    longDescription:
      'Kigali surprises every visitor who arrives with assumptions. Clean, green, and cosmopolitan, Rwanda\'s capital blends colonial history, genocide memorial solemnity, and a tech-forward future in ways that few African cities can match. Your guide takes you through the Genocide Memorial, the bustling Kimironko Market, the hilltop neighborhoods of Kacyiru and Nyarutarama, and the creative quarter near KN 5 Road.',
    duration: 'Half Day or Full Day',
    groupSize: 'Up to 10 people',
    difficulty: 'Easy',
    highlights: [
      'Kigali Genocide Memorial visit',
      'Kimironko Market experience',
      'Inema Arts Center',
      'Presidential Palace Museum',
      'City viewpoints and photo stops',
    ],
    includes: [
      'Private air-conditioned vehicle',
      'Expert local guide',
      'All entrance fees',
      'Bottled water throughout',
    ],
    image: EXPERIENCE_IMAGES.kigaliCity,
    gallery: GALLERY_IMAGES.kigaliCity,
    category: 'city',
    featured: true,
    priceFrom: 'From $65 / person',
  },
  {
    id: 'culinary-experience',
    slug: 'culinary-experience',
    title: 'Culinary Experience',
    tagline: 'Taste Rwanda, ingredient by ingredient',
    description:
      'An introduction to Rwandan food culture — from local market sourcing to cooking traditional dishes and dining like a local.',
    longDescription:
      'Food is memory. This experience begins at a local market where you select fresh produce with your guide, then moves to a local home or community kitchen where a Rwandan host teaches you to prepare traditional dishes — isombe, brochettes, ugali, fresh juice. You eat what you cook, sharing a meal that connects you to Rwandan daily life in the most direct way possible.',
    duration: 'Half Day',
    groupSize: 'Up to 8 people',
    difficulty: 'Easy',
    highlights: [
      'Local market tour with tasting',
      'Hands-on cooking session',
      'Three-course traditional meal',
      'Local drinks and refreshments',
      'Recipe cards to take home',
    ],
    includes: [
      'Transport to market and kitchen',
      'All ingredients and equipment',
      'Host guide and interpreter',
      'Full meal and refreshments',
    ],
    image: EXPERIENCE_IMAGES.culinaryFood,
    gallery: GALLERY_IMAGES.culinaryFood,
    category: 'culinary',
    featured: true,
    priceFrom: 'From $55 / person',
  },
]

// ─── Pricing Packages ──────────────────────────────────────────────────────

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Your first step into Rwanda',
    description:
      'A focused city and local experience ideal for first-time visitors, weekend travelers, or those with limited time.',
    priceLabel: 'From',
    priceFrom: '$65',
    duration: 'Half Day – 1 Day',
    features: [
      'Kigali city guided tour',
      'Local market visit',
      'Private transport within Kigali',
      'Professional guide',
      'Bottled water',
    ],
    highlighted: false,
    ctaLabel: 'Book Starter',
    whatsappMessage:
      'Hello TerraMove Tours, I am interested in the Starter Package. Could you share more details and available dates?',
  },
  {
    id: 'explorer',
    name: 'Explorer',
    tagline: 'City plus nature in one journey',
    description:
      'The most popular choice — combines Kigali exploration with a full nature day, including transport and a curated itinerary.',
    priceLabel: 'From',
    priceFrom: '$180',
    duration: '2 – 3 Days',
    features: [
      'Kigali city tour',
      'Waterfalls and nature day trip',
      'Private transport throughout',
      'Accommodation coordination',
      'Expert guide for all activities',
      'Packed meals on nature day',
      'Flexible itinerary adjustments',
    ],
    highlighted: true,
    ctaLabel: 'Book Explorer',
    whatsappMessage:
      'Hello TerraMove Tours, I am interested in the Explorer Package. Could you share available dates and pricing details?',
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'The full Rwanda experience',
    description:
      'Our flagship package — all major attractions, accommodation, transport, and the iconic gorilla trekking permit included.',
    priceLabel: 'From',
    priceFrom: '$1,800',
    duration: '4 – 7 Days',
    features: [
      'Gorilla trekking (permit included)',
      'Kigali city tour',
      'Waterfalls and nature experiences',
      'Culinary experience',
      'Hotel accommodation (hand-picked)',
      'All transport and transfers',
      'Dedicated guide throughout',
      'Airport pickup and drop-off',
      'Full end-to-end trip management',
    ],
    highlighted: false,
    ctaLabel: 'Book Premium',
    whatsappMessage:
      'Hello TerraMove Tours, I am interested in the Premium Package. Could you walk me through what is included and available dates?',
  },
  {
    id: 'custom',
    name: 'Custom',
    tagline: 'Built entirely around you',
    description:
      'Tell us your interests, timeline, and budget. We design a bespoke Rwanda itinerary tailored to exactly what you want.',
    priceLabel: 'Tailored',
    priceFrom: 'Quote',
    duration: 'Your Timeline',
    features: [
      'Fully personalized itinerary',
      'Any combination of experiences',
      'Solo, couple, family, or group',
      'Budget-flexible planning',
      'Accommodation at your tier',
      'Private or shared transport',
      'Dedicated trip coordinator',
    ],
    highlighted: false,
    ctaLabel: 'Request a Plan',
    whatsappMessage:
      'Hello TerraMove Tours, I would like to request a custom tour package. Here are my details: ',
  },
]

// ─── Services ──────────────────────────────────────────────────────────────

export const SERVICES = [
  {
    id: 'tour-packages',
    icon: 'Map',
    title: 'Tour Packages',
    description:
      'Curated multi-day packages covering Rwanda\'s top destinations — from gorilla country to the capital.',
    items: [
      'Cultural and heritage tours',
      'Nature and adventure experiences',
      'City tours and urban exploration',
    ],
  },
  {
    id: 'custom-itineraries',
    icon: 'FileText',
    title: 'Customized Itineraries',
    description:
      'We design travel plans shaped entirely around your preferences, timeline, and budget — no two are alike.',
    items: [],
  },
  {
    id: 'transport',
    icon: 'Car',
    title: 'Transport & Logistics',
    description:
      'Comfortable, reliable private and group transport across Rwanda. We handle the logistics so you enjoy the journey.',
    items: [
      'Airport pickup and drop-off',
      'Private and group vehicle hire',
      'Inter-city transfers',
    ],
  },
  {
    id: 'accommodation',
    icon: 'Hotel',
    title: 'Accommodation Support',
    description:
      'Hotel and lodge booking assistance that matches your budget, location preferences, and comfort level.',
    items: [],
  },
  {
    id: 'flights',
    icon: 'Plane',
    title: 'Flight Ticketing',
    description:
      'Assistance finding and booking flights into and around Rwanda, connecting your itinerary door to door.',
    items: [],
  },
  {
    id: 'group-private',
    icon: 'Users',
    title: 'Group & Private Tours',
    description:
      'Whether you are traveling solo, with family, or managing a corporate group — we scale the experience to fit.',
    items: [],
  },
]

// ─── Testimonials ──────────────────────────────────────────────────────────

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Mitchell',
    country: 'United Kingdom',
    rating: 5,
    text: 'The gorilla trekking experience was unlike anything I have ever done. Our guide was extraordinary — patient, knowledgeable, and genuinely passionate about conservation. TerraMove handled everything seamlessly from airport to airport.',
    experience: 'Gorilla Trekking',
  },
  {
    id: 't2',
    name: 'Jean-Pierre Habimana',
    country: 'Rwanda',
    rating: 5,
    text: 'As a Rwandan, I thought I already knew my country. TerraMove showed me corners of it I had never seen. The waterfalls day trip was incredible, and the guide\'s knowledge of local ecology and history was impressive.',
    experience: 'Waterfalls & Nature Tour',
  },
  {
    id: 't3',
    name: 'Marcus Thompson',
    country: 'United States',
    rating: 5,
    text: 'I had 5 days in Rwanda and TerraMove designed a perfect Premium itinerary. The culinary experience alone was worth the trip — cooking with a local family and sharing that meal was deeply moving. Will be back.',
    experience: 'Premium Package',
  },
  {
    id: 't4',
    name: 'Aiko Tanaka',
    country: 'Japan',
    rating: 5,
    text: 'Booking from Japan was seamless via WhatsApp. They were responsive at all hours, incredibly professional, and the Kigali city tour gave me a real understanding of Rwanda\'s history and resilience. Remarkable.',
    experience: 'Kigali City Tour',
  },
]

// ─── Stats ─────────────────────────────────────────────────────────────────

export const STATS: Stat[] = [
  { value: '500+', label: 'Travelers served' },
  { value: '15+', label: 'Curated experiences' },
  { value: '4.9', label: 'Average rating' },
  { value: '100%', label: 'End-to-end managed' },
]

// ─── Why Choose Us ─────────────────────────────────────────────────────────

export const WHY_US = [
  {
    icon: 'MapPin',
    title: 'Deep Local Knowledge',
    description:
      'Our guides and coordinators are Rwandan. We know this country\'s hidden corners, local rhythms, and best-kept secrets.',
  },
  {
    icon: 'Sliders',
    title: 'Personalized Planning',
    description:
      'Every itinerary is shaped around you — your interests, your pace, your budget. No cookie-cutter tours.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Transparent Pricing',
    description:
      'No hidden fees, no surprise costs. You receive a full breakdown before committing to anything.',
  },
  {
    icon: 'Truck',
    title: 'Reliable Logistics',
    description:
      'Comfortable vehicles, punctual pickups, and smooth transitions between every stop on your journey.',
  },
  {
    icon: 'Star',
    title: 'Professional Guides',
    description:
      'Certified, multilingual guides who are as passionate about Rwanda as they are about making your trip memorable.',
  },
  {
    icon: 'HeartHandshake',
    title: 'End-to-End Support',
    description:
      'From your first inquiry to your final drop-off, we are with you. One point of contact for everything.',
  },
]

// ─── How It Works ──────────────────────────────────────────────────────────

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Submit Your Request',
    description:
      'Tell us your dates, interests, group size, and budget via WhatsApp or the contact form.',
  },
  {
    step: '02',
    title: 'Receive Your Itinerary',
    description:
      'Within 24 hours, we send a fully customized itinerary with a transparent cost breakdown.',
  },
  {
    step: '03',
    title: 'Confirm and Book',
    description:
      'Review, ask questions, adjust as needed — then confirm your booking with a simple deposit.',
  },
  {
    step: '04',
    title: 'Enjoy Your Trip',
    description:
      'Arrive and we handle everything from that point forward. All you do is experience Rwanda.',
  },
]
