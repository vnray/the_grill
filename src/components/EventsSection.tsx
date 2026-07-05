import { motion } from 'framer-motion'

export default function EventsSection() {
  return (
    <section id="events" className="py-16 sm:py-20 lg:py-24 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-amber-brand font-semibold text-sm tracking-widest uppercase">Events</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
            Celebrations & Events
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Birthdays, get-togethers, small celebrations — let us host your special moments
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=700&q=80"
                alt="Party event"
                className="w-full h-64 sm:h-80 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Planning an event? <span className="text-amber-brand">We've got you covered.</span>
            </h3>
            <p className="text-gray-300 leading-relaxed">
              From intimate birthday dinners to lively get-togethers, our banquet-style setup
              can accommodate your group with customized menus and dedicated service.
            </p>
            <ul className="space-y-3">
              {[
                'Private dining area for groups up to 40 people',
                'Customizable menu — veg & non-veg options',
                'Decor and setup assistance available',
                'Dedicated event coordinator',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-gray-300">
                  <span className="text-amber-brand text-lg">✦</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-brand hover:bg-amber-brand-dark text-white font-semibold rounded-full transition-all duration-200 mt-3"
            >
              Enquire for Event Booking
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
