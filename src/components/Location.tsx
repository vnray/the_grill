import { motion } from 'framer-motion'
import { restaurantInfo } from '../data/content'

export default function Location() {
  return (
    <section id="location" className="py-16 sm:py-20 lg:py-24 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-amber-brand font-semibold text-sm tracking-widest uppercase">Location</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
            Find Us Here
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-white/5 h-[300px] sm:h-[400px]"
          >
            <iframe
              src={restaurantInfo.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center space-y-5"
          >
            <div>
              <h3 className="font-heading text-2xl font-bold text-white mb-1">{restaurantInfo.name}</h3>
              <p className="text-gray-400">{restaurantInfo.address}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-amber-brand text-lg mt-0.5">🕐</span>
                <div>
                  <p className="text-white font-semibold">Opening Hours</p>
                  <p className="text-gray-400">{restaurantInfo.hours}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full">
                    Open Now
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-amber-brand text-lg mt-0.5">📞</span>
                <div>
                  <p className="text-white font-semibold">Phone</p>
                  <a href={`tel:${restaurantInfo.phone}`} className="text-gray-400 hover:text-amber-brand transition-colors">
                    {restaurantInfo.phone}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={restaurantInfo.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-brand hover:bg-amber-brand-dark text-white font-semibold rounded-full transition-all duration-200 self-start"
            >
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
