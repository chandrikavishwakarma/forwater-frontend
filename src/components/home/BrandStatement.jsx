import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import RippleButton from '../common/RippleButton.jsx'
import CountUp from '../animations/CountUp.jsx'
import { useInViewport } from '../../lib/useInViewport.js'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]
const IN_VIEW_VIEWPORT = { once: true, amount: 0.15, margin: '-50px' }

function MaskedStatement({ text, shouldReduceMotion }) {
  const phrase = 'three generations'
  const matchIndex = text.toLowerCase().indexOf(phrase)
  const before = matchIndex >= 0 ? text.slice(0, matchIndex) : text
  const highlighted = matchIndex >= 0 ? text.slice(matchIndex, matchIndex + phrase.length) : ''
  const after = matchIndex >= 0 ? text.slice(matchIndex + phrase.length) : ''

  const totalWords = text.trim().split(/\s+/).filter(Boolean).length
  const stagger = 0.022
  const baseDelay = 0.16
  const duration = 0.65
  const underlineDelay = baseDelay + totalWords * stagger + 0.12

  let wordIdx = 0

  const renderWords = (chunk, isLastChunk = false) => {
    const words = chunk.trim().split(/\s+/).filter(Boolean)
    return words.map((word, i) => {
      const idx = wordIdx++
      const delay = baseDelay + idx * stagger
      const addSpace = !(isLastChunk && i === words.length - 1)

      return (
        <span key={`word-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              variants={
                shouldReduceMotion
                  ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                  : { hidden: { y: '105%' }, visible: { y: '0%' } }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.4 }
                  : { duration, delay, ease: EASE_OUT }
              }
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
          </span>
          {addSpace ? ' ' : ''}
        </span>
      )
    })
  }

  return (
    <p className="font-serif text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.25] tracking-[-0.015em] text-[#2F4A5E]">
      {renderWords(before, !highlighted && !after)}
      {highlighted && (
        <>
          <span className="relative inline-block whitespace-nowrap">
            {renderWords(highlighted, true)}
            <motion.span
              aria-hidden="true"
              variants={
                shouldReduceMotion
                  ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                  : { hidden: { scaleX: 0 }, visible: { scaleX: 1 } }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.4 }
                  : { duration: 0.7, delay: underlineDelay, ease: EASE_OUT }
              }
              className="pointer-events-none absolute bottom-0.5 left-0 right-0 h-[2.5px] origin-left rounded-full bg-[#A8C4D8]"
            />
          </span>
          {after ? ' ' : ''}
        </>
      )}
      {after && renderWords(after, true)}
    </p>
  )
}

export default function BrandStatement() {
  const photoRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isPhotoVisible = useInViewport(photoRef, '100px 0px')
  const { brandStatement } = siteData

  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ['start end', 'end start'],
  })

  // Very slow parallax (~30px range) inside fixed overflow-hidden frame
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-15, 15])

  const stats = [
    {
      id: 'years',
      value: `${brandStatement.yearsValue} years`,
      caption: 'Since 1936',
    },
    {
      id: 'generations',
      value: '3 generations',
      caption: 'Family owned',
    },
    {
      id: 'service',
      value: '7 days a week',
      caption: 'Emergency service',
    },
  ]

  return (
    <section className="relative overflow-hidden bg-[#F5F6F7] py-[clamp(80px,10vw,150px)] text-[#2F4A5E]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        {/* 1. Top Row (asymmetrical 12-col editorial grid) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW_VIEWPORT}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left (Columns 1-2): Vertical section index label */}
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            transition={
              shouldReduceMotion ? { duration: 0.35 } : { duration: 0.6, ease: EASE_OUT }
            }
            className="flex items-center gap-3 lg:col-span-2 lg:flex-col lg:items-start lg:gap-4 lg:pt-1.5"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#A8C4D8] lg:h-10 lg:w-px"
            />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F4A5E]/80 lg:[writing-mode:vertical-rl] lg:rotate-180">
              01 / About
            </span>
          </motion.div>

          {/* Columns 3-10: Eyebrow, compact statement paragraph, and Our History CTA */}
          <div className="lg:col-span-8">
            <p className="mb-5 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
              <motion.span
                aria-hidden="true"
                variants={
                  shouldReduceMotion
                    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                    : { hidden: { scaleX: 0 }, visible: { scaleX: 1 } }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.35 }
                    : { duration: 0.55, ease: EASE_OUT }
                }
                className="h-px w-[34px] origin-left bg-[#A8C4D8]"
              />
              <motion.span
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.35 }
                    : { duration: 0.55, delay: 0.1, ease: EASE_OUT }
                }
              >
                {brandStatement.eyebrow}
              </motion.span>
            </p>

            <MaskedStatement
              text={brandStatement.statement}
              shouldReduceMotion={shouldReduceMotion}
            />

            <motion.div
              variants={
                shouldReduceMotion
                  ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                  : { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.4 }
                  : { duration: 0.7, delay: 0.35, ease: EASE_OUT }
              }
              className="mt-8"
            >
              <RippleButton to="/history" variant="solid">
                Our history
              </RippleButton>
            </motion.div>
          </div>
        </motion.div>

        {/* 2. Photo Band (full container width, columns 1-12, sharp square corners, no border) */}
        <motion.div
          ref={photoRef}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW_VIEWPORT}
          className="relative mt-12 sm:mt-14 lg:mt-16"
        >
          {/* Wrapper 1: Clip-path curtain reveal only */}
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
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#E6DCD3] lg:aspect-[16/9]"
          >
            {/* Wrapper 2: Scroll parallax only */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: imageParallaxY }}
              className="relative -mt-[15px] h-[calc(100%+30px)] w-full will-change-transform"
            >
              {/* Inner image: Scale reveal only */}
              <motion.img
                src={brandStatement.image}
                alt={brandStatement.imageAlt}
                width={2726}
                height={1536}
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
                className="h-full w-full object-cover object-[76%_28%] will-change-transform lg:object-[50%_28%]"
              />
            </motion.div>

            {/* Faint caustic water light overlay (paused when off-screen, never obscures faces) */}
            {!shouldReduceMotion && isPhotoVisible && (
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

          {/* Compact Glass Card: 16px overlap below on mobile, 28px bottom-left overlap on desktop */}
          <motion.div
            variants={
              shouldReduceMotion
                ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.4 }
                : { duration: 0.75, delay: 0.4, ease: EASE_OUT }
            }
            className="relative z-10 -mt-4 ml-4 w-fit border border-[#2F4A5E]/15 bg-[#F5F6F7]/85 px-5 py-3.5 shadow-[0_16px_36px_rgba(47,74,94,0.14)] backdrop-blur-md sm:ml-6 lg:absolute lg:-bottom-7 lg:left-7 lg:ml-0 lg:mt-0 lg:px-5 lg:py-4"
          >
            <span className="block h-[2px] w-7 bg-[#A8C4D8]" aria-hidden="true" />
            <p className="mt-2 font-serif text-[clamp(22px,2vw,28px)] font-normal leading-none text-[#2F4A5E]">
              <CountUp
                from={0}
                to={brandStatement.yearsValue}
                duration={1.6}
                delay={0.4}
                startOnView
              />{' '}
              years
            </p>
            <p className="mt-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.13em] text-[#2F4A5E]/78">
              {brandStatement.caption}
            </p>
          </motion.div>
        </motion.div>

        {/* 3. Stat Row directly below photo */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW_VIEWPORT}
          className="mt-10 grid grid-cols-1 divide-y divide-[#2F4A5E]/15 border-y border-[#2F4A5E]/12 py-2 sm:mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-7 lg:mt-16"
        >
          {stats.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={
                shouldReduceMotion
                  ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                  : { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.35 }
                  : { duration: 0.65, delay: idx * 0.12, ease: EASE_OUT }
              }
              className="py-4 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0"
            >
              <p className="font-serif text-[clamp(22px,2.5vw,34px)] font-normal leading-[1.1] text-[#2F4A5E]">
                {item.value}
              </p>
              <p className="mt-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F4A5E]/80">
                {item.caption}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
