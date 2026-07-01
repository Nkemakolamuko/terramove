import { CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeader, Divider } from '@/components/ui'
import { Button } from '@/components/ui/Button'
import { PRICING_PACKAGES } from '@/data'
import { HERO_IMAGES } from '@/assets/images'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

const FAQ = [
  {
    q: 'Are gorilla permit fees included in the Premium package?',
    a: 'Yes. The Premium package includes one gorilla trekking permit per person. The permit is procured through Rwanda Development Board as part of your booking with us.',
  },
  {
    q: 'What currency do you accept for payment?',
    a: 'We accept payment in USD, RWF, and EUR. Deposits can be arranged via bank transfer or mobile money. Payment details are confirmed at the time of booking.',
  },
  {
    q: 'How far in advance should I book?',
    a: 'For gorilla trekking, we recommend booking at least 3 months in advance as permits sell out quickly. For city and nature tours, 1–2 weeks notice is usually sufficient.',
  },
  {
    q: 'Can I modify a package after booking?',
    a: 'Yes, within reason. We handle itinerary adjustments up to 72 hours before departure at no charge. Changes after that point may incur a small adjustment fee.',
  },
  {
    q: 'Is the Custom package really customizable?',
    a: 'Completely. Send us your wishlist — specific locations, experience types, travel style, group composition — and we build an itinerary around you from scratch.',
  },
]

export default function PricingPage() {
  const customUrl = buildWhatsAppUrl(
    'Hello TerraMove Tours, I would like to request a custom tour plan. Here are my travel details: '
  )

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Travel Packages for Every Journey"
        subtitle="Transparent pricing, no hidden fees, and a custom option for travelers who want something built entirely around them."
        image={HERO_IMAGES.slide2}
      />

      {/* Packages */}
      <Section>
        <SectionHeader
          eyebrow="Our Packages"
          title="Find the Right Fit"
          subtitle="Every package includes professional guide service, private transport, and full TerraMove support. Prices are per person unless specified."
          centered
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {PRICING_PACKAGES.map((pkg) => {
            const whatsappUrl = buildWhatsAppUrl(pkg.whatsappMessage)
            return (
              <div
                key={pkg.id}
                className={cn(
                  'relative rounded-3xl flex flex-col transition-all duration-300',
                  pkg.highlighted
                    ? 'bg-forest-700 text-white shadow-[0_20px_60px_rgba(27,94,59,0.35)] scale-[1.02] z-10'
                    : 'bg-white border border-stone-100 hover:shadow-card-hover hover:-translate-y-1'
                )}
              >
                {/* Popular badge */}
                {pkg.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold-400 text-forest-950 font-body text-xs font-bold px-4 py-1.5 rounded-full shadow-gold whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                <div className="p-7 flex flex-col flex-1">
                  {/* Header */}
                  <div className="mb-6 pb-6 border-b border-current/10">
                    <h3
                      className={cn(
                        'font-heading text-2xl mb-1',
                        pkg.highlighted ? 'text-white' : 'text-forest-900'
                      )}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={cn(
                        'font-body text-xs italic mb-5',
                        pkg.highlighted ? 'text-white/70' : 'text-stone-400'
                      )}
                    >
                      {pkg.tagline}
                    </p>

                    {/* Price */}
                    <div className="flex items-end gap-1">
                      <span
                        className={cn(
                          'font-body text-xs',
                          pkg.highlighted ? 'text-white/60' : 'text-stone-400'
                        )}
                      >
                        {pkg.priceLabel}
                      </span>
                      <span
                        className={cn(
                          'font-heading text-4xl leading-none',
                          pkg.highlighted ? 'text-gold-400' : 'text-forest-700'
                        )}
                      >
                        {pkg.priceFrom}
                      </span>
                    </div>
                    <div
                      className={cn(
                        'font-body text-xs mt-1',
                        pkg.highlighted ? 'text-white/50' : 'text-stone-400'
                      )}
                    >
                      {pkg.duration}
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    className={cn(
                      'font-body text-sm leading-relaxed mb-6',
                      pkg.highlighted ? 'text-white/75' : 'text-stone-500'
                    )}
                  >
                    {pkg.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={cn(
                            'w-4 h-4 flex-shrink-0 mt-0.5',
                            pkg.highlighted ? 'text-gold-400' : 'text-teal-400'
                          )}
                        />
                        <span
                          className={cn(
                            'font-body text-xs leading-relaxed',
                            pkg.highlighted ? 'text-white/75' : 'text-stone-500'
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-auto"
                  >
                    <Button
                      variant={pkg.highlighted ? 'gold' : 'outline'}
                      size="md"
                      className="w-full gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {pkg.ctaLabel}
                    </Button>
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {/* Pricing note */}
        <p className="text-center font-body text-xs text-stone-400 mt-8 max-w-xl mx-auto">
          All prices are indicative and subject to final confirmation based on group size, travel dates, and specific requirements. A detailed quote is provided before any payment is requested.
        </p>
      </Section>

      <Divider className="container mx-auto px-8" />

      {/* FAQ */}
      <Section className="bg-stone-50">
        <SectionHeader
          eyebrow="FAQ"
          title="Common Questions"
          centered
          className="mb-12"
        />
        <div className="max-w-3xl mx-auto space-y-5">
          {FAQ.map((item) => (
            <div
              key={item.q}
              className="bg-white rounded-2xl p-7 shadow-card"
            >
              <h4 className="font-body font-semibold text-forest-900 mb-3 text-sm">{item.q}</h4>
              <p className="font-body text-sm text-stone-500 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="font-body text-sm text-stone-500 mb-6">
            Have a question not answered here?
          </p>
          <a href={customUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="lg" className="gap-2">
              <MessageCircle className="w-4 h-4" />
              Ask Us on WhatsApp
            </Button>
          </a>
        </div>
      </Section>
    </>
  )
}
