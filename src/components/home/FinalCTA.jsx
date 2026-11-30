import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import { useInViewport } from '../../lib/useInViewport.js'
import { siteData } from '../../data/siteData.js'

const CTA_WATER_BASE =
  'https://images.unsplash.com/photo-1527066236128-2ff79f7b9705?auto=format&fit=crop&q=70&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'

const EASE_OUT = [0.22, 1, 0.36, 1]

function PointerFollowCTAButton({ to, children, shouldReduceMotion }) {
  const containerRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [rippleSize, setRippleSize] = useState(0)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 260, damping: 24 })
  const springY = useSpring(rawY, { stiffness: 260, damping: 24 })

  const updatePointer = (e) => {
    if (shouldReduceMotion || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2.4
    if (size !== rippleSize) setRippleSize(size)
    rawX.set(e.clientX - rect.left - size / 2)
    rawY.set(e.clientY - rect.top - size / 2)
  }

  return (
    <Link
      ref={containerRef}
      to={to}
      onMouseEnter={(e) => {
        setHovered(true)
        updatePointer(e)
      }}
      onMouseMove={updatePointer}
      onMouseLeave={() => setHovered(false)}
      className="relative inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-[2px] border border-[#A8C4D8] bg-[#A8C4D8] px-[26px] py-4 font-sans text-[12.5px] font-semibold uppercase leading-none tracking-[0.14em] text-[#2F4A5E] no-underline transition-colors duration-300 hover:border-[#2F4A5E]/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C4D8]"
    >
      {!shouldReduceMotion && hovered && rippleSize > 0 && (
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 0.45 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          style={{
            x: springX,
            y: springY,
            left: 0,
            top: 0,
            width: rippleSize,
            height: rippleSize,
          }}
          className="pointer-events-none absolute rounded-full bg-[#F5F6F7]"
        />
      )}
      <span className="relative z-10">{children}</span>
      <motion.span
        aria-hidden="true"
        className="relative z-10 inline-flex items-center"
        animate={shouldReduceMotion ? { x: 0 } : { x: hovered ? 4 : 0 }}
        transition={{ duration: 0.25, ease: EASE_OUT }}
      >
        <ArrowRight size={16} />
      </motion.span>
    </Link>
  )
}

export default function FinalCTA() {
  const { company } = siteData
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isVisible = useInViewport(sectionRef, '120px 0px')

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1D3242] py-[clamp(96px,12vw,170px)] text-[#F5F6F7]"
    >
      {/* Full-width water background with slow subtle zoom (1.0 -> 1.06 over 20s, paused off-screen) */}
      <motion.img
        src={`${CTA_WATER_BASE}&w=1280`}
        srcSet={`${CTA_WATER_BASE}&w=640 640w, ${CTA_WATER_BASE}&w=1280 1280w, ${CTA_WATER_BASE}&w=1920 1920w`}
        sizes="100vw"
        width={1920}
        height={1080}
        alt="Clear running water"
        loading="lazy"
        decoding="async"
        animate={shouldReduceMotion || !isVisible ? undefined : { scale: [1, 1.06] }}
        transition={
          shouldReduceMotion || !isVisible
            ? undefined
            : { duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
        }
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35 will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(29,50,66,0.94)_0%,rgba(47,74,94,0.88)_55%,rgba(29,50,66,0.95)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <Reveal>
          <p className="mb-5 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]">
            <span className="h-px w-[34px] bg-[#A8C4D8]" aria-hidden="true" />
            <span>{company.hours.emergency}</span>
          </p>

          <h2 className="max-w-[16ch] font-serif text-[clamp(40px,6vw,84px)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F6F7]">
            Let&apos;s keep your water flowing
          </h2>

          <p className="mt-6 max-w-[48ch] font-sans text-[clamp(17px,1.5vw,20px)] leading-[1.7] text-[#F5F6F7]/84">
            Whether you are planning a new artesian well, upgrading filtration, or facing an
            out-of-water emergency, talk directly with our Henniker team.
          </p>

          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
            <PointerFollowCTAButton to="/contact" shouldReduceMotion={shouldReduceMotion}>
              Request service
            </PointerFollowCTAButton>

            <a
              href={company.phoneHref}
              className="group inline-flex items-center gap-3.5 font-serif text-[clamp(30px,3.6vw,46px)] font-normal leading-none text-[#F5F6F7] no-underline transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C4D8]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#A8C4D8]/45 bg-[#A8C4D8]/15 text-[#A8C4D8] transition-transform duration-300 group-hover:scale-105">
                <Phone size={20} aria-hidden="true" />
              </span>
              <span className="border-b border-[#A8C4D8]/55 pb-1">{company.phone}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
