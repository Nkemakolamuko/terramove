// ─── Tour & Experience Types ───────────────────────────────────────────────

export interface Experience {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  longDescription: string
  duration: string
  groupSize: string
  difficulty: 'Easy' | 'Moderate' | 'Challenging'
  highlights: string[]
  includes: string[]
  image: string
  gallery: string[]
  category: ExperienceCategory
  featured: boolean
  priceFrom?: string
}

export type ExperienceCategory =
  | 'nature'
  | 'culture'
  | 'city'
  | 'culinary'
  | 'adventure'
  | 'custom'

// ─── Package / Pricing Types ───────────────────────────────────────────────

export interface PricingPackage {
  id: string
  name: string
  tagline: string
  description: string
  priceLabel: string
  priceFrom: string
  duration: string
  features: string[]
  highlighted: boolean
  ctaLabel: string
  whatsappMessage: string
}

// ─── Service Types ─────────────────────────────────────────────────────────

export interface Service {
  id: string
  icon: string
  title: string
  description: string
  items?: string[]
}

// ─── Booking / Inquiry (WhatsApp-based for v1) ─────────────────────────────

export interface BookingInquiry {
  name: string
  email?: string
  phone?: string
  packageId?: string
  experienceId?: string
  travelDate?: string
  groupSize?: string
  message?: string
}

// ─── Navigation ────────────────────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

// ─── Testimonial ───────────────────────────────────────────────────────────

export interface Testimonial {
  id: string
  name: string
  country: string
  rating: number
  text: string
  experience: string
  avatar?: string
}

// ─── Stats ─────────────────────────────────────────────────────────────────

export interface Stat {
  value: string
  label: string
}

// ─── Future: Admin types (stubs for extension) ─────────────────────────────

export interface AdminUser {
  id: string
  email: string
  role: 'admin' | 'staff'
  name: string
}

export interface BookingRecord {
  id: string
  createdAt: string
  name: string
  email: string
  phone: string
  packageId: string
  travelDate: string
  groupSize: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  notes?: string
}
