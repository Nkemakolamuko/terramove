import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, MessageCircle, Map, FileText, Car, Hotel, Plane, Users } from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeader } from '@/components/ui'
import { Button } from '@/components/ui/Button'
import { SERVICES } from '@/data'
import { HERO_IMAGES, ABOUT_IMAGES } from '@/assets/images'
import { buildWhatsAppUrl } from '@/lib/utils'

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Map, FileText, Car, Hotel, Plane, Users,
}

const DETAILED_SERVICES = [
  {
    id: 'tour-packages',
    icon: 'Map',
    title: 'Tour Packages',
    description:
      'Our curated tour packages take the planning burden off you completely. Each package is built around a specific theme — cultural immersion, nature adventure, or city exploration — with every logistical detail handled.',
    items: [
      'Cultural and heritage tours across historical Rwanda',
      'Nature and adventure experiences in national parks',
      'City tours through Kigali and surrounding areas',
      'Multi-day itineraries combining multiple destinations',
    ],
    cta: 'View Packages',
    ctaLink: '/pricing',
  },
  {
    id: 'custom-itineraries',
    icon: 'FileText',
    title: 'Customized Itineraries',
    description:
      'The most popular service we offer — a fully bespoke travel plan designed around your exact interests, timeline, and budget. You tell us what matters most, and we build the rest.',
    items: [
      'One-on-one planning consultation via WhatsApp',
      'Flexible day-by-day itinerary design',
      'Adjustable pacing for relaxed or intensive travel',
      'Budget-tiered options from backpacker to luxury',
    ],
    cta: 'Request a Custom Plan',
    ctaLink: '/contact',
  },
  {
    id: 'transport',
    icon: 'Car',
    title: 'Transport & Logistics',
    description:
      'Comfortable, climate-controlled vehicles with experienced drivers. We handle all ground transport — from your first airport pickup to your final transfer home.',
    items: [
      'Airport pickup and drop-off (Kigali International)',
      'Private vehicle hire for single or multi-day use',
      'Group transport for 2 to 20 passengers',
      'Inter-city transfers to Musanze, Rubavu, Huye, and more',
    ],
    cta: 'Plan Transport',
    ctaLink: '/contact',
  },
  {
    id: 'accommodation',
    icon: 'Hotel',
    title: 'Accommodation Support',
    description:
      'We know Rwanda\'s hospitality landscape well — from budget guesthouses to luxury lodges overlooking the volcanoes. We match accommodation to your tier and preferences so every night is exactly right.',
    items: [
      'Budget, mid-range, and luxury property recommendations',
      'Booking coordination and confirmation',
      'Location matching to your itinerary stops',
      'Special requests handled on your behalf',
    ],
    cta: 'Ask About Hotels',
    ctaLink: '/contact',
  },
  {
    id: 'flights',
    icon: 'Plane',
    title: 'Flight Ticketing Assistance',
    description:
      'Getting to Rwanda and moving between destinations is seamless when we handle it. We assist with finding and booking flights that fit your schedule and budget.',
    items: [
      'International arrival and departure routing',
      'Connecting flight guidance and booking support',
      'RwandAir and regional carrier coordination',
      'Schedule alignment with ground itinerary',
    ],
    cta: 'Get Flight Help',
    ctaLink: '/contact',
  },
  {
    id: 'group-private',
    icon: 'Users',
    title: 'Group & Private Tours',
    description:
      'We run tours for solo travelers, couples, families, and corporate groups with equal attention to detail. Group size does not change our standard — it just adjusts the scale.',
    items: [
      'Solo traveler support and safety-first planning',
      'Family-friendly itineraries for all ages',
      'Corporate team retreats and incentive travel',
      'School and student group coordination',
    ],
    cta: 'Plan a Group Tour',
    ctaLink: '/contact',
  },
]

export default function ServicesPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello TerraMove Tours, I would like to learn more about your services and what is available for my trip.'
  )

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Everything Your Rwanda Journey Needs"
        subtitle="Tour packages, custom itineraries, transport, accommodation, and more — all under one roof."
        image={HERO_IMAGES.slide2}
      />

      {/* Services grid */}
      <Section>
        <SectionHeader
          eyebrow="Full Service Travel"
          title="What We Handle For You"
          subtitle="From first inquiry to safe return home, we manage every element of your Rwanda experience."
          className="mb-16"
        />

        <div className="space-y-10">
          {DETAILED_SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] ?? Map
            const isEven = index % 2 === 0

            return (
              <div
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start p-8 rounded-3xl border border-stone-100 hover:border-forest-100 hover:bg-stone-50/60 transition-all duration-300"
              >
                {/* Icon + title — spans 1 col on lg */}
                <div className="lg:col-span-1 flex flex-row lg:flex-col items-center lg:items-start gap-5 lg:gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-forest-700 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-heading text-xl text-forest-900">{service.title}</h3>
                </div>

                {/* Description */}
                <div className="lg:col-span-2">
                  <p className="font-body text-sm text-stone-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Items list */}
                <div className="lg:col-span-1">
                  <ul className="space-y-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                        <span className="font-body text-xs text-stone-500">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="lg:col-span-1 flex lg:items-end lg:justify-end">
                  <Link to={service.ctaLink}>
                    <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap">
                      {service.cta}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </Section>

      {/* Process banner */}
      <section className="bg-forest-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl text-forest-900 mb-4">
              Not Sure Which Service You Need?
            </h2>
            <p className="font-body text-base text-stone-500 mb-8 leading-relaxed">
              Most travelers just send us a message describing their trip idea. We help figure out the right combination of services from there — no commitment required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="gold" size="lg" className="gap-2 w-full sm:w-auto">
                  <MessageCircle className="w-4 h-4" />
                  Ask Us on WhatsApp
                </Button>
              </a>
              <Link to="/pricing">
                <Button variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
                  See Packages & Pricing
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
