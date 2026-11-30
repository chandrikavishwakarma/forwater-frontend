import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import WaveDivider from '../motion/WaveDivider.jsx'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]
const IN_VIEW_VIEWPORT = { once: true, amount: 0.15, margin: '-50px' }
const HEADING_LINES = ['Decades of proven work', 'beneath New Hampshire.']

const BUBBLES = [
  { id: 'b1', left: '6%', size: 3, duration: 14, delay: 0.4, drift: 8 },
  { id: 'b2', left: '14%', size: 5, duration: 17, delay: 2.1, drift: -10 },
  { id: 'b3', left: '22%', size: 2, duration: 12, delay: 4.5, drift: 6 },
  { id: 'b4', left: '31%', size: 4, duration: 16, delay: 1.2, drift: -8 },
  { id: 'b5', left: '40%', size: 6, duration: 19, delay: 3.8, drift: 12 },
  { id: 'b6', left: '49%', size: 3, duration: 13, delay: 0.9, drift: -7 },
  { id: 'b7', left: '58%', size: 4, duration: 15, delay: 5.0, drift: 9 },
  { id: 'b8', left: '67%', size: 2, duration: 11, delay: 2.7, drift: -6 },
  { id: 'b9', left: '76%', size: 5, duration: 18, delay: 1.6, drift: 10 },
  { id: 'b10', left: '84%', size: 3, duration: 14, delay: 4.1, drift: -9 },
  { id: 'b11', left: '91%', size: 4, duration: 16, delay: 0.2, drift: 7 },
  { id: 'b12', left: '96%', size: 2, duration: 13, delay: 3.3, drift: -5 },
]

function WaterStatNumeral({ stat, index, isFeatured, shouldReduceMotion }) {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.15, margin: '-50px' })
  const shouldCount = stat.id === 'years' || stat.id === 'wells'
  const delay = index * 0.12

  const count = useMotionValue(shouldReduceMotion ? stat.value : 0)
  const [display, setDisplay] = useState(shouldReduceMotion ? stat.value : 0)

  useEffect(() => {
    if (!shouldCount) return
    if (shouldReduceMotion) {
      setDisplay(stat.value)
      return
    }
    if (!isInView) return

    count.set(0)
    setDisplay(0)

    const controls = animate(count, stat.value, {
      duration: 1.8,
      delay,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        setDisplay(Math.round(latest))
      },
    })

    return () => controls.stop()
  }, [count, delay, isInView, shouldCount, shouldReduceMotion, stat.value])

  const numeralSizeClass = isFeatured
    ? 'font-serif text-[clamp(5rem,9vw,9rem)] font-normal leading-[0.88] tracking-[-0.03em] tabular-nums'
    : 'font-serif text-[clamp(3rem,5vw,5rem)] font-normal leading-[0.94] tracking-[-0.025em] tabular-nums'

  const shownValue = shouldCount ? (shouldReduceMotion ? stat.value : display) : stat.value
  const formattedNumber = stat.formatLocale ? shownValue.toLocaleString() : String(shownValue)
  const renderedText = `${stat.prefix || ''}${formattedNumber}${stat.suffix || ''}`

  if (shouldReduceMotion) {
    return (
      <div ref={containerRef} className={`${numeralSizeClass} text-[#A8C4D8]`}>
        <span>{renderedText}</span>
      </div>
    )
  }

  // Non-counting stats (#1, 7/7) use an outer mask slide-up; inner wrapper stays dedicated to clip-path wave fill
  const numeralContent = (
    <span className="relative inline-block">
      {/* Unfilled outlined stroke numeral */}
      <span
        aria-hidden="true"
        style={{
          WebkitTextStroke: '1.5px rgba(168, 196, 216, 0.5)',
          color: 'transparent',
        }}
        className="block select-none"
      >
        {renderedText}
      </span>

      {/* Rising water gradient layer (single clip-path element over the stroke numeral) */}
      <motion.span
        initial={{
          clipPath:
            'polygon(0% 98%, 25% 96%, 50% 99%, 75% 96%, 100% 98%, 100% 100%, 0% 100%)',
        }}
        whileInView={{
          clipPath: [
            'polygon(0% 98%, 25% 96%, 50% 99%, 75% 96%, 100% 98%, 100% 100%, 0% 100%)',
            'polygon(0% 70%, 25% 63%, 50% 72%, 75% 64%, 100% 69%, 100% 100%, 0% 100%)',
            'polygon(0% 38%, 25% 44%, 50% 34%, 75% 43%, 100% 37%, 100% 100%, 0% 100%)',
            'polygon(0% 12%, 25% 7%, 50% 14%, 75% 8%, 100% 12%, 100% 100%, 0% 100%)',
            'polygon(0% 0%, 25% 0%, 50% 0%, 75% 0%, 100% 0%, 100% 100%, 0% 100%)',
          ],
        }}
        viewport={IN_VIEW_VIEWPORT}
        transition={{
          duration: 1.8,
          delay,
          ease: EASE_OUT,
        }}
        className="absolute inset-0 block"
      >
        <span
          style={{
            backgroundImage: 'linear-gradient(180deg, #F5F6F7 0%, #A8C4D8 52%, #5A8CAF 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          className="block text-[#A8C4D8]"
        >
          {renderedText}
        </span>
      </motion.span>
    </span>
  )

  if (!shouldCount) {
    return (
      <div ref={containerRef} className={numeralSizeClass}>
        <span className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={{ y: '105%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={IN_VIEW_VIEWPORT}
            transition={{ duration: 0.85, delay, ease: EASE_OUT }}
            className="inline-block will-change-transform"
          >
            {numeralContent}
          </motion.span>
        </span>
      </div>
    )
  }

  return (
    <div ref={containerRef} className={numeralSizeClass}>
      {numeralContent}
    </div>
  )
}

export default function ExperienceAndTrust() {
  const { trustStats, milestones } = siteData
  const shouldReduceMotion = useReducedMotion()

  const sectionRef = useRef(null)
  const milestonesRef = useRef(null)

  const [isSectionVisible, setIsSectionVisible] = useState(false)
  const [activeMilestone, setActiveMilestone] = useState(null)
  const [reachedNodes, setReachedNodes] = useState(() =>
    milestones.map((_, idx) => Boolean(shouldReduceMotion) || idx === 0)
  )

  // Pause floating background bubbles whenever the section is off-screen
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsSectionVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsSectionVisible(Boolean(entries[0]?.isIntersecting))
      },
      { rootMargin: '80px 0px', threshold: 0.01 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Sync reduced-motion preference on mount/change for node states
  useEffect(() => {
    if (shouldReduceMotion) {
      setReachedNodes(milestones.map(() => true))
    }
  }, [milestones, shouldReduceMotion])

  const { scrollYProgress } = useScroll({
    target: milestonesRef,
    offset: ['start 85%', 'end 55%'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (shouldReduceMotion) return
    const total = milestones.length
    setReachedNodes((prev) => {
      let changed = false
      const next = prev.map((already, i) => {
        if (already) return true
        const threshold = total <= 1 ? 0 : (i / (total - 1)) * 0.92
        if (latest >= threshold) {
          changed = true
          return true
        }
        return false
      })
      return changed ? next : prev
    })
  })

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1D3242] py-[clamp(88px,11vw,160px)] text-[#F5F6F7]"
    >
      {/* Subtle top wave shimmer matching the section background without clashing with Home.jsx divider */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 -mt-px">
        <WaveDivider inline bg="transparent" fill="#1D3242" />
      </div>

      {/* Faint drifting caustic light overlay (paused when off-screen or reduced motion) */}
      {!shouldReduceMotion && isSectionVisible && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: ['-6%', '6%', '-6%'],
              y: ['-5%', '5%', '-5%'],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              background:
                'radial-gradient(circle at 45% 35%, rgba(168,196,216,0.9) 0%, rgba(255,255,255,0.55) 36%, transparent 70%)',
            }}
            className="pointer-events-none absolute -inset-1/4 opacity-[0.06] mix-blend-soft-light"
          />
        </div>
      )}

      {/* Tiny slow rising water bubbles (paused when off-screen or reduced motion) */}
      {!shouldReduceMotion && isSectionVisible && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {BUBBLES.map((b) => (
            <motion.span
              key={b.id}
              initial={{ y: '105%', x: 0, opacity: 0 }}
              animate={{
                y: ['105%', '-10%'],
                x: [0, b.drift, -b.drift * 0.5, 0],
                opacity: [0, 0.15, 0.15, 0],
              }}
              transition={{
                duration: b.duration,
                delay: b.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                left: b.left,
                bottom: 0,
                width: b.size,
                height: b.size,
              }}
              className="absolute rounded-full bg-[#A8C4D8]"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        {/* 1. Header Row (12-column grid) */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/15 pb-8 lg:grid-cols-12 lg:items-end lg:pb-10">
          <div className="lg:col-span-8">
            <p className="mb-5 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]">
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
              <span>Experience &amp; Trust</span>
            </p>

            <h2 className="font-serif text-[clamp(2.25rem,4.5vw,4rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#F5F6F7]">
              {HEADING_LINES.map((line, idx) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial={shouldReduceMotion ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={IN_VIEW_VIEWPORT}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.85, delay: idx * 0.1, ease: EASE_OUT }
                    }
                    className="inline-block will-change-transform"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              to="/history"
              className="group inline-flex items-center gap-2 font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C4D8] no-underline transition-colors hover:text-[#F5F6F7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C4D8]"
            >
              <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#A8C4D8] after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100">
                Explore full history
              </span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* 2. Open Stats Row (No boxes/cards; vertical dividers on desktop, horizontal dividers on mobile/tablet) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:mt-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {trustStats.map((stat, idx) => {
            const isFeatured = idx === 0
            const dividerClass =
              idx === 0
                ? 'border-b border-white/15 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:py-4'
                : idx === 1
                  ? 'border-b border-white/15 py-8 sm:pl-8 lg:border-b-0 lg:border-r lg:px-8 lg:py-4'
                  : idx === 2
                    ? 'border-b border-white/15 py-8 sm:border-b-0 sm:pr-8 lg:border-r lg:px-8 lg:py-4'
                    : 'py-8 sm:pl-8 lg:py-4 lg:pl-8'

            return (
              <motion.div
                key={stat.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={IN_VIEW_VIEWPORT}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.75, delay: idx * 0.12, ease: EASE_OUT }
                }
                className={`flex flex-col justify-between ${dividerClass}`}
              >
                <WaterStatNumeral
                  stat={stat}
                  index={idx}
                  isFeatured={isFeatured}
                  shouldReduceMotion={shouldReduceMotion}
                />

                <div className={isFeatured ? 'mt-6 lg:mt-8' : 'mt-5 lg:mt-6'}>
                  <p className="font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-[#F5F6F7]">
                    {stat.label}
                  </p>
                  <p className="mt-2 max-w-[30ch] font-sans text-[14.5px] leading-[1.6] text-[#F5F6F7]/80">
                    {stat.detail}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* 3. Milestones Storytelling Timeline */}
        <div className="mt-16 lg:mt-24">
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={IN_VIEW_VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="mb-8 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8] lg:mb-10"
          >
            Milestones Since 1936
          </motion.p>

          <div ref={milestonesRef} className="relative">
            {/* Desktop horizontal connecting track + scroll-driven aqua fill line */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[10px] hidden h-px bg-white/18 lg:block"
            >
              <motion.div
                style={{
                  scaleX: shouldReduceMotion ? 1 : scrollYProgress,
                  transformOrigin: 'left center',
                }}
                className="h-full w-full bg-[#A8C4D8]"
              />
            </div>

            {/* Mobile / Tablet vertical connecting track + scroll-driven aqua fill line */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[5px] top-2 w-px bg-white/18 lg:hidden"
            >
              <motion.div
                style={{
                  scaleY: shouldReduceMotion ? 1 : scrollYProgress,
                  transformOrigin: 'top center',
                }}
                className="h-full w-full bg-[#A8C4D8]"
              />
            </div>

            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-5 lg:gap-6">
              {milestones.map((m, idx) => {
                const isReached = Boolean(reachedNodes[idx])
                const isHoveredOrFocused = activeMilestone === idx
                const isDimmed = activeMilestone !== null && activeMilestone !== idx

                return (
                  <motion.div
                    key={m.year}
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={IN_VIEW_VIEWPORT}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.7, delay: idx * 0.1, ease: EASE_OUT }
                    }
                    className="relative flex h-full flex-col pl-8 lg:pl-0 lg:pt-9"
                  >
                    {/* Timeline Node Circle + single ripple ring pulse when reached */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 flex h-3 w-3 items-center justify-center lg:left-0 lg:top-[4px]"
                    >
                      {!shouldReduceMotion && isReached && (
                        <motion.span
                          initial={{ scale: 1, opacity: 0.75 }}
                          animate={{ scale: 2.6, opacity: 0 }}
                          transition={{ duration: 0.85, ease: EASE_OUT }}
                          className="pointer-events-none absolute inset-0 rounded-full border border-[#A8C4D8]"
                        />
                      )}
                      <span
                        className={`block h-3 w-3 rounded-full border transition-colors duration-500 ring-4 ring-[#1D3242] ${
                          isReached || isHoveredOrFocused
                            ? 'border-[#A8C4D8] bg-[#A8C4D8]'
                            : 'border-white/35 bg-[#1D3242]'
                        }`}
                      />
                    </span>

                    <motion.div
                      tabIndex={0}
                      onMouseEnter={() => setActiveMilestone(idx)}
                      onMouseLeave={() => setActiveMilestone(null)}
                      onFocus={() => setActiveMilestone(idx)}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) {
                          setActiveMilestone(null)
                        }
                      }}
                      animate={{
                        y: isHoveredOrFocused && !shouldReduceMotion ? -6 : 0,
                        opacity: isDimmed ? 0.6 : 1,
                      }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="flex w-full flex-1 cursor-default flex-col bg-[rgb(230,220,211)] p-5 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C4D8] lg:p-6"
                    >
                      <span
                        className={`block font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-none text-[#2F4A5E] transition-opacity duration-500 ${
                          isReached || isHoveredOrFocused ? 'opacity-100' : 'opacity-75'
                        }`}
                      >
                        {m.year}
                      </span>

                      <h3
                        className={`mt-3 font-serif text-[22px] font-normal leading-[1.2] text-[#2F4A5E] transition-opacity duration-500 ${
                          isReached || isHoveredOrFocused ? 'opacity-100' : 'opacity-85'
                        }`}
                      >
                        {m.title}
                      </h3>

                      <p className="mt-2.5 font-sans text-[14.5px] leading-[1.65] text-[#2F4A5E]/85">
                        {m.text}
                      </p>
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
