import { useState } from 'react'
import { motion } from 'framer-motion'
import { restaurantInfo } from '../data/content'

export default function ReserveContact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hi, I'd like to reserve a table for ${formData.guests} guests on ${formData.date} at ${formData.time}. Name: ${formData.name}, Phone: ${formData.phone}`
    window.open(
      `https://wa.me/${restaurantInfo.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-amber-brand font-semibold text-sm tracking-widest uppercase">Contact</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
            Reserve Your Table
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Book a table, enquire about events, or just say hello
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-charcoal-800 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-brand/50 focus:ring-1 focus:ring-amber-brand/30 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 bg-charcoal-800 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-brand/50 focus:ring-1 focus:ring-amber-brand/30 transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Date</label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-charcoal-800 border border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-brand/50 focus:ring-1 focus:ring-amber-brand/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Time</label>
                  <input
                    type="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-charcoal-800 border border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-brand/50 focus:ring-1 focus:ring-amber-brand/30 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Number of Guests</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-charcoal-800 border border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-brand/50 focus:ring-1 focus:ring-amber-brand/30 transition-all"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                  <option value="10+">10+ (Large Group)</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-amber-brand hover:bg-amber-brand-dark text-white font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-amber-brand/30"
              >
                Send Reservation via WhatsApp
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center space-y-6"
          >
            <div className="bg-charcoal-800 rounded-2xl p-6 border border-white/5">
              <h3 className="font-heading text-xl font-bold text-white mb-4">Quick Contact</h3>
              <div className="space-y-4">
                <a
                  href={`https://wa.me/${restaurantInfo.whatsappNumber}?text=${encodeURIComponent(restaurantInfo.whatsappPrefill)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-green-600/10 border border-green-600/20 rounded-xl hover:bg-green-600/20 transition-colors group"
                >
                  <span className="text-2xl">💬</span>
                  <div>
                    <p className="text-white font-semibold group-hover:text-green-400 transition-colors">WhatsApp</p>
                    <p className="text-gray-400 text-sm">Quick replies, typically within 5 min</p>
                  </div>
                </a>
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="flex items-center gap-3 p-3 bg-amber-brand/10 border border-amber-brand/20 rounded-xl hover:bg-amber-brand/20 transition-colors group"
                >
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="text-white font-semibold group-hover:text-amber-brand transition-colors">Call Us</p>
                    <p className="text-gray-400 text-sm">{restaurantInfo.phone}</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-charcoal-800 rounded-2xl p-6 border border-white/5">
              <h3 className="font-heading text-xl font-bold text-white mb-3">Event Enquiry</h3>
              <p className="text-gray-400 text-sm mb-4">
                Planning a birthday, get-together, or celebration? Send us a message and we'll help you plan the perfect evening.
              </p>
              <a
                href={`https://wa.me/${restaurantInfo.whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to enquire about event booking for a celebration.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-amber-brand/50 hover:bg-amber-brand/10 text-amber-brand font-semibold rounded-full transition-all text-sm"
              >
                Enquire for Event Booking
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
