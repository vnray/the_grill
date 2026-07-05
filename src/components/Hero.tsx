import { motion } from 'framer-motion'
import { restaurantInfo, heroImage } from '../data/content'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Grill food"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/95 via-charcoal-900/70 to-charcoal-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-charcoal-900/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="lg:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-brand/20 border border-amber-brand/30 rounded-full text-amber-brand text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-amber-brand rounded-full animate-pulse" />
              Now Accepting Reservations
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight"
          >
            Fire-Grilled{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-brand to-warm-gold">
              Flavors
            </span>
            ,<br />
            Multi-Cuisine{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-gold to-amber-brand">
              Magic
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0"
          >
            {restaurantInfo.cuisine.join(' • ')} · {restaurantInfo.priceRange}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-3 flex items-center justify-center lg:justify-start gap-2"
          >
            <span className="text-amber-brand text-2xl font-bold">★</span>
            <span className="text-white font-semibold text-lg">{restaurantInfo.rating}</span>
            <span className="text-gray-400">·</span>
            <span className="text-gray-400 text-sm">
              {restaurantInfo.reviewCount.toLocaleString()}+ Google Reviews
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4"
          >
            <a
              href={restaurantInfo.swiggyDineoutLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-amber-brand hover:bg-amber-brand-dark text-white font-bold rounded-full text-base sm:text-lg transition-all duration-200 hover:shadow-xl hover:shadow-amber-brand/40 hover:-translate-y-0.5"
            >
              Reserve a Table
            </a>
            <a
              href="#menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/20 hover:border-amber-brand/50 text-white font-semibold rounded-full text-base sm:text-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              View Menu
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-amber-brand rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}
