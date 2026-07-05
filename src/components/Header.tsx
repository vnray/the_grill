import { motion } from 'framer-motion'
import { restaurantInfo } from '../data/content'

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-charcoal-900/90 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#" className="flex items-center gap-2">
            <span className="text-2xl sm:text-3xl">🔥</span>
            <div>
              <h1 className="font-heading text-lg sm:text-xl font-bold text-white leading-tight">
                The Grills
              </h1>
              <p className="text-[10px] sm:text-xs text-amber-brand tracking-widest uppercase">
                Food Junction
              </p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {['Menu', 'Buffet', 'Gallery', 'Events', 'Reviews', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-300 hover:text-amber-brand transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            href={restaurantInfo.swiggyDineoutLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 bg-amber-brand hover:bg-amber-brand-dark text-white text-sm font-semibold rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-amber-brand/30"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </motion.header>
  )
}
