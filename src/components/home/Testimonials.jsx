import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import WaveDivider from '../motion/WaveDivider.jsx'
import { useInViewport } from '../../lib/useInViewport.js'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]
const AUTO_ADVANCE_MS = 6000
const IN_VIEW_VIEWPORT = { once: true, amount: 0.15, margin: '-50px' }

/**
 * Splits a quote into ~30-char line groups on word boundaries while preserving exact
 * character offsets so an optional verbatim `highlight` substring stays underlined even across lines.
 */
function buildQuoteLines(quote, highlight, maxChars = 30) {
  const words = []
  const regex = /\S+/g
  let match
  while ((match = regex.exec(quote)) !== null) {
    words.push({ text: match[0], start: match.index, end: match.index + match[0].length })
  }
  if (words.length === 0) return [{ segments: [{ text: quote, highlighted: false }] }]

  const rawLines = []
  let lineStart = words[0].start
  let lineEnd = words[0].end

  for (let i = 1; i < words.length; i++) {
    const candidateLen = words[i].end - lineStart
    if (candidateLen <= maxChars) {
      lineEnd = words[i].end
    } else {
      rawLines.push({ start: lineStart, end: lineEnd })
      lineStart = words[i].start
      lineEnd = words[i].end
    }
  }
  rawLines.push({ start: lineStart, end: lineEnd })

  const hlStart = highlight && quote.includes(highlight) ? quote.indexOf(highlight) : -1
  const hlEnd = hlStart >= 0 ? hlStart + highlight.length : -1

  return rawLines.map((line, lineIdx) => {
    const start = line.start
    // Include trailing space on non-final lines so copy-paste/screen-reader spacing stays exact
    const end = lineIdx < rawLines.length - 1 ? rawLines[lineIdx + 1].start : quote.length
    const segments = []

    if (hlStart < 0 || hlEnd <= start || hlStart >= end) {
      segments.push({ text: quote.slice(start, end), highlighted: false })
      return { segments }
    }

    const overlapStart = Math.max(start, hlStart)
    const overlapEnd = Math.min(end, hlEnd)

    if (overlapStart > start) {
      segments.push({ text: quote.slice(start, overlapStart), highlighted: false })
    }
    if (overlapEnd > overlapStart) {
      segments.push({ text: quote.slice(overlapStart, overlapEnd), highlighted: true })
    }
    if (overlapEnd < end) {
      segments.push({ text: quote.slice(overlapEnd, end), highlighted: false })
    }

    return { segments }
  })
}

function QuoteText({
  quote,
  highlight,
  animateLines,
  shouldReduceMotion,
  idPrefix,
  className = '',
}) {
  const lines = useMemo(() => buildQuoteLines(quote, highlight), [quote, highlight])

  if (shouldReduceMotion) {
    const hasHl = Boolean(highlight && quote.includes(highlight))
    if (!hasHl) {
      return <p className={className}>{quote}</p>
    }
    const hlStart = quote.indexOf(highlight)
    const before = quote.slice(0, hlStart)
    const after = quote.slice(hlStart + highlight.length)
    return (
      <p className={className}>
        {before}
        <span className="border-b-2 border-[#5A8CAF] pb-0.5">{highlight}</span>
        {after}
      </p>
    )
  }

  return (
    <p className={className}>
      {lines.map((line, lineIdx) => (
        <span key={`${idPrefix}-line-${lineIdx}`} className="block overflow-hidden">
          <motion.span
            initial={{ y: '105%', opacity: 0 }}
            {...(animateLines
              ? { animate: { y: '0%', opacity: 1 } }
              : { whileInView: { y: '0%', opacity: 1 }, viewport: IN_VIEW_VIEWPORT })}
            transition={{
              duration: 0.9,
              delay: lineIdx * 0.08,
              ease: EASE_OUT,
            }}
            className="inline-block will-change-transform"
          >
            {line.segments.map((seg, segIdx) =>
              seg.highlighted ? (
                <motion.span
                  key={`${idPrefix}-seg-${lineIdx}-${segIdx}`}
                  initial={{ backgroundSize: '0% 2px' }}
                  {...(animateLines
                    ? { animate: { backgroundSize: '100% 2px' } }
                    : {
                        whileInView: { backgroundSize: '100% 2px' },
                        viewport: IN_VIEW_VIEWPORT,
                      })}
                  transition={{
                    duration: 0.55,
                    delay: 0.38 + lineIdx * 0.08,
                    ease: EASE_OUT,
                  }}
                  style={{
                    backgroundImage: 'linear-gradient(#5A8CAF, #5A8CAF)',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '0 96%',
                  }}
                  className="pb-0.5"
                >
                  {seg.text}
                </motion.span>
              ) : (
                <span key={`${idPrefix}-seg-${lineIdx}-${segIdx}`}>{seg.text}</span>
              )
            )}
          </motion.span>
        </span>
      ))}
    </p>
  )
}

function RippleCircleArrow({ onAction, ariaLabel, children, shouldReduceMotion }) {
  const btnRef = useRef(null)
  const [ripple, setRipple] = useState({ x: 0, y: 0, size: 0, key: 0 })

  const spawnRipple = (clientX, clientY, fromPointer) => {
    if (shouldReduceMotion || !btnRef.current) return
    const rect = btnRef.current.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2.2
    const x = fromPointer ? clientX - rect.left : rect.width / 2
    const y = fromPointer ? clientY - rect.top : rect.height / 2
    setRipple((prev) => ({ x, y, size, key: prev.key + 1 }))
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onMouseEnter={(e) => spawnRipple(e.clientX, e.clientY, false)}
      onClick={(e) => {
        spawnRipple(e.clientX, e.clientY, e.detail !== 0)
        onAction(btnRef.current)
      }}
      aria-label={ariaLabel}
      className="relative flex h-11 w-11 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#2F4A5E]/25 bg-transparent text-[#2F4A5E] transition-colors duration-200 hover:border-[#2B6285] hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B6285]"
    >
      {!shouldReduceMotion && ripple.size > 0 && (
        <motion.span
          key={ripple.key}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
          }}
          className="pointer-events-none absolute rounded-full bg-[#A8C4D8]/60"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center">{children}</span>
    </button>
  )
}

export default function Testimonials() {
  const { testimonials } = siteData
  const shouldReduceMotion = useReducedMotion()

  const sectionRef = useRef(null)
  const quoteBackdropRef = useRef(null)
  const progressFillRef = useRef(null)
  const elapsedRef = useRef(0)

  const hasEnteredView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
    margin: '-50px',
  })
  const isSectionVisible = useInViewport(sectionRef, '100px 0px')

  const [index, setIndex] = useState(0)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [lastChangeSource, setLastChangeSource] = useState('init')
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isTabHidden, setIsTabHidden] = useState(false)
  const [isManuallyPaused, setIsManuallyPaused] = useState(false)
  const [reducedMotionPlay, setReducedMotionPlay] = useState(false)
  const [rippleState, setRippleState] = useState({ key: 0, x: 50, y: 50 })

  const total = testimonials.length
  const current = testimonials[index]

  const isPlayAllowed = shouldReduceMotion ? reducedMotionPlay : !isManuallyPaused
  const isPaused = !isPlayAllowed || isHovered || isFocused || isTabHidden || !isSectionVisible

  const triggerBackdropRipple = useCallback(
    (sourceButtonEl) => {
      if (shouldReduceMotion) return
      let x = 50
      let y = 50
      if (sourceButtonEl && quoteBackdropRef.current) {
        const btnRect = sourceButtonEl.getBoundingClientRect()
        const boxRect = quoteBackdropRef.current.getBoundingClientRect()
        if (boxRect.width > 0 && boxRect.height > 0) {
          x = ((btnRect.left + btnRect.width / 2 - boxRect.left) / boxRect.width) * 100
          y = ((btnRect.top + btnRect.height / 2 - boxRect.top) / boxRect.height) * 100
        }
      }
      setRippleState((prev) => ({ key: prev.key + 1, x, y }))
    },
    [shouldReduceMotion]
  )

  const navigateSlide = useCallback(
    (nextIdx, source = 'manual', sourceButtonEl = null) => {
      elapsedRef.current = 0
      if (progressFillRef.current && !shouldReduceMotion) {
        progressFillRef.current.style.transform = 'scaleX(0)'
      }
      setLastChangeSource(source)
      setHasInteracted(true)
      triggerBackdropRipple(source === 'manual' ? sourceButtonEl : null)
      setIndex(((nextIdx % total) + total) % total)
    },
    [shouldReduceMotion, total, triggerBackdropRipple]
  )

  const prevSlide = useCallback(
    (btnEl = null) => navigateSlide(index - 1, 'manual', btnEl),
    [index, navigateSlide]
  )

  const nextSlide = useCallback(
    (btnEl = null) => navigateSlide(index + 1, 'manual', btnEl),
    [index, navigateSlide]
  )

  // Pause auto-advance cleanly when tab becomes hidden
  useEffect(() => {
    if (typeof document === 'undefined') return
    const handleVisibility = () => {
      setIsTabHidden(document.visibilityState === 'hidden')
    }
    handleVisibility()
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  // Start progress + auto-advance timer once section enters view and is active
  useEffect(() => {
    if (!hasEnteredView || isPaused || total <= 1) return

    if (shouldReduceMotion) {
      const timer = window.setTimeout(() => {
        navigateSlide(index + 1, 'auto', null)
      }, AUTO_ADVANCE_MS)
      return () => window.clearTimeout(timer)
    }

    let rafId = null
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min(now - lastTime, 100)
      lastTime = now
      elapsedRef.current += dt

      const ratio = Math.min(elapsedRef.current / AUTO_ADVANCE_MS, 1)
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${ratio})`
      }

      if (elapsedRef.current >= AUTO_ADVANCE_MS) {
        navigateSlide(index + 1, 'auto', null)
        return
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [hasEnteredView, index, isPaused, navigateSlide, shouldReduceMotion, total])

  const handleTogglePlayPause = () => {
    if (shouldReduceMotion) {
      setReducedMotionPlay((prev) => !prev)
    } else {
      setIsManuallyPaused((prev) => !prev)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prevSlide(null)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      nextSlide(null)
    }
  }

  const handleFocus = (e) => {
    try {
      if (e.target?.matches?.(':focus-visible')) {
        setIsFocused(true)
      }
    } catch {
      // Ignore selector edge cases on synthetic targets
    }
  }

  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsFocused(false)
    }
  }

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -60 || info.velocity.x < -420) {
      nextSlide(null)
    } else if (info.offset.x > 60 || info.velocity.x > 420) {
      prevSlide(null)
    }
  }

  const formattedIndex = String(index + 1).padStart(2, '0')
  const formattedTotal = String(total).padStart(2, '0')
  const staticProgressRatio = (index + 1) / Math.max(total, 1)
  const quoteTypographyClass =
    'max-w-[26ch] font-serif text-[clamp(1.5rem,5vw,2rem)] font-normal leading-[1.3] tracking-[-0.01em] text-[#2F4A5E] lg:max-w-[24ch] lg:text-[clamp(1.75rem,3vw,2.75rem)]'

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="What Homeowners and Builders Say"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="relative overflow-x-clip bg-[#F5F6F7] py-[clamp(88px,11vw,160px)] text-[#2F4A5E] outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#2B6285]"
    >
      {/* Top animated WaveDivider layer blending subtly into #F5F6F7 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 -mt-px">
        <WaveDivider inline bg="transparent" fill="#F5F6F7" />
      </div>

      {/* Faint drifting radial caustic light overlay (confined inside own overflow-hidden wrapper so sticky works) */}
      {!shouldReduceMotion && isSectionVisible && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: ['-6%', '6%', '-6%'],
              y: ['-4%', '5%', '-4%'],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              background:
                'radial-gradient(circle at 35% 40%, rgba(168,196,216,0.9) 0%, rgba(255,255,255,0.6) 35%, transparent 70%)',
            }}
            className="pointer-events-none absolute -inset-1/4 opacity-[0.06] mix-blend-soft-light"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column (Columns 1-3, sticky on desktop; eyebrow + counter/arrows row on tablet/mobile) */}
          <div className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start">
            <p className="mb-6 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E] lg:mb-10">
              <motion.span
                aria-hidden="true"
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={IN_VIEW_VIEWPORT}
                transition={
                  shouldReduceMotion ? { duration: 0 } : { duration: 0.75, ease: EASE_OUT }
                }
                className="block h-px w-[34px] shrink-0 origin-left bg-[#A8C4D8]"
              />
              <span>What Homeowners &amp; Builders Say</span>
            </p>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={IN_VIEW_VIEWPORT}
              transition={
                shouldReduceMotion ? { duration: 0 } : { duration: 0.7, delay: 0.1, ease: EASE_OUT }
              }
              className="flex items-end justify-between gap-4 lg:flex-col lg:items-start lg:gap-8"
            >
              {/* Serif Slide Counter */}
              <div className="flex items-baseline gap-2.5 font-serif text-[#2F4A5E]">
                <span className="inline-block overflow-hidden align-bottom leading-none">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={formattedIndex}
                      initial={shouldReduceMotion ? { opacity: 0 } : { y: '85%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { y: '-85%', opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="inline-block text-[clamp(2.75rem,4.5vw,4.5rem)] font-normal leading-[0.9] tracking-[-0.02em]"
                    >
                      {formattedIndex}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="font-sans text-[13px] font-semibold tracking-[0.18em] text-[#2F4A5E]/78">
                  / {formattedTotal}
                </span>
              </div>

              {/* Previous & Next Arrow Controls */}
              <div className="flex items-center gap-2.5">
                <RippleCircleArrow
                  onAction={prevSlide}
                  ariaLabel="Previous testimonial"
                  shouldReduceMotion={shouldReduceMotion}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                </RippleCircleArrow>
                <RippleCircleArrow
                  onAction={nextSlide}
                  ariaLabel="Next testimonial"
                  shouldReduceMotion={shouldReduceMotion}
                >
                  <ArrowRight size={15} aria-hidden="true" />
                </RippleCircleArrow>
              </div>
            </motion.div>
          </div>

          <div aria-hidden="true" className="hidden lg:col-span-1 lg:block" />

          {/* Right Column (Columns 5-12) */}
          <div className="lg:col-span-8">
            <div ref={quoteBackdropRef} className="relative">
              {/* Circular ripple clip-path tinted backdrop layer (separate clipPath wrapper + opacity child) */}
              {!shouldReduceMotion && (
                <AnimatePresence>
                  {rippleState.key > 0 && (
                    <motion.div
                      key={rippleState.key}
                      aria-hidden="true"
                      initial={{
                        clipPath: `circle(0% at ${rippleState.x}% ${rippleState.y}%)`,
                      }}
                      animate={{
                        clipPath: `circle(150% at ${rippleState.x}% ${rippleState.y}%)`,
                      }}
                      exit={{
                        clipPath: `circle(150% at ${rippleState.x}% ${rippleState.y}%)`,
                      }}
                      transition={{ duration: 0.65, ease: EASE_OUT }}
                      className="pointer-events-none absolute -inset-4 z-0 overflow-hidden sm:-inset-6"
                    >
                      <motion.div
                        initial={{ opacity: 0.9 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        className="h-full w-full bg-[#A8C4D8]/22"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              )}

              {/* Huge Outlined Opening Quotation Mark behind top-left of quote */}
              <span
                aria-hidden="true"
                style={{
                  WebkitTextStroke: '1.5px #2B6285',
                  color: 'transparent',
                }}
                className="pointer-events-none absolute -left-2 -top-8 z-0 select-none font-serif text-[clamp(9.5rem,14vw,14rem)] leading-[0.72] opacity-[0.08] sm:-left-5 sm:-top-12"
              >
                &ldquo;
              </span>

              {/* Quote & Author Carousel Stage (draggable horizontally without blocking vertical scroll) */}
              <motion.div
                drag={shouldReduceMotion ? false : 'x'}
                dragDirectionLock
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                aria-live={lastChangeSource === 'manual' ? 'polite' : 'off'}
                aria-atomic="true"
                className="relative z-10 grid touch-pan-y pt-4 select-text"
              >
                {/* Invisible responsive height-sizer reserving tallest quote so height stays stable */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 grid select-none"
                >
                  {testimonials.map((item) => (
                    <div key={`sizer-${item.id}`} className="col-start-1 row-start-1">
                      <p className={quoteTypographyClass}>{item.quote}</p>
                      <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <span className="h-px w-10" />
                        <span className="font-sans text-[13.5px] font-bold tracking-[0.08em]">
                          {item.author}
                        </span>
                        <span className="border px-3 py-1 font-sans text-[11px] uppercase tracking-[0.14em]">
                          {item.detail}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Active Animated Testimonial */}
                <div className="col-start-1 row-start-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.figure
                      key={current.id}
                      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 1 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -16 }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.3 }
                          : { duration: 0.4, ease: EASE_OUT }
                      }
                      className="m-0"
                    >
                      <blockquote className="m-0">
                        <QuoteText
                          quote={current.quote}
                          highlight={current.highlight}
                          animateLines={hasInteracted}
                          shouldReduceMotion={shouldReduceMotion}
                          idPrefix={current.id}
                          className={quoteTypographyClass}
                        />
                      </blockquote>

                      <motion.figcaption
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : hasInteracted
                              ? { opacity: 0, y: 10 }
                              : { opacity: 0, y: 12 }
                        }
                        {...(hasInteracted || shouldReduceMotion
                          ? { animate: { opacity: 1, y: 0 } }
                          : { whileInView: { opacity: 1, y: 0 }, viewport: IN_VIEW_VIEWPORT })}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.55, delay: 0.25, ease: EASE_OUT }
                        }
                        className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2.5"
                      >
                        <span className="h-px w-10 bg-[#A8C4D8]" aria-hidden="true" />
                        <span className="font-sans text-[14px] font-bold tracking-[0.08em] text-[#2F4A5E] [font-variant-caps:small-caps]">
                          {current.author}
                        </span>
                        <span className="inline-block border border-[#2B6285]/45 bg-[#A8C4D8]/15 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2B6285]">
                          {current.detail}
                        </span>
                      </motion.figcaption>
                    </motion.figure>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Bottom Controls: Aqua Auto-Advance Progress Line + Tiny Pause/Play Toggle + Segmented Ticks */}
              <div className="relative z-10 mt-10 pt-4">
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="relative h-[2px] flex-1 overflow-hidden bg-[#2F4A5E]/15"
                  >
                    <div
                      ref={progressFillRef}
                      style={{
                        transform: shouldReduceMotion
                          ? `scaleX(${isPlayAllowed && !isPaused ? 1 : staticProgressRatio})`
                          : 'scaleX(0)',
                        transformOrigin: 'left center',
                      }}
                      className="h-full w-full bg-[#2B6285]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleTogglePlayPause}
                    aria-pressed={isPlayAllowed}
                    aria-label={
                      isPaused
                        ? 'Play automatic testimonial rotation'
                        : 'Pause automatic testimonial rotation'
                    }
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#2F4A5E]/20 bg-transparent text-[#2F4A5E] transition-colors hover:border-[#2B6285] hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B6285]"
                  >
                    {isPaused ? (
                      <Play size={12} aria-hidden="true" />
                    ) : (
                      <Pause size={12} aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Segmented navigation ticks directly below progress line */}
                <div
                  className="mt-2 flex items-center gap-2 pr-12"
                  role="tablist"
                  aria-label="Testimonial slides"
                >
                  {testimonials.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`View testimonial ${i + 1}`}
                      onClick={(e) => navigateSlide(i, 'manual', e.currentTarget)}
                      className="group flex flex-1 cursor-pointer items-center border-0 bg-transparent py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B6285]"
                    >
                      <span
                        className={`block h-[2px] w-full transition-colors duration-300 ${
                          i === index
                            ? 'bg-[#2B6285]'
                            : 'bg-[#2F4A5E]/15 group-hover:bg-[#5A8CAF]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
