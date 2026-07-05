import { useState } from 'react'
import { motion } from 'framer-motion'
import { buffetOptions } from '../data/content'

export default function BuffetSection() {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set())

  return (
    <section id="buffet" className="py-16 sm:py-20 lg:py-24 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-amber-brand font-semibold text-sm tracking-widest uppercase">Buffet</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
            All You Can Eat
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Unlimited feasts for every appetite — vegetarian and non-vegetarian
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {buffetOptions.map((option, index) => (
            <motion.div
              key={option.type}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-charcoal-900 rounded-2xl overflow-hidden border border-white/5 hover:border-amber-brand/20 transition-all duration-300"
            >
              <div className="relative h-48 sm:h-56">
                {!loadedImages.has(option.type) && (
                  <div className="absolute inset-0 bg-charcoal-700 animate-pulse" />
                )}
                <img
                  src={option.image}
                  alt={option.type}
                  loading="lazy"
                  onLoad={() => setLoadedImages((prev) => new Set(prev).add(option.type))}
                  className={`w-full h-full object-cover ${
                    loadedImages.has(option.type) ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 bg-amber-brand text-white text-sm font-bold rounded-full">
                    {option.price}
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-heading text-2xl font-bold text-white mb-3">{option.type}</h3>
                <ul className="space-y-2 mb-4">
                  {option.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-300 text-sm">
                      <span className="text-amber-brand mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-gray-400 text-sm italic mb-5">{option.bestFor}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-brand hover:bg-amber-brand-dark text-white font-semibold rounded-full text-sm transition-all duration-200"
                >
                  Book Buffet for Your Group
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
