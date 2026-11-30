import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useInViewport } from '../../lib/useInViewport.js'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]
const IN_VIEW_VIEWPORT = { once: true, amount: 0.15, margin: '-50px' }

const IMAGE_POSITIONS = {
  'well-drilling': 'object-center',
  'pump-systems': 'object-[45%_45%]',
  hydrofracturing: 'object-[55%_55%]',
  'testing-filtration': 'object-center',
  emergency: 'object-[68%_30%]',
}

const HEADING_LINES = ['Everything between the', 'aquifer and your tap.']

export default function InteractiveServices() {
  const { services } = siteData
  const [activeIndex, setActiveIndex] = useState(0)
  const [prevIndex, setPrevIndex] = useState(null)
  const [rippleOrigin, setRippleOrigin] = useState({ x: 50, y: 50 })
  const [mobileOpenIndex, setMobileOpenIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  const sectionRef = useRef(null)
  const panelRef = useRef(null)
  const itemRefs = useRef([])
  const loadedImagesRef = useRef(new Set())
  const pendingIdxRef = useRef(null)

  // Preload all 5 service images when section approaches the viewport
  const isNearViewport = useInView(sectionRef, { once: true, margin: '400px 0px' })
  const isSectionVisible = useInViewport(sectionRef, '100px 0px')

  const preloadImage = (src) => {
    if (!src || typeof window === 'undefined') return Promise.resolve()
    if (loadedImagesRef.current.has(src)) return Promise.resolve()

    return new Promise((resolve) => {
      const img = new window.Image()
      img.onload = () => {
        loadedImagesRef.current.add(src)
        resolve()
      }
      img.onerror = () => resolve()
      img.src = src
      if (img.complete) {
        loadedImagesRef.current.add(src)
        resolve()
      }
    })
  }

  useEffect(() => {
    if (!isNearViewport) return
    services.forEach((service) => {
      preloadImage(service.image)
    })
  }, [isNearViewport, services])

  const computeOrigin = (pointerEvent) => {
    if (!pointerEvent || !panelRef.current || typeof pointerEvent.clientX !== 'number') {
      return { x: 50, y: 50 }
    }
    const rect = panelRef.current.getBoundingClientRect()
    if (!rect.width || !rect.height) return { x: 50, y: 50 }
    const x = Math.min(88, Math.max(12, ((pointerEvent.clientX - rect.left) / rect.width) * 100))
    const y = Math.min(88, Math.max(12, ((pointerEvent.clientY - rect.top) / rect.height) * 100))
    return { x: Math.round(x), y: Math.round(y) }
  }

  const activateService = (nextIndex, pointerEvent = null) => {
    if (nextIndex === activeIndex) return
    const targetService = services[nextIndex]
    if (!targetService) return

    const origin = computeOrigin(pointerEvent)
    pendingIdxRef.current = nextIndex

    if (loadedImagesRef.current.has(targetService.image)) {
      setRippleOrigin(origin)
      setPrevIndex(activeIndex)
      setActiveIndex(nextIndex)
      return
    }

    // Keep previous image visible until the incoming image has loaded
    preloadImage(targetService.image).then(() => {
      if (pendingIdxRef.current === nextIndex) {
        setRippleOrigin(origin)
        setPrevIndex(activeIndex)
        setActiveIndex(nextIndex)
      }
    })
  }

  const handleRowKeyDown = (e, idx) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      activateService(idx)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = (idx + 1) % services.length
      itemRefs.current[next]?.focus()
      activateService(next)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = (idx - 1 + services.length) % services.length
      itemRefs.current[prev]?.focus()
      activateService(prev)
    }
  }

  const activeService = services[activeIndex] || services[0]
  const previousService = prevIndex !== null ? services[prevIndex] : null
  const activeObjectPos = IMAGE_POSITIONS[activeService.id] || 'object-center'
  const prevObjectPos = previousService
    ? IMAGE_POSITIONS[previousService.id] || 'object-center'
    : 'object-center'
  const progressRatio = (activeIndex + 1) / services.length

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#E6DCD3] py-[clamp(80px,10vw,150px)] text-[#2F4A5E]"
    >
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        {/* Top Row: Eyebrow + Large Heading spanning columns 1-7 on desktop */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW_VIEWPORT}
          className="mb-12 grid grid-cols-1 lg:mb-16 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="mb-5 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
              <motion.span
                aria-hidden="true"
                variants={
                  shouldReduceMotion
                    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                    : { hidden: { scaleX: 0 }, visible: { scaleX: 1 } }
                }
                transition={
                  shouldReduceMotion ? { duration: 0.35 } : { duration: 0.55, ease: EASE_OUT }
                }
                className="h-px w-[34px] origin-left bg-[#2F4A5E]/40"
              />
              <motion.span
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.35 }
                    : { duration: 0.55, delay: 0.08, ease: EASE_OUT }
                }
              >
                What we do
              </motion.span>
            </p>

            <h2 className="max-w-[17ch] font-serif text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#2F4A5E]">
              {HEADING_LINES.map((line, lIdx) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    variants={
                      shouldReduceMotion
                        ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                        : { hidden: { y: '105%' }, visible: { y: '0%' } }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.4 }
                        : { duration: 0.75, delay: 0.1 + lIdx * 0.12, ease: EASE_OUT }
                    }
                    className="block will-change-transform"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>
        </motion.div>

        {/* Desktop Split: Left Service List (cols 1-5) + Right Sticky Image Panel (cols 6-12) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-14">
          {/* Left (Columns 1-5): Vertical progress track + Numbered Service List */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW_VIEWPORT}
            className="relative pl-6 lg:col-span-5"
          >
            {/* Thin vertical progress line beside the list */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#2F4A5E]/15"
            >
              <motion.div
                initial={false}
                animate={{ scaleY: progressRatio }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT }
                }
                className="h-full w-full origin-top bg-[#2B6285]"
              />
            </div>

            <div className="border-t border-[#2F4A5E]/15">
              {services.map((service, idx) => {
                const isActive = idx === activeIndex
                const num = String(idx + 1).padStart(2, '0')

                return (
                  <motion.div
                    key={service.id}
                    variants={
                      shouldReduceMotion
                        ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                        : { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.35 }
                        : { duration: 0.6, delay: idx * 0.1, ease: EASE_OUT }
                    }
                    onMouseEnter={(e) => {
                      preloadImage(service.image)
                      activateService(idx, e)
                    }}
                    className="border-b border-[#2F4A5E]/15 py-6"
                  >
                    <button
                      ref={(el) => {
                        itemRefs.current[idx] = el
                      }}
                      type="button"
                      aria-current={isActive ? 'true' : undefined}
                      aria-expanded={isActive}
                      onClick={(e) => activateService(idx, e)}
                      onFocus={() => activateService(idx)}
                      onKeyDown={(e) => handleRowKeyDown(e, idx)}
                      className={`flex w-full cursor-pointer items-baseline gap-4 border-0 bg-transparent p-0 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E] ${
                        isActive
                          ? `${!shouldReduceMotion ? 'translate-x-3' : 'translate-x-0'} opacity-100`
                          : 'translate-x-0 opacity-75 hover:opacity-95'
                      }`}
                    >
                      <span
                        className={`shrink-0 font-serif text-[18px] font-normal transition-colors duration-300 ${
                          isActive ? 'text-[#2B6285]' : 'text-[#2F4A5E]'
                        }`}
                      >
                        {num}
                      </span>
                      <span
                        className={`font-serif text-[clamp(1.5rem,2.4vw,2.25rem)] font-normal leading-[1.15] tracking-[-0.01em] transition-colors duration-300 ${
                          isActive ? 'text-[#2B6285]' : 'text-[#2F4A5E]'
                        }`}
                      >
                        {service.title}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0.2 }
                              : { duration: 0.45, ease: EASE_OUT }
                          }
                          className={`overflow-hidden ${!shouldReduceMotion ? 'pl-11' : 'pl-8'}`}
                        >
                          <p className="mt-3 max-w-[44ch] font-sans text-[16px] leading-[1.65] text-[#2F4A5E]/90">
                            {service.short}
                          </p>
                          <Link
                            to={service.href}
                            className="group mt-4 inline-flex items-center gap-2 font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2F4A5E] no-underline transition-colors hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                          >
                            <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2B6285] after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100">
                              Learn more
                            </span>
                            <ArrowRight
                              size={15}
                              aria-hidden="true"
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Right (Columns 6-12): Large sticky 4/5 image panel (sharp square corners, no border) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW_VIEWPORT}
            className="lg:sticky lg:top-[120px] lg:col-span-7"
          >
            <div
              ref={panelRef}
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#D9CFC5]"
            >
              {/* Initial scroll reveal curtain (left to right, 1.2s) */}
              <motion.div
                variants={
                  shouldReduceMotion
                    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                    : {
                        hidden: { clipPath: 'inset(0 100% 0 0)' },
                        visible: { clipPath: 'inset(0 0% 0 0)' },
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.4 }
                    : { duration: 1.2, ease: EASE_OUT }
                }
                className="relative h-full w-full overflow-hidden"
              >
                {/* Previous image stays underneath until the new one completes */}
                {previousService && previousService.id !== activeService.id && (
                  <img
                    src={previousService.image}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    className={`pointer-events-none absolute inset-0 z-0 h-full w-full object-cover ${prevObjectPos}`}
                  />
                )}

                {/* Incoming image with separate circular-ripple clip-path wrapper and inner scale element */}
                {previousService === null ? (
                  <motion.img
                    src={activeService.image}
                    alt={activeService.alt}
                    loading="lazy"
                    decoding="async"
                    variants={
                      shouldReduceMotion
                        ? { hidden: { scale: 1 }, visible: { scale: 1 } }
                        : { hidden: { scale: 1.1 }, visible: { scale: 1 } }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 1.2, ease: EASE_OUT }
                    }
                    className={`relative z-10 block h-full w-full object-cover will-change-transform ${activeObjectPos}`}
                  />
                ) : (
                  <motion.div
                    key={activeService.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { clipPath: `circle(0% at ${rippleOrigin.x}% ${rippleOrigin.y}%)` }
                    }
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { clipPath: `circle(150% at ${rippleOrigin.x}% ${rippleOrigin.y}%)` }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.35 }
                        : { duration: 0.9, ease: EASE_OUT }
                    }
                    className="absolute inset-0 z-10 overflow-hidden"
                  >
                    <motion.img
                      src={activeService.image}
                      alt={activeService.alt}
                      decoding="async"
                      initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.9, ease: EASE_OUT }
                      }
                      className={`block h-full w-full object-cover will-change-transform ${activeObjectPos}`}
                    />
                  </motion.div>
                )}
              </motion.div>

              {/* Faint caustic light overlay */}
              {!shouldReduceMotion && isSectionVisible && (
                <motion.div
                  aria-hidden="true"
                  animate={{
                    x: ['-8%', '8%', '-8%'],
                    y: ['-6%', '6%', '-6%'],
                  }}
                  transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.9) 0%, rgba(168,196,216,0.45) 38%, transparent 72%)',
                  }}
                  className="pointer-events-none absolute -inset-1/4 z-20 opacity-[0.08] mix-blend-soft-light"
                />
              )}

              {/* Bottom soft gradient with counter ("02 / 05") and active service title in small type */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#1D3242]/80 via-[#1D3242]/24 to-transparent"
              />
              <div className="pointer-events-none absolute bottom-5 left-6 right-6 z-30 text-[#F5F6F7]">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(services.length).padStart(2, '0')}
                </span>
                <p className="mt-1 font-serif text-[20px] leading-snug text-[#F5F6F7]">
                  {activeService.title}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tablet and Mobile Accordion (< lg) */}
        <div className="border-t border-[#2F4A5E]/15 lg:hidden">
          {services.map((service, idx) => {
            const isOpen = mobileOpenIndex === idx
            const num = String(idx + 1).padStart(2, '0')
            const mobileObjectPos = IMAGE_POSITIONS[service.id] || 'object-center'

            return (
              <div key={service.id} className="border-b border-[#2F4A5E]/15 py-5">
                <button
                  type="button"
                  onClick={() => setMobileOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  aria-current={isOpen ? 'true' : undefined}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent p-0 text-left transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E] ${
                    isOpen ? 'opacity-100' : 'opacity-75 hover:opacity-95'
                  }`}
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
                      className={`font-serif text-[clamp(1.5rem,5vw,2rem)] leading-[1.15] ${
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
                          : { duration: 0.45, ease: EASE_OUT }
                      }
                      className="overflow-hidden"
                    >
                      <div className="pt-4">
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#D9CFC5]">
                          <img
                            src={service.image}
                            alt={service.alt}
                            loading="lazy"
                            decoding="async"
                            className={`h-full w-full object-cover ${mobileObjectPos}`}
                          />
                        </div>
                        <p className="mt-4 font-sans text-[16px] leading-[1.65] text-[#2F4A5E]/90">
                          {service.short}
                        </p>
                        <Link
                          to={service.href}
                          className="group mt-3.5 inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2F4A5E] no-underline transition-colors hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                        >
                          <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2B6285] after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100">
                            Learn more
                          </span>
                          <ArrowRight
                            size={14}
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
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
