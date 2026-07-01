import * as React from 'react'
import { cn } from '@/lib/utils'

// ─── Section Header ────────────────────────────────────────────────────────

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = false,
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        centered && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            'inline-block font-body text-xs font-semibold uppercase tracking-[0.2em] mb-3',
            light ? 'text-gold-400' : 'text-teal-400'
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'font-heading text-3xl md:text-4xl lg:text-5xl leading-tight mb-4',
          light ? 'text-white' : 'text-forest-900'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'font-body text-base md:text-lg leading-relaxed',
            light ? 'text-white/75' : 'text-stone-500'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────

interface BadgeProps {
  children: React.ReactNode
  variant?: 'forest' | 'gold' | 'teal' | 'mint'
  className?: string
}

export function Badge({ children, variant = 'forest', className }: BadgeProps) {
  const variants = {
    forest: 'bg-forest-50 text-forest-700 border border-forest-200',
    gold: 'bg-gold-50 text-gold-700 border border-gold-200',
    teal: 'bg-teal-50 text-teal-600 border border-teal-200',
    mint: 'bg-mint-100 text-forest-700 border border-mint-200',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-body text-xs font-medium px-3 py-1 rounded-full',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

// ─── Divider ──────────────────────────────────────────────────────────────

interface DividerProps {
  className?: string
  gold?: boolean
}

export function Divider({ className, gold }: DividerProps) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      <div className={cn('h-px flex-1', gold ? 'bg-gold-400/30' : 'bg-forest-100')} />
      <div
        className={cn(
          'w-1.5 h-1.5 rotate-45',
          gold ? 'bg-gold-400' : 'bg-forest-300'
        )}
      />
      <div className={cn('h-px flex-1', gold ? 'bg-gold-400/30' : 'bg-forest-100')} />
    </div>
  )
}

// ─── Star Rating ──────────────────────────────────────────────────────────

interface StarRatingProps {
  rating: number
  max?: number
  className?: string
}

export function StarRating({ rating, max = 5, className }: StarRatingProps) {
  return (
    <div className={cn('flex gap-0.5', className)}>
      {Array.from({ length: max }).map((_, i) => (
        <svg
          key={i}
          className={cn(
            'w-4 h-4',
            i < rating ? 'text-gold-400 fill-current' : 'text-stone-300 fill-current'
          )}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

// ─── Section Wrapper ──────────────────────────────────────────────────────

interface SectionProps {
  children: React.ReactNode
  id?: string
  className?: string
  containerClassName?: string
}

export function Section({ children, id, className, containerClassName }: SectionProps) {
  return (
    <section id={id} className={cn('py-20 lg:py-28', className)}>
      <div className={cn('container mx-auto px-4 sm:px-6 lg:px-8', containerClassName)}>
        {children}
      </div>
    </section>
  )
}
