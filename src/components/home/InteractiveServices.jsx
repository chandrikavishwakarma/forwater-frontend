import { useState, useId } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function InteractiveServices() {
  const { services } = siteData
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileOpenIndex, setMobileOpenIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const filterId = useId().replace(/:/g, '')

  const activeService = services[activeIndex] || services[0]

  return (
    <section className="relative bg-[#E6DCD3] py-[clamp(80px,10vw,150px)] text-[#2F4A5E]">
      {/* Hidden SVG filter for liquid ripple cross-fade */}
      {!shouldReduceMotion && (
        <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
          <defs>
            <filter id={`liquid-${filterId}`}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.025"
                numOctaves="2"
                seed="5"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="24"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <Reveal className="mb-14 max-w-2xl lg:mb-16">
          <p className="mb-5 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
            <span className="h-px w-[34px] bg-[#2F4A5E]/40" aria-hidden="true" />
            <span>What we do</span>
          </p>
          <h2 className="max-w-[16ch] font-serif text-[clamp(32px,4vw,54px)] font-normal leading-[1.08] tracking-[-0.01em] text-[#2F4A5E]">
            Everything between the aquifer and your tap.
          </h2>
        </Reveal>

        {/* Desktop Split: Numbered List (Left) + Sticky Image (Right) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Big numbered list without boxes or icon cards */}
          <div
            className="border-t border-[#2F4A5E]/15 lg:col-span-6"
            role="tablist"
            aria-label="ForWater services"
          >
            {services.map((service, idx) => {
              const isActive = idx === activeIndex
              const num = String(idx + 1).padStart(2, '0')

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`border-b border-[#2F4A5E]/15 py-6 transition-all duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-40 hover:opacity-75'
                  }`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className={`flex w-full cursor-pointer items-baseline gap-5 border-0 bg-transparent p-0 text-left transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E] ${
                      isActive && !shouldReduceMotion ? 'translate-x-3' : 'translate-x-0'
                    }`}
                  >
                    <span
                      className={`font-serif text-[20px] font-normal transition-colors duration-300 ${
                        isActive ? 'text-[#2B6285]' : 'text-[#2F4A5E]'
                      }`}
                    >
                      {num}
                    </span>
                    <span
                      className={`font-serif text-[clamp(28px,2.8vw,40px)] font-normal leading-[1.1] tracking-[-0.01em] transition-colors duration-300 ${
                        isActive ? 'text-[#2B6285]' : 'text-[#2F4A5E]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0.2 }
                            : { duration: 0.35, ease: EASE_OUT }
                        }
                        className={`overflow-hidden ${!shouldReduceMotion ? 'pl-13' : 'pl-10'}`}
                      >
                        <p className="mt-3 max-w-[46ch] font-sans text-[16px] leading-[1.65] text-[#2F4A5E]/85">
                          {service.short}
                        </p>
                        <Link
                          to={service.href}
                          className="group mt-4 inline-flex items-center gap-2 font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2F4A5E] no-underline transition-colors hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                        >
                          <span className="border-b border-[#2B6285]/60 pb-0.5">Learn more</span>
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right: Large sticky rounded-3xl image with ripple/liquid cross-fade */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/12 bg-[#F5F6F7] shadow-[0_24px_60px_rgba(47,74,94,0.12)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 1.07,
                          filter: `url(#liquid-${filterId}) blur(2px)`,
                        }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    filter: 'none',
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 1.03,
                          filter: `url(#liquid-${filterId})`,
                        }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.25 }
                      : { duration: 0.6, ease: EASE_OUT }
                  }
                  className="absolute inset-0 will-change-transform"
                >
                  <img
                    src={activeService.image}
                    alt={activeService.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Soft expanding ripple on transition */}
              {!shouldReduceMotion && (
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={`ripple-${activeService.id}`}
                    aria-hidden="true"
                    initial={{ scale: 0.25, opacity: 0.45 }}
                    animate={{ scale: 1.65, opacity: 0 }}
                    transition={{ duration: 0.9, ease: EASE_OUT }}
                    className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#A8C4D8]/70 bg-[#A8C4D8]/15 blur-[2px]"
                  />
                </AnimatePresence>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#2F4A5E]/65 via-[#2F4A5E]/15 to-transparent"
              />
              <div className="pointer-events-none absolute bottom-6 left-7 right-7 text-[#F5F6F7]">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A8C4D8]">
                  {String(activeIndex + 1).padStart(2, '0')} / 0{services.length}
                </span>
                <p className="mt-1 font-serif text-[26px] leading-tight">
                  {activeService.title}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Accordion (< lg) */}
        <div className="border-t border-[#2F4A5E]/15 lg:hidden">
          {services.map((service, idx) => {
            const isOpen = mobileOpenIndex === idx
            const num = String(idx + 1).padStart(2, '0')

            return (
              <div
                key={service.id}
                className={`border-b border-[#2F4A5E]/15 py-5 transition-opacity duration-300 ${
                  isOpen ? 'opacity-100' : 'opacity-45'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setMobileOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-serif text-[18px] ${
                        isOpen ? 'text-[#2B6285]' : 'text-[#2F4A5E]'
                      }`}
                    >
                      {num}
                    </span>
                    <span
                      className={`font-serif text-[clamp(24px,6vw,32px)] leading-[1.12] ${
                        isOpen ? 'text-[#2B6285]' : 'text-[#2F4A5E]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className={`shrink-0 text-[#2F4A5E] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.2 }
                          : { duration: 0.35, ease: EASE_OUT }
                      }
                      className="overflow-hidden"
                    >
                      <div className="pt-4">
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/12 bg-[#F5F6F7]">
                          <img
                            src={service.image}
                            alt={service.alt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                        <p className="mt-4 font-sans text-[15.5px] leading-[1.65] text-[#2F4A5E]/85">
                          {service.short}
                        </p>
                        <Link
                          to={service.href}
                          className="mt-3.5 inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2F4A5E] no-underline"
                        >
                          <span className="border-b border-[#5A8CAF]/60 pb-0.5">Learn more</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
