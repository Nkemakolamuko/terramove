import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'
import { NAV_ITEMS } from '@/data'
import { cn, buildWhatsAppUrl } from '@/lib/utils'
import { LOGO_IMAGE } from '@/assets/images'
import { Button } from '@/components/ui/Button'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const isActive = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href)

  const whatsappUrl = buildWhatsAppUrl(
    'Hello TerraMove Tours, I would like to inquire about your tours and packages.'
  )

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-nav py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <img
                src={LOGO_IMAGE}
                alt="TerraMove Tours"
                className="h-10 w-auto"
                onError={(e) => {
                  // Fallback text logo if image fails to load
                  const target = e.currentTarget
                  target.style.display = 'none'
                  const sibling = target.nextElementSibling as HTMLElement
                  if (sibling) sibling.style.display = 'block'
                }}
              />
              <span
                className={cn(
                  'hidden font-heading text-xl font-bold',
                  scrolled ? 'text-forest-700' : 'text-white'
                )}
              >
                TerraMove<span className="text-gold-400"> Tours</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'font-body text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200',
                    isActive(item.href)
                      ? scrolled
                        ? 'text-forest-700 bg-forest-50'
                        : 'text-white bg-white/15'
                      : scrolled
                      ? 'text-stone-600 hover:text-forest-700 hover:bg-forest-50'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+250798776416"
                className={cn(
                  'flex items-center gap-2 font-body text-sm font-medium transition-colors duration-200',
                  scrolled ? 'text-stone-600 hover:text-forest-700' : 'text-white/85 hover:text-white'
                )}
              >
                <Phone className="w-4 h-4" />
                <span>+250 798 776 416</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="gold" size="sm" className="gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Book Now
                </Button>
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                'lg:hidden p-2 rounded-lg transition-colors',
                scrolled
                  ? 'text-stone-700 hover:bg-stone-100'
                  : 'text-white hover:bg-white/10'
              )}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-300',
          mobileOpen ? 'visible' : 'invisible'
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            'absolute inset-0 bg-forest-950/60 backdrop-blur-sm transition-opacity duration-300',
            mobileOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-80 bg-white shadow-2xl transition-transform duration-300 flex flex-col',
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between p-5 border-b border-stone-100">
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <img
                src={LOGO_IMAGE}
                alt="TerraMove Tours"
                className="h-9 w-auto"
              />
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 text-stone-500 hover:text-stone-700 rounded-lg hover:bg-stone-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 p-5 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'flex items-center font-body text-base font-medium px-4 py-3 rounded-xl transition-colors',
                  isActive(item.href)
                    ? 'text-forest-700 bg-forest-50'
                    : 'text-stone-700 hover:text-forest-700 hover:bg-stone-50'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Drawer footer CTAs */}
          <div className="p-5 space-y-3 border-t border-stone-100">
            <a
              href="tel:+250798776416"
              className="flex items-center gap-3 font-body text-sm text-stone-600 py-2"
            >
              <Phone className="w-4 h-4 text-forest-600" />
              +250 798 776 416
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button variant="whatsapp" size="md" className="w-full gap-2">
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </Button>
            </a>
            <Link to="/contact">
              <Button variant="outline" size="md" className="w-full mt-2">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
