import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { testimonials as staticTestimonials } from '../data/content'
import type { Testimonial } from '../data/content'

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)
  const [expanded, setExpanded] = useState(false)

  const reviews: Testimonial[] = staticTestimonials

  const goTo = useCallback((index: number) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
    setExpanded(false)
  }, [current])

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % reviews.length)
    setExpanded(false)
  }, [reviews.length])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length)
    setExpanded(false)
  }, [reviews.length])

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  }

  if (reviews.length === 0) return null

  const review = reviews[current]
  const isLongText = review.text.length > 120

  return (
    <section id="reviews" className="py-12 sm:py-16 bg-charcoal-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10"
        >
          <span className="text-amber-brand font-semibold text-sm tracking-widest uppercase">Reviews</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-1">
            What Our Guests Say
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Main Card */}
          <div className="overflow-hidden rounded-xl bg-charcoal-800 border border-white/5">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              {/* User Info Header */}
              <div className="px-4 pt-4 sm:px-5 sm:pt-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={review.photo}
                      alt={review.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-white font-semibold text-sm">{review.name}</p>
                      <p className="text-gray-500 text-[11px]">{review.timeAgo}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {review.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-white/5 border border-white/10 text-gray-300 text-[10px] rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stars + Price */}
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-sm ${i < review.rating ? 'text-amber-brand' : 'text-gray-600'}`}
                    >
                      ★
                    </span>
                  ))}
                  {review.priceRange && (
                    <span className="text-gray-500 text-[11px] ml-1.5">· {review.priceRange}</span>
                  )}
                </div>

                {/* Review Text — 3 line clamp with read more */}
                <div>
                  <p
                    className={`text-gray-200 text-sm leading-relaxed ${
                      !expanded && isLongText ? 'line-clamp-3' : ''
                    }`}
                  >
                    {review.text}
                  </p>
                  {isLongText && (
                    <div className="text-right mt-0.5">
                      <button
                        onClick={() => setExpanded(!expanded)}
                        className="text-amber-brand text-xs font-medium hover:text-amber-brand-light transition-colors"
                      >
                        {expanded ? 'Show less' : 'Read more'}
                      </button>
                    </div>
                  )}
                </div>

                {/* Owner Reply */}
                {review.ownerReply && (
                  <div className="mt-2 pl-2.5 border-l-2 border-amber-brand/40 bg-charcoal-700/50 p-2 rounded-r-lg">
                    <p className="text-amber-brand/[0.8] text-[10px] font-semibold uppercase tracking-wider mb-0.5">
                      Owner Response
                    </p>
                    <p className="text-gray-400 text-xs">{review.ownerReply}</p>
                  </div>
                )}

                {/* Like Count */}
                <div className="flex items-center gap-1 mt-2 text-gray-500 text-xs">
                  <span>🙏</span>
                  <span>{review.likes}</span>
                </div>
              </div>

              {/* Photos — Horizontal Scroll */}
              {review.reviewPhotos.length > 0 && (
                <div className="mt-3 border-t border-white/5 pt-3 px-4 sm:px-5 pb-4 sm:pb-5">
                  <p className="text-gray-500 text-[10px] mb-2.5">
                    {review.reviewPhotos.length} photo{review.reviewPhotos.length > 1 ? 's' : ''} in review by {review.name}
                  </p>
                  <div
                    className="flex gap-2 overflow-x-auto pb-1"
                    style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,107,53,0.3) transparent' }}
                  >
                    {review.reviewPhotos.map((photo, idx) => (
                      <div
                        key={idx}
                        className="flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden bg-charcoal-700"
                      >
                        <img
                          src={photo}
                          alt={`Photo ${idx + 1} in review by ${review.name}`}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Navigation Arrows + Dots */}
          {reviews.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-5">
              <button
                onClick={prev}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors text-sm"
              >
                ←
              </button>
              <div className="flex items-center gap-2">
                {reviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === current ? 'bg-amber-brand w-5' : 'bg-gray-600 hover:bg-gray-500 w-2'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors text-sm"
              >
                →
              </button>
            </div>
          )}

          <div className="text-center mt-5">
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-amber-brand text-xs transition-colors"
            >
              View all 2,292+ Google Reviews →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
