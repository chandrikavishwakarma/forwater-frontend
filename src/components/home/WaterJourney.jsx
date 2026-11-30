import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'
import { useInViewport } from '../../lib/useInViewport.js'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]
const IN_VIEW_VIEWPORT = { once: true, amount: 0.15, margin: '-50px' }

const HEADING_LINES = ['From site survey to', 'clean water delivered.']

const IMAGE_POSITIONS = {
  '01': 'object-[55%_55%]',
  '02': 'object-center',
  '03': 'object-[45%_45%]',
  '04': 'object-[52%_58%]',
}

export default function WaterJourney() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isSectionVisible = useInViewport(sectionRef, '100px 0px')
  const { waterJourney } = siteData
  const [activeStep, setActiveStep] = useState(-1)
  const [activatedSteps, setActivatedSteps] = useState({})

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 60%'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (shouldReduceMotion) return
    let nextActive = -1
    if (latest >= 0.78) nextActive = 3
    else if (latest >= 0.52) nextActive = 2
    else if (latest >= 0.26) nextActive = 1
    else if (latest > 0.02) nextActive = 0

    if (nextActive !== activeStep) {
      setActiveStep(nextActive)
    }
    if (nextActive >= 0 && !activatedSteps[nextActive]) {
      setActivatedSteps((prev) => {
        const updated = { ...prev }
        for (let i = 0; i <= nextActive; i += 1) {
          updated[i] = true
        }
        return updated
      })
    }
  })

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F5F6F7] py-[clamp(80px,10vw,150px)] text-[#2F4A5E]"
    >
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        {/* Header: Columns 1-8 Eyebrow & Heading + Right-aligned Label on same row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW_VIEWPORT}
          className="mb-14 grid grid-cols-1 items-end gap-4 border-b border-[#2F4A5E]/12 pb-6 lg:mb-20 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <p className="mb-4 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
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
                className="h-px w-[34px] origin-left bg-[#A8C4D8]"
              />
              <motion.span
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.35 }
                    : { duration: 0.55, delay: 0.08, ease: EASE_OUT }
                }
              >
                How a Well Works
              </motion.span>
            </p>

            <h2 className="max-w-[20ch] font-serif text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#2F4A5E]">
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

          <motion.p
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            transition={
              shouldReduceMotion
                ? { duration: 0.35 }
                : { duration: 0.6, delay: 0.25, ease: EASE_OUT }
            }
            className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2F4A5E]/80 lg:col-span-4 lg:text-right"
          >
            4-Step Aquifer Journey
          </motion.p>
        </motion.div>

        {/* Vertical Timeline & Alternating Editorial Rows */}
        <div className="relative pb-6 pt-10 lg:pb-12 lg:pt-14">
          {/* Thin 1px vertical track: left edge on mobile/tablet, dead-center behind content on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-3 top-0 z-0 w-px bg-[#2F4A5E]/15 lg:left-1/2 lg:-translate-x-1/2"
          >
            <motion.div
              style={{ scaleY: shouldReduceMotion ? 1 : scrollYProgress }}
              className="h-full w-full origin-top bg-[#2B6285] will-change-transform"
            />
          </div>

          <div className="space-y-20 lg:space-y-36">
            {waterJourney.map((item, idx) => {
              const isLeftImage = idx % 2 === 0
              const isPassed = shouldReduceMotion || Boolean(activatedSteps[idx])
              const isCurrent = !shouldReduceMotion && activeStep === idx
              const objectPos = IMAGE_POSITIONS[item.step] || 'object-center'

              return (
                <motion.div
                  key={item.step}
                  initial="hidden"
                  whileInView="visible"
                  viewport={IN_VIEW_VIEWPORT}
                  className="relative grid grid-cols-1 items-center gap-8 pl-10 lg:grid-cols-12 lg:gap-8 lg:pl-0"
                >
                  {/* Step Node positioned cleanly on the vertical water line */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[12px] top-4 z-20 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center lg:-top-9 lg:left-1/2"
                  >
                    {isCurrent && (
                      <motion.span
                        key={`ripple-${item.step}`}
                        initial={{ scale: 0.9, opacity: 0.65 }}
                        animate={{ scale: 2.8, opacity: 0 }}
                        transition={{ duration: 0.95, ease: EASE_OUT }}
                        className="absolute inset-0 rounded-full border border-[#2B6285] bg-[#A8C4D8]/30"
                      />
                    )}
                    <span
                      className={`h-3 w-3 rounded-full border transition-colors duration-300 ${
                        isPassed
                          ? 'border-[#2B6285] bg-[#2B6285]'
                          : 'border-[#2F4A5E]/40 bg-[#F5F6F7]'
                      }`}
                    />
                  </span>

                  {/* Image Column: Sharp square corners, no border/rounded wrapper, alternating side + 40px offset */}
                  <div
                    className={`relative z-10 ${
                      isLeftImage
                        ? 'lg:col-start-1 lg:col-end-8 lg:row-start-1'
                        : 'lg:col-start-6 lg:col-end-13 lg:row-start-1 lg:translate-y-10'
                    }`}
                  >
                    {/* Wrapper 1: Clip-path curtain opening from the side the image sits on */}
                    <motion.div
                      variants={
                        shouldReduceMotion
                          ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                          : {
                              hidden: {
                                clipPath: isLeftImage
                                  ? 'inset(0 100% 0 0)'
                                  : 'inset(0 0 0 100%)',
                              },
                              visible: { clipPath: 'inset(0 0% 0 0%)' },
                            }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.4 }
                          : { duration: 1.2, ease: EASE_OUT }
                      }
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#E6DCD3] lg:aspect-[16/10]"
                    >
                      {/* Separate inner element: Image scale 1.1 -> 1 */}
                      <motion.img
                        src={item.image}
                        alt={item.alt}
                        width={1600}
                        height={1000}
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
                        className={`block h-full w-full object-cover will-change-transform ${objectPos}`}
                      />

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
                          className="pointer-events-none absolute -inset-1/4 opacity-[0.08] mix-blend-soft-light"
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Text Column: Outlined ghost number + Step label + Title + Description */}
                  <div
                    className={`relative z-10 ${
                      isLeftImage
                        ? 'lg:col-start-9 lg:col-end-13 lg:row-start-1'
                        : 'lg:col-start-1 lg:col-end-5 lg:row-start-1'
                    }`}
                  >
                    <motion.div
                      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.35 }
                          : { duration: 0.6, ease: EASE_OUT }
                      }
                      className="relative"
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          WebkitTextStroke: '1.5px rgba(47, 74, 94, 0.22)',
                          color: 'transparent',
                        }}
                        className="pointer-events-none block select-none font-serif text-[clamp(5.5rem,7.5vw,7.5rem)] font-normal leading-[0.88] tracking-[-0.03em]"
                      >
                        {item.step}
                      </span>
                      <p className="mt-2 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2B6285]">
                        Step {item.step}
                      </p>
                    </motion.div>

                    <motion.h3
                      variants={
                        shouldReduceMotion
                          ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                          : { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.35 }
                          : { duration: 0.65, delay: 0.1, ease: EASE_OUT }
                      }
                      className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.12] tracking-[-0.01em] text-[#2F4A5E]"
                    >
                      {item.title}
                    </motion.h3>

                    <motion.p
                      variants={
                        shouldReduceMotion
                          ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                          : { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.35 }
                          : { duration: 0.65, delay: 0.2, ease: EASE_OUT }
                      }
                      className="mt-3.5 max-w-[38ch] font-sans text-[16px] leading-[1.7] text-[#2F4A5E]/85"
                    >
                      {item.description}
                    </motion.p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
