import { useState } from 'react'
import { motion } from 'framer-motion'
import { menuItems } from '../data/content'

export default function SignatureDishes() {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set())

  return (
    <section id="menu" className="py-16 sm:py-20 lg:py-24 bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-amber-brand font-semibold text-sm tracking-widest uppercase">Our Menu</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
            Signature Dishes
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            From sizzling grills to aromatic curries — every dish tells a story of flavor
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-charcoal-800 rounded-2xl overflow-hidden border border-white/5 hover:border-amber-brand/20 transition-all duration-300"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                {!loadedImages.has(item.id) && (
                  <div className="absolute inset-0 bg-charcoal-700 animate-pulse" />
                )}
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  onLoad={() => setLoadedImages((prev) => new Set(prev).add(item.id))}
                  className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                    loadedImages.has(item.id) ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-2.5 py-1 bg-amber-brand/90 text-white text-xs font-semibold rounded-full">
                  {item.priceRange}
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white group-hover:text-amber-brand transition-colors">
                  {item.name}
                </h3>
                <p className="text-gray-400 text-sm mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-10 sm:mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-amber-brand/50 hover:bg-amber-brand/10 text-amber-brand font-semibold rounded-full transition-all duration-200"
          >
            View Full Menu
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
