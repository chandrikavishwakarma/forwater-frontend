import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { Droplet } from 'lucide-react'
import SplitText from '../motion/SplitText.jsx'
import WaveDivider from '../motion/WaveDivider.jsx'
import RippleButton from '../common/RippleButton.jsx'
import HeroVideo from '../common/HeroVideo.jsx'
import CountUp from '../animations/CountUp.jsx'
import { useInViewport } from '../../lib/useInViewport.js'
import { company } from '../../data/siteContent.js'

const EASE_OUT = [0.22, 1, 0.36, 1]
const VIDEO_SPEED = 0.8

function MagneticHeroWrap({ children, shouldReduceMotion, className = '' }) {
  const wrapRef = useRef(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 220, damping: 18 })
  const y = useSpring(rawY, { stiffness: 220, damping: 18 })

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !wrapRef.current) return
    const rect = wrapRef.current.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    rawX.set(Math.max(-8, Math.min(8, nx * 8)))
    rawY.set(Math.max(-8, Math.min(8, ny * 8)))
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  const heroRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isVisible = useInViewport(heroRef, '80px 0px')

  // Very subtle mouse parallax on background (max 12px)
  const rawParallaxX = useMotionValue(0)
  const rawParallaxY = useMotionValue(0)
  const parallaxX = useSpring(rawParallaxX, { stiffness: 45, damping: 24 })
  const parallaxY = useSpring(rawParallaxY, { stiffness: 45, damping: 24 })

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    rawParallaxX.set(Math.max(-12, Math.min(12, -nx * 24)))
    rawParallaxY.set(Math.max(-12, Math.min(12, -ny * 20)))
  }

  const handleMouseLeave = () => {
    rawParallaxX.set(0)
    rawParallaxY.set(0)
  }

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative grid min-h-[100svh] overflow-hidden bg-[#E6DCD3] text-[#2F4A5E]"
    >
      {/* 1. Background video: scale 1.08 -> settles to 1 + subtle mouse parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={shouldReduceMotion ? undefined : { x: parallaxX, y: parallaxY }}
          className="h-full w-full scale-[1.03] will-change-transform"
        >
          <motion.div
            initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={
              shouldReduceMotion ? { duration: 0 } : { duration: 1.8, ease: EASE_OUT }
            }
            className="h-full w-full will-change-transform"
          >
            <HeroVideo
              playbackRate={VIDEO_SPEED}
              className="pointer-events-none block h-full w-full object-cover object-center"
            />
          </motion.div>
        </motion.div>

        {/* Mist/white gradient scrim on the left fading to transparent on the right for crisp readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(245,246,247,0.88)_0%,rgba(245,246,247,0.78)_55%,rgba(230,220,211,0.90)_100%)] md:bg-[linear-gradient(90deg,rgba(245,246,247,0.88)_0%,rgba(245,246,247,0.72)_40%,rgba(168,196,216,0.24)_68%,transparent_100%)]"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col justify-end self-end px-[clamp(20px,5vw,64px)] pb-28 pt-[calc(76px+40px)] text-left sm:pb-32">
        {/* 2. Eyebrow text fades in first */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.35 }
              : { duration: 0.75, delay: 0.15, ease: EASE_OUT }
          }
          className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]"
        >
          <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
          <span>Since {company.founded} · Henniker, NH</span>
        </motion.p>

        {/* 3. Headline revealed line by line via SplitText with italic serif "experience" + left-to-right aqua underline */}
        <SplitText
          as="h1"
          text={'Reliable\nwater, built on\nexperience.'}
          mode="words"
          trigger="mount"
          delay={0.35}
          stagger={0.06}
          duration={0.9}
          italicWord="experience"
          underlineWord="experience"
          className="max-w-[17ch] font-serif text-[clamp(34px,5.2vw,78px)] font-normal leading-[1.06] tracking-[-0.01em] text-[#2F4A5E]"
        />

        {/* 4. Sub-text fades up */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.35 }
              : { duration: 0.8, delay: 1.0, ease: EASE_OUT }
          }
          className="mt-5 max-w-[56ch] font-sans text-[clamp(18px,1.5vw,21px)] font-medium leading-[1.7] text-[#2F4A5E]"
        >
          Well drilling, pump systems and dependable service to keep your water flowing across New
          Hampshire.
        </motion.p>

        {/* 5. Both buttons stagger in (with subtle magnetic hover toward pointer, up to 8px) */}
        <div className="mt-6 flex flex-wrap gap-3.5">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.35 }
                : { duration: 0.7, delay: 1.22, ease: EASE_OUT }
            }
            className="w-full sm:w-auto"
          >
            <MagneticHeroWrap shouldReduceMotion={shouldReduceMotion} className="w-full sm:w-auto">
              <RippleButton
                to="/services"
                variant="aqua"
                className="w-full justify-between sm:w-auto"
              >
                Explore our services
              </RippleButton>
            </MagneticHeroWrap>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.35 }
                : { duration: 0.7, delay: 1.36, ease: EASE_OUT }
            }
            className="w-full sm:w-auto"
          >
            <MagneticHeroWrap shouldReduceMotion={shouldReduceMotion} className="w-full sm:w-auto">
              <RippleButton
                to="/contact"
                variant="ghost"
                className="w-full justify-between sm:w-auto"
              >
                Request service
              </RippleButton>
            </MagneticHeroWrap>
          </motion.div>
        </div>

        {/* 6. Bottom info strip: thin line draws across first, then columns slide up */}
        <div className="mt-[clamp(28px,3.5vw,36px)]">
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 0, scaleX: 1 } : { scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.35 }
                : { duration: 0.7, delay: 1.48, ease: EASE_OUT }
            }
            className="h-px w-full origin-left bg-[#2F4A5E]/22"
          />

          <div className="flex flex-wrap justify-start gap-x-[clamp(24px,5vw,72px)] gap-y-5 pt-[18px] text-left font-sans text-[14px] text-[#2F4A5E]">
            <motion.span
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.35 }
                  : { duration: 0.65, delay: 1.64, ease: EASE_OUT }
              }
            >
              <b className="block font-serif text-[22px] font-normal text-[#2F4A5E]">
                Henniker, NH
              </b>
              Our home base
            </motion.span>

            <motion.span
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.35 }
                  : { duration: 0.65, delay: 1.74, ease: EASE_OUT }
              }
            >
              <b className="block font-serif text-[22px] font-normal text-[#2F4A5E]">
                Since <CountUp from={1900} to={company.founded} delay={1.74} duration={0.85} />
              </b>
              Serving New Hampshire
            </motion.span>

            <motion.span
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.35 }
                  : { duration: 0.65, delay: 1.84, ease: EASE_OUT }
              }
            >
              <a
                href={company.phoneHref}
                className="block rounded-[2px] text-[#2F4A5E] no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
              >
                <b className="block font-serif text-[22px] font-normal text-[#2F4A5E]">
                  {company.phone}
                </b>
                Call us directly
              </a>
            </motion.span>
          </div>
        </div>
      </div>

      {/* Animated scroll indicator at bottom centre */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          shouldReduceMotion
            ? { duration: 0.35 }
            : { duration: 0.7, delay: 2.1, ease: EASE_OUT }
        }
        className="pointer-events-none absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1 sm:bottom-9"
      >
        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#2F4A5E]">
          Scroll
        </span>
        <motion.span
          animate={shouldReduceMotion || !isVisible ? undefined : { y: [0, 5, 0] }}
          transition={
            shouldReduceMotion || !isVisible
              ? undefined
              : { duration: 2.0, repeat: Infinity, ease: 'easeInOut' }
          }
          className="inline-flex text-[#2F4A5E]"
        >
          <Droplet size={15} strokeWidth={1.9} className="fill-[#A8C4D8]/60" aria-hidden="true" />
        </motion.span>
      </motion.div>

      {/* WaveDivider flowing into the next section (#F5F6F7) */}
      <WaveDivider fill="#F5F6F7" />
    </section>
  )
}
