import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '@/lib/utils'

export function WhatsAppFAB() {
  const url = buildWhatsAppUrl(
    'Hello TerraMove Tours, I would like to learn more about your Rwanda tours and packages.'
  )

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_4px_20px_rgba(37,211,102,0.45)] hover:shadow-[0_8px_32px_rgba(37,211,102,0.55)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
    >
      <MessageCircle className="w-6 h-6 fill-white stroke-none" />
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
      {/* Tooltip */}
      <span className="absolute right-16 bg-forest-950 text-white text-xs font-body font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
        Chat with us
      </span>
    </a>
  )
}
