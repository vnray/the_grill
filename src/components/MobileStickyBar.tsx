import { restaurantInfo } from '../data/content'

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-charcoal-900/95 backdrop-blur-md border-t border-white/10 md:hidden">
      <div className="flex items-center">
        <a
          href={`tel:${restaurantInfo.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-white font-semibold text-sm hover:bg-white/5 transition-colors"
        >
          <span>📞</span>
          Call
        </a>
        <div className="w-px h-6 bg-white/10" />
        <a
          href={`https://wa.me/${restaurantInfo.whatsappNumber}?text=${encodeURIComponent(restaurantInfo.whatsappPrefill)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors"
        >
          <span>💬</span>
          WhatsApp
        </a>
        <div className="w-px h-6 bg-white/10" />
        <a
          href={restaurantInfo.swiggyDineoutLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-amber-brand text-white font-semibold text-sm hover:bg-amber-brand-dark transition-colors"
        >
          <span>📋</span>
          Reserve
        </a>
      </div>
    </div>
  )
}
