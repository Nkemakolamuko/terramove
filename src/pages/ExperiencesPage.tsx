import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Clock, Users, BarChart2, CheckCircle2,
  ChevronDown, ChevronUp, MessageCircle, ArrowRight
} from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeader, Badge } from '@/components/ui'
import { Button } from '@/components/ui/Button'
import { EXPERIENCES } from '@/data'
import { HERO_IMAGES } from '@/assets/images'
import { buildWhatsAppUrl, cn } from '@/lib/utils'
import type { Experience } from '@/types'

const DIFFICULTY_COLOR: Record<string, string> = {
  Easy: 'teal',
  Moderate: 'gold',
  Challenging: 'forest',
}

function ExperienceCard({ experience }: { experience: Experience }) {
  const [expanded, setExpanded] = useState(false)

  const whatsappUrl = buildWhatsAppUrl(
    `Hello TerraMove Tours, I am interested in the "${experience.title}" experience. Could you share more details and available dates?`
  )

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-64 overflow-hidden flex-shrink-0">
        <img
          src={experience.image}
          alt={experience.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 to-transparent" />

        {/* Price tag */}
        {experience.priceFrom && (
          <div className="absolute top-4 right-4 bg-gold-400 text-forest-950 font-body text-xs font-bold px-3 py-1.5 rounded-full">
            {experience.priceFrom}
          </div>
        )}

        {/* Category badge */}
        <div className="absolute bottom-4 left-4">
          <Badge variant={DIFFICULTY_COLOR[experience.difficulty] as any}>
            {experience.difficulty}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-7 flex flex-col flex-1">
        <div className="mb-3">
          <span className="font-body text-xs font-semibold uppercase tracking-wider text-teal-500">
            {experience.category}
          </span>
        </div>
        <h3 className="font-heading text-2xl text-forest-900 mb-1">{experience.title}</h3>
        <p className="font-body text-xs italic text-stone-400 mb-3">{experience.tagline}</p>
        <p className="font-body text-sm text-stone-500 leading-relaxed mb-5">
          {experience.description}
        </p>

        {/* Meta row */}
        <div className="flex flex-wrap gap-4 mb-6 pb-5 border-b border-stone-100">
          <div className="flex items-center gap-1.5 text-stone-500">
            <Clock className="w-4 h-4 text-forest-400" />
            <span className="font-body text-xs">{experience.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 text-stone-500">
            <Users className="w-4 h-4 text-forest-400" />
            <span className="font-body text-xs">{experience.groupSize}</span>
          </div>
          <div className="flex items-center gap-1.5 text-stone-500">
            <BarChart2 className="w-4 h-4 text-forest-400" />
            <span className="font-body text-xs">{experience.difficulty}</span>
          </div>
        </div>

        {/* Expandable details */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 font-body text-sm font-medium text-forest-700 hover:text-forest-900 mb-4 transition-colors cursor-pointer"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-4 h-4" /> Hide details
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" /> View highlights & inclusions
            </>
          )}
        </button>

        {expanded && (
          <div className="mb-5 space-y-5 animate-fade-in">
            <div>
              <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-stone-400 mb-3">
                Highlights
              </h4>
              <ul className="space-y-2">
                {experience.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 flex-shrink-0 mt-0.5" />
                    <span className="font-body text-xs text-stone-500">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-stone-400 mb-3">
                What's Included
              </h4>
              <ul className="space-y-2">
                {experience.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-forest-400 flex-shrink-0 mt-0.5" />
                    <span className="font-body text-xs text-stone-500">{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-stone-50 rounded-xl p-4">
              <p className="font-body text-xs text-stone-500 leading-relaxed">
                {experience.longDescription}
              </p>
            </div>
          </div>
        )}

        {/* CTA — pushed to bottom */}
        <div className="mt-auto">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
            <Button variant="primary" size="md" className="w-full gap-2">
              <MessageCircle className="w-4 h-4" />
              Book This Experience
            </Button>
          </a>
        </div>
      </div>
    </div>
  )
}

export default function ExperiencesPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello TerraMove Tours, I am interested in a custom tour experience. Could you help me plan something tailored to my interests?'
  )

  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Rwanda's Most Extraordinary Journeys"
        subtitle="Expertly guided, thoughtfully designed, and deeply rooted in Rwanda's land and culture."
        image={HERO_IMAGES.slide1}
      />

      <Section>
        <SectionHeader
          eyebrow="All Experiences"
          title="Choose Your Rwanda Adventure"
          subtitle="Each experience is available as a standalone or as part of a custom multi-day itinerary. Mix and match to build your perfect journey."
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXPERIENCES.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </Section>

      {/* Custom banner */}
      <section className="bg-forest-50 border-y border-forest-100 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl text-forest-900 mb-3">
                Want Something Different?
              </h2>
              <p className="font-body text-sm text-stone-500 leading-relaxed max-w-lg">
                These four experiences are our most popular, but Rwanda has far more to offer. Tell us what you are curious about and we will design something entirely unique.
              </p>
            </div>
            <div className="flex flex-col gap-3 flex-shrink-0">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="gold" size="md" className="gap-2 w-full whitespace-nowrap">
                  <MessageCircle className="w-4 h-4" />
                  Request Custom Experience
                </Button>
              </a>
              <Link to="/pricing">
                <Button variant="outline" size="md" className="gap-2 w-full whitespace-nowrap">
                  View Packages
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
