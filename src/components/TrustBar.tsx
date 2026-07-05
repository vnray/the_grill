import { motion } from 'framer-motion'
import { restaurantInfo } from '../data/content'

const trustItems = [
  {
    icon: '⭐',
    label: `${restaurantInfo.rating}★ Google Rating`,
    sub: `${restaurantInfo.reviewCount.toLocaleString()}+ Reviews`,
  },
  {
    icon: '🕐',
    label: '12+ Years Serving',
    sub: 'Gurugram\'s Favorite Grill',
  },
  {
    icon: '🍽️',
    label: 'All You Can Eat',
    sub: 'Veg & Non-Veg Buffets',
  },
  {
    icon: '🍻',
    label: 'Happy Hour Deals',
    sub: 'Limited Time Offers',
  },
]

export default function TrustBar() {
  return (
    <section className="py-8 sm:py-10 bg-charcoal-800 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {trustItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              <span className="text-2xl sm:text-3xl mb-2">{item.icon}</span>
              <span className="text-white font-semibold text-sm sm:text-base">{item.label}</span>
              <span className="text-gray-400 text-xs sm:text-sm mt-0.5">{item.sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
