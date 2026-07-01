import { CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeader, Divider } from '@/components/ui'
import { Button } from '@/components/ui/Button'
import { ABOUT_IMAGES, HERO_IMAGES } from '@/assets/images'
import { STATS, WHY_US } from '@/data'
import { buildWhatsAppUrl } from '@/lib/utils'
import { Map, Sliders, ShieldCheck, Truck, Star, HeartHandshake } from 'lucide-react'

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  MapPin: Map, Sliders, ShieldCheck, Truck, Star, HeartHandshake,
}

const VALUES = [
  {
    title: 'Authenticity',
    description:
      'We do not manufacture experiences. We connect you to Rwanda as it actually is — its landscapes, its people, its story.',
  },
  {
    title: 'Respect',
    description:
      'For the environment, for local communities, for gorilla habitats. Responsible tourism is not a marketing term for us — it guides every decision.',
  },
  {
    title: 'Personalization',
    description:
      'No two travelers are the same. Every itinerary we build is shaped around the specific person making the journey.',
  },
  {
    title: 'Transparency',
    description:
      'Clear pricing, honest communication, and no surprises. You always know exactly what you are getting.',
  },
]

export default function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello TerraMove Tours, I would like to learn more about your team and how you work.'
  )

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Who We Are"
        subtitle="A Rwanda-based team building genuine travel experiences for visitors who want more than a checklist."
        image={ABOUT_IMAGES.landscape}
      />

      {/* Mission section */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src={ABOUT_IMAGES.teamPhoto}
                alt="TerraMove Tours team"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-5 -right-5 sm:bottom-6 sm:right-6 bg-white rounded-2xl shadow-card-hover p-5 flex flex-col items-center min-w-[130px]">
              <span className="font-heading text-3xl text-forest-700">500+</span>
              <span className="font-body text-xs text-stone-500 text-center mt-1">Travelers Served</span>
            </div>
            {/* Decorative bar */}
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-gold-400/20 -z-10" />
          </div>

          {/* Content */}
          <div>
            <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-teal-400 mb-4">
              Our Mission
            </span>
            <h2 className="font-heading text-3xl md:text-4xl text-forest-900 leading-tight mb-6">
              Rwanda Travel, Designed With Care
            </h2>
            <p className="font-body text-base text-stone-500 leading-relaxed mb-5">
              TerraMove Tours is a Rwanda-based tourism and hospitality company focused on
              delivering authentic, well-organized travel experiences. Our mission is to help
              travelers explore Rwanda through carefully designed itineraries that combine
              nature, culture, and comfort.
            </p>
            <p className="font-body text-base text-stone-500 leading-relaxed mb-8">
              We go beyond standard tours by offering personalized services tailored to each
              client's interests, schedule, and budget. We serve both international visitors
              and local travelers looking to discover Rwanda in a meaningful way.
            </p>

            <div className="space-y-3 mb-8">
              {[
                'Local expertise and boots-on-the-ground knowledge',
                'Curated experiences across all of Rwanda',
                'Serving international visitors and local explorers alike',
                'End-to-end trip management — no detail overlooked',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span className="font-body text-sm text-stone-600">{point}</span>
                </div>
              ))}
            </div>

            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="lg" className="gap-2">
                <MessageCircle className="w-4 h-4" />
                Get in Touch
              </Button>
            </a>
          </div>
        </div>
      </Section>

      {/* Stats */}
      <section className="bg-forest-700 py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/20 text-center">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-4">
                <div className="font-heading text-4xl text-gold-400 mb-1">{stat.value}</div>
                <div className="font-body text-xs text-white/70 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <Section className="bg-stone-50">
        <SectionHeader
          eyebrow="What Drives Us"
          title="Our Core Values"
          subtitle="These are not aspirations — they are how we operate on every single tour."
          centered
          className="mb-14"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {VALUES.map((value, i) => (
            <div
              key={value.title}
              className="bg-white rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-heading text-4xl text-forest-100">0{i + 1}</span>
                <h3 className="font-heading text-xl text-forest-900">{value.title}</h3>
              </div>
              <p className="font-body text-sm text-stone-500 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why Us grid */}
      <Section>
        <SectionHeader
          eyebrow="Why Choose TerraMove"
          title="The TerraMove Difference"
          centered
          className="mb-14"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US.map((item) => {
            const Icon = ICONS[item.icon] ?? Star
            return (
              <div key={item.title} className="flex gap-4 p-6 rounded-2xl border border-stone-100 hover:border-forest-200 hover:bg-forest-50/50 transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-forest-600" />
                </div>
                <div>
                  <h4 className="font-body font-semibold text-forest-900 mb-1">{item.title}</h4>
                  <p className="font-body text-sm text-stone-500 leading-relaxed">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-forest-950 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Divider gold className="mb-10 max-w-xs mx-auto" />
          <h2 className="font-heading text-3xl md:text-4xl text-white mb-5">
            Ready to See Rwanda With Us?
          </h2>
          <p className="font-body text-base text-white/65 mb-8 max-w-md mx-auto">
            Start a conversation — no commitment, no pressure. Just tell us what you are dreaming of.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="lg" className="gap-2 w-full sm:w-auto">
                <MessageCircle className="w-4 h-4" />
                Message Us on WhatsApp
              </Button>
            </a>
            <Link to="/experiences">
              <Button variant="outline-white" size="lg" className="gap-2 w-full sm:w-auto">
                Browse Experiences
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
