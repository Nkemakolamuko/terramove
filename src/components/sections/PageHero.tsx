import { cn } from '@/lib/utils'

interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
  image: string
  className?: string
}

export function PageHero({ eyebrow, title, subtitle, image, className }: PageHeroProps) {
  return (
    <section className={cn('relative h-72 sm:h-96 flex items-end overflow-hidden', className)}>
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/40 to-transparent" />

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full fill-white" preserveAspectRatio="none">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {eyebrow && (
          <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold-400 mb-3">
            {eyebrow}
          </span>
        )}
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl text-white leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-base text-white/75 mt-3 max-w-xl">{subtitle}</p>
        )}
      </div>
    </section>
  )
}
