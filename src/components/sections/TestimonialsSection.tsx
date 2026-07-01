import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { StarRating, Section, SectionHeader } from '@/components/ui'
import { TESTIMONIALS } from '@/data'
import { cn } from '@/lib/utils'

export function TestimonialsSection() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActive((p) => (p + 1) % TESTIMONIALS.length)

  return (
    <Section className="bg-white overflow-hidden">
      <SectionHeader
        eyebrow="Traveler Stories"
        title="What Our Guests Say"
        centered
        className="mb-14"
      />

      <div className="max-w-4xl mx-auto">
        {/* Main testimonial */}
        <div className="relative bg-stone-50 rounded-3xl p-8 md:p-12 mb-8">
          <Quote className="w-12 h-12 text-forest-100 fill-current absolute top-8 left-8" />

          <div className="relative">
            <StarRating
              rating={TESTIMONIALS[active].rating}
              className="mb-5"
            />

            <blockquote className="font-accent text-xl md:text-2xl text-forest-900 leading-relaxed mb-8 italic">
              "{TESTIMONIALS[active].text}"
            </blockquote>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="font-body font-semibold text-forest-800">
                  {TESTIMONIALS[active].name}
                </div>
                <div className="font-body text-sm text-stone-500">
                  {TESTIMONIALS[active].country}
                </div>
              </div>
              <div className="font-body text-xs text-teal-600 bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100">
                {TESTIMONIALS[active].experience}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          {/* Dot indicators */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={cn(
                  'h-2 rounded-full transition-all duration-300 cursor-pointer',
                  i === active ? 'w-8 bg-forest-700' : 'w-2 bg-stone-300 hover:bg-stone-400'
                )}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          <div className="flex gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-xl border-2 border-forest-100 flex items-center justify-center text-stone-500 hover:border-forest-700 hover:text-forest-700 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-xl bg-forest-700 flex items-center justify-center text-white hover:bg-forest-800 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  )
}
