import { motion } from 'framer-motion'
import { restaurantInfo } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🔥</span>
              <div>
                <h3 className="font-heading text-lg font-bold text-white">The Grills</h3>
                <p className="text-[10px] text-amber-brand tracking-widest uppercase">Food Junction</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {restaurantInfo.address}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-heading text-white font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Menu', href: '#menu' },
                { label: 'Buffet', href: '#buffet' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Events', href: '#events' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-amber-brand text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-heading text-white font-bold text-lg mb-4">Hours</h4>
            <p className="text-gray-400 text-sm">{restaurantInfo.hours}</p>
            <span className="inline-block mt-2 px-2.5 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full">
              Open Now
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-heading text-white font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-3 mb-4">
              <a
                href={restaurantInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-amber-brand/20 rounded-full text-white hover:text-amber-brand transition-all"
              >
                <span className="text-lg">📸</span>
              </a>
              <a
                href={restaurantInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-amber-brand/20 rounded-full text-white hover:text-amber-brand transition-all"
              >
                <span className="text-lg">👍</span>
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              <a href={`tel:${restaurantInfo.phone}`} className="hover:text-amber-brand transition-colors">
                {restaurantInfo.phone}
              </a>
            </p>
          </motion.div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 text-center">
          <p className="text-gray-500 text-xs sm:text-sm">
            © {new Date().getFullYear()} {restaurantInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
