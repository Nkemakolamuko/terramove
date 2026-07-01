import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, MessageCircle, Instagram, Facebook, Twitter } from 'lucide-react'
import { NAV_ITEMS } from '@/data'
import { buildWhatsAppUrl } from '@/lib/utils'
import { LOGO_IMAGE } from '@/assets/images'

export function Footer() {
  const year = new Date().getFullYear()

  const whatsappUrl = buildWhatsAppUrl(
    'Hello TerraMove Tours, I would like to inquire about your tours and packages.'
  )

  return (
    <footer className="bg-forest-950 text-white">
      {/* Main footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5">
              <img
                src={LOGO_IMAGE}
                alt="TerraMove Tours"
                className="h-12 w-auto brightness-0 invert"
              />
            </Link>
            <p className="font-body text-sm text-white/65 leading-relaxed mb-6 max-w-xs">
              A trusted local travel partner designing and managing complete Rwanda travel experiences — authentic, seamless, and unforgettable.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Twitter, href: '#', label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-gold-400 hover:text-forest-950 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-white/40 mb-5">
              Navigate
            </h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="font-body text-sm text-white/65 hover:text-gold-400 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-white/40 mb-5">
              Experiences
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Gorilla Trekking', href: '/experiences' },
                { label: 'Waterfalls & Nature', href: '/experiences' },
                { label: 'Kigali City Tour', href: '/experiences' },
                { label: 'Culinary Experience', href: '/experiences' },
                { label: 'Custom Tours', href: '/pricing' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="font-body text-sm text-white/65 hover:text-gold-400 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-white/40 mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-white/65">
                  Kigali, Rwanda
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href="tel:+250798776416"
                  className="font-body text-sm text-white/65 hover:text-gold-400 transition-colors"
                >
                  +250 798 776 416
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href="mailto:info@terramovetours.rw"
                  className="font-body text-sm text-white/65 hover:text-gold-400 transition-colors"
                >
                  info@terramovetours.rw
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-[#25D366] flex-shrink-0" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-white/65 hover:text-[#25D366] transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/40">
            {year} TerraMove Tours. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/40">
            Kigali, Rwanda &nbsp;&middot;&nbsp;{' '}
            <a
              href="https://www.terramovetours.rw"
              className="hover:text-white/60 transition-colors"
            >
              www.terramovetours.rw
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
