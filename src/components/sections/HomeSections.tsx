import { Link } from 'react-router-dom'
import {
  Map, FileText, Car, Hotel, Plane, Users,
  MapPin, Sliders, ShieldCheck, Truck, Star, HeartHandshake,
  ArrowRight, CheckCircle2, MessageCircle
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeader, Section, Badge, Divider } from '@/components/ui'
import {
  STATS,
  EXPERIENCES,
  SERVICES,
  WHY_US,
  HOW_IT_WORKS,
} from '@/data'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

// ─── Icon map ──────────────────────────────────────────────────────────────

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Map, FileText, Car, Hotel, Plane, Users,
  MapPin, Sliders, ShieldCheck, Truck, Star, HeartHandshake, MessageCircle
}

// ─── Stats Banner ─────────────────────────────────────────────────────────

export function StatsBanner() {
  return (
    <section className="bg-forest-700 py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/20">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center px-4">
              <div className="font-heading text-3xl lg:text-4xl text-gold-400 mb-1">
                {stat.value}
              </div>
              <div className="font-body text-xs text-white/70 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Services Overview ────────────────────────────────────────────────────

export function ServicesOverview() {
  return (
    <Section className="bg-stone-50">
      <SectionHeader
        eyebrow="What We Offer"
        title="Complete Rwanda Travel Services"
        subtitle="From first inquiry to final drop-off — we manage every detail of your Rwanda journey."
        centered
        className="mb-14"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => {
          const Icon = ICONS[service.icon] ?? Map
          return (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-xl bg-forest-50 flex items-center justify-center mb-5 group-hover:bg-forest-700 transition-colors duration-300">
                <Icon className="w-6 h-6 text-forest-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-heading text-lg text-forest-900 mb-2">{service.title}</h3>
              <p className="font-body text-sm text-stone-500 leading-relaxed mb-3">
                {service.description}
              </p>
              {service.items && service.items.length > 0 && (
                <ul className="space-y-1.5 mt-4">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 font-body text-xs text-stone-500">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
      <div className="text-center mt-10">
        <Link to="/services">
          <Button variant="outline" size="lg" className="gap-2">
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </Section>
  )
}

// ─── Featured Experiences ─────────────────────────────────────────────────

export function FeaturedExperiences() {
  const featured = EXPERIENCES.filter((e) => e.featured)

  return (
    <Section>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
        <SectionHeader
          eyebrow="Featured Experiences"
          title="Rwanda's Most Sought-After Journeys"
          subtitle="Each experience is expertly guided, thoughtfully designed, and deeply connected to Rwanda's land and culture."
        />
        <Link to="/experiences" className="flex-shrink-0">
          <Button variant="outline" size="md" className="gap-2">
            All Experiences
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featured.map((exp, index) => (
          <div
            key={exp.id}
            className={cn(
              'relative overflow-hidden rounded-3xl group cursor-pointer',
              index === 0 ? 'md:col-span-2 h-[480px]' : 'h-[360px]'
            )}
          >
            <img
              src={exp.image}
              alt={exp.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Card gradient */}
            <div className="absolute inset-0 bg-card-gradient" />

            {/* Content */}
            <div className="absolute inset-0 p-7 flex flex-col justify-end">
              <Badge variant="mint" className="w-fit mb-3">{exp.category}</Badge>
              <h3 className="font-heading text-2xl lg:text-3xl text-white mb-2">{exp.title}</h3>
              <p className="font-body text-sm text-white/75 leading-relaxed mb-4 max-w-lg line-clamp-2">
                {exp.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="font-body text-xs text-white/60">{exp.duration}</span>
                  <span className="w-1 h-1 rounded-full bg-white/40" />
                  <span className="font-body text-xs text-white/60">{exp.groupSize}</span>
                </div>
                {exp.priceFrom && (
                  <span className="font-body text-sm font-semibold text-gold-400">
                    {exp.priceFrom}
                  </span>
                )}
              </div>
            </div>

            {/* Hover arrow */}
            <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-gold-400">
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─── Why Choose Us ────────────────────────────────────────────────────────

export function WhyChooseUs() {
  return (
    <Section className="bg-forest-950 text-white overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative">
        <SectionHeader
          eyebrow="Why TerraMove Tours"
          title="A Different Kind of Travel Company"
          subtitle="We are not a booking platform. We are your local Rwanda experts — building journeys with you, not for you."
          centered
          light
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {WHY_US.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Star
            return (
              <div
                key={item.title}
                className="group p-7 rounded-2xl border border-white/10 hover:border-gold-400/40 hover:bg-white/5 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5 group-hover:bg-gold-400/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-heading text-lg text-white mb-2">{item.title}</h3>
                <p className="font-body text-sm text-white/60 leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

// ─── How It Works ─────────────────────────────────────────────────────────

export function HowItWorks() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello TerraMove Tours, I would like to start planning my Rwanda trip. Can you help me?'
  )

  return (
    <Section className="bg-stone-50">
      <SectionHeader
        eyebrow="How It Works"
        title="Your Journey Starts Here"
        subtitle="Four straightforward steps from first contact to first footstep in Rwanda."
        centered
        className="mb-16"
      />

      <div className="relative">
        {/* Connecting line — desktop */}
        <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-forest-100 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-forest-200 via-gold-400/40 to-forest-200" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
          {HOW_IT_WORKS.map((step, index) => (
            <div key={step.step} className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-white border-2 border-forest-100 flex items-center justify-center mb-6 shadow-card relative group-hover:border-gold-400 transition-colors">
                <span className="font-heading text-2xl text-forest-700">{step.step}</span>
                {/* Gold dot indicator */}
                {index < HOW_IT_WORKS.length - 1 && (
                  <div className="lg:hidden absolute -right-5 top-1/2 -translate-y-1/2 w-4 h-px bg-forest-200" />
                )}
              </div>
              <h3 className="font-heading text-lg text-forest-900 mb-3">{step.title}</h3>
              <p className="font-body text-sm text-stone-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-14">
        <Divider className="mb-10 max-w-sm mx-auto" />
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Button variant="gold" size="xl" className="gap-2">
            <MessageCircle className="w-5 h-5" />
            Start Planning Your Trip
          </Button>
        </a>
      </div>
    </Section>
  )
}

// ─── CTA Banner ───────────────────────────────────────────────────────────

export function CTABanner() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello TerraMove Tours, I am ready to explore Rwanda. Please help me plan my journey.'
  )

  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(135deg, #1B5E3B 0%, #2A9D8F 100%)`
      }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
      <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-white/5" />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-gold-400/60" />
      <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-gold-400/40" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold-400 mb-4">
          Ready to Explore Rwanda?
        </span>
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-5 max-w-2xl mx-auto leading-tight">
          Let Us Plan Your Journey From Start to Finish
        </h2>
        <p className="font-body text-base text-white/75 mb-10 max-w-xl mx-auto">
          Reach out via WhatsApp — our team typically responds within an hour during business hours.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="gold" size="xl" className="gap-2 w-full sm:w-auto">
              <MessageCircle className="w-5 h-5" />
              Book Now on WhatsApp
            </Button>
          </a>
          <Link to="/contact">
            <Button variant="outline-white" size="xl" className="w-full sm:w-auto">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
