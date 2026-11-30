import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function Testimonials() {
  const { testimonials } = siteData
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (paused || testimonials.length <= 1) return
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [paused, testimonials.length])

  const current = testimonials[index]

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative bg-[#F5F6F7] py-[clamp(80px,10vw,150px)] text-[#2F4A5E]"
    >
      <div className="mx-auto max-w-[1040px] px-[clamp(20px,5vw,64px)]">
        <Reveal>
          <div className="flex items-center justify-between gap-4">
            <p className="flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
              <span className="h-px w-[34px] bg-[#A8C4D8]" aria-hidden="true" />
              <span>What Homeowners &amp; Builders Say</span>
            </p>
            <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#2F4A5E]/55">
              {paused ? 'Paused' : 'Auto-advancing'}
            </span>
          </div>
        </Reveal>

        <div className="mt-10 min-h-[240px] sm:min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={
                shouldReduceMotion ? { duration: 0.3 } : { duration: 0.55, ease: EASE_OUT }
              }
              className="m-0"
            >
              <p className="font-serif text-[clamp(26px,3.4vw,46px)] font-normal leading-[1.22] tracking-[-0.01em] text-[#2F4A5E]">
                &ldquo;{current.quote}&rdquo;
              </p>
              <footer className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[14px]">
                <span className="font-bold text-[#2F4A5E]">{current.author}</span>
                <span aria-hidden="true" className="text-[#A8C4D8]">
                  ·
                </span>
                <span className="text-[#2F4A5E]/72">{current.detail}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-between border-t border-[#2F4A5E]/15 pt-6">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Testimonial slides">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`View testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 cursor-pointer rounded-full border-0 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E] ${
                  i === index ? 'w-8 bg-[#2F4A5E]' : 'w-2 bg-[#2F4A5E]/25 hover:bg-[#2F4A5E]/50'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#2F4A5E]/20 bg-white text-[#2F4A5E] transition-colors hover:border-[#2F4A5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A5E]"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#2F4A5E]/20 bg-white text-[#2F4A5E] transition-colors hover:border-[#2F4A5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A5E]"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
