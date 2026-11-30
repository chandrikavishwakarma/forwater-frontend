import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../motion/Reveal.jsx'
import WaveDivider from '../motion/WaveDivider.jsx'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]

const LINK_BASE_CLASS =
  'relative inline-block pb-0.5 font-sans text-[14.5px] leading-[1.5] no-underline transition-colors duration-200 hover:text-[#2B6285] focus-visible:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B6285] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2B6285] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100'

const LINK_CLASS = `${LINK_BASE_CLASS} text-[#2F4A5E]/80`

function EmergencyPillLink({ to, children, shouldReduceMotion }) {
  const pillRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [ripple, setRipple] = useState({ x: 0, y: 0, size: 0, key: 0 })

  const handleEnter = (e) => {
    setHovered(true)
    if (shouldReduceMotion || !pillRef.current) return
    const rect = pillRef.current.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2.2
    setRipple((prev) => ({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      size,
      key: prev.key + 1,
    }))
  }

  return (
    <Link
      ref={pillRef}
      to={to}
      onMouseEnter={handleEnter}
      onMouseLeave={() => setHovered(false)}
      className="relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#5A8CAF] bg-transparent px-5 py-2.5 font-sans text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#2F4A5E] no-underline transition-colors duration-300 hover:border-[#2B6285]/70 hover:bg-[#A8C4D8] hover:text-[#1D3242] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B6285]"
    >
      {!shouldReduceMotion && hovered && ripple.size > 0 && (
        <motion.span
          key={ripple.key}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
          }}
          className="pointer-events-none absolute rounded-full bg-[#A8C4D8]"
        />
      )}
      <span className="relative z-10">{children}</span>
    </Link>
  )
}

export default function Footer() {
  const { company, nav, services } = siteData
  const shouldReduceMotion = useReducedMotion()

  return (
    <footer className="relative overflow-hidden bg-[#F5F6F7] bg-[linear-gradient(180deg,rgba(168,196,216,0.14)_0%,rgba(168,196,216,0.28)_100%)] text-[#2F4A5E]">
      {/* Animated wave transition blending from the dark navy CTA section above into the footer */}
      <div className="pointer-events-none relative z-20 -mt-px">
        <WaveDivider inline bg="transparent" fill="#1D3242" flipVertical />
      </div>

      {/* Main Compact Footer Content */}
      <div className="relative z-10 mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)] pb-6 pt-12 lg:pb-8 lg:pt-16">
        {/* Top Row: Mobile shows Phone & Emergency pill first; Desktop puts Logo left & Phone/Pill right */}
        <div className="grid grid-cols-1 items-start gap-8 border-b border-[#2F4A5E]/15 pb-8 lg:grid-cols-12 lg:items-center">
          {/* Phone + Emergency Pill Button (first on mobile, right on desktop) */}
          <div className="order-1 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5 lg:order-2 lg:col-span-6 lg:justify-end">
            <span className="inline-block overflow-hidden align-bottom">
              <motion.a
                href={company.phoneHref}
                initial={shouldReduceMotion ? { opacity: 0 } : { y: '105%', opacity: 0 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.35 }
                    : { duration: 0.75, ease: EASE_OUT }
                }
                className="relative inline-block pb-0.5 font-serif text-[clamp(1.75rem,2.8vw,2.4rem)] font-normal leading-none tracking-[-0.015em] text-[#2F4A5E] no-underline transition-colors hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B6285]"
              >
                {company.phone}
              </motion.a>
            </span>

            <EmergencyPillLink
              to="/no-water-or-pressure"
              shouldReduceMotion={shouldReduceMotion}
            >
              No water? Get emergency help
            </EmergencyPillLink>
          </div>

          {/* Logo + Small Company Line (second on mobile, left on desktop) */}
          <div className="order-2 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5 lg:order-1 lg:col-span-6">
            <Link
              to="/"
              aria-label={`${company.name}, home`}
              className="inline-block shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B6285]"
            >
              <img
                src="/images/logos/logo-primary-4477a2_1df4c20e8a1b449389f8903f59ca2869.png"
                alt="Contoocook Artesian Well Company logo"
                width={140}
                height={72}
                loading="lazy"
                decoding="async"
                className="block h-auto w-[124px] object-contain sm:w-[136px]"
              />
            </Link>
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]/85">
              {company.name} · Since {company.founded}
            </p>
          </div>
        </div>

        {/* Columns Row: Description (1-3), Explore (5-6), Services (7-9), Contact & Hours (10-12) */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={0} className="col-span-2 md:col-span-1 lg:col-span-3">
            <p className="max-w-[28ch] font-sans text-[15px] leading-[1.65] text-[#2F4A5E]/85">
              {company.tagline}
            </p>
          </Reveal>

          <div aria-hidden="true" className="hidden lg:col-span-1 lg:block" />

          {/* Explore (cols 5-6) */}
          <Reveal delay={0.1} className="col-span-1 lg:col-span-2">
            <nav aria-label="Explore">
              <h3 className="mb-3 font-serif text-[18px] font-normal text-[#2B6285]">
                Explore
              </h3>
              <ul className="m-0 grid list-none gap-2 p-0">
                {nav.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className={LINK_CLASS}>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          {/* Services (cols 7-9) */}
          <Reveal delay={0.2} className="col-span-1 lg:col-span-3">
            <nav aria-label="Services">
              <h3 className="mb-3 font-serif text-[18px] font-normal text-[#2B6285]">
                Services
              </h3>
              <ul className="m-0 grid list-none gap-2 p-0">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link to={s.href} className={LINK_CLASS}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          {/* Contact & Hours (cols 10-12) */}
          <Reveal delay={0.3} className="col-span-2 md:col-span-1 lg:col-span-3">
            <h3 className="mb-3 font-serif text-[18px] font-normal text-[#2B6285]">
              Contact &amp; Hours
            </h3>
            <address className="font-sans text-[14.5px] not-italic leading-[1.6] text-[#2F4A5E]/82">
              <div>
                <a href={company.phoneHref} className={`${LINK_BASE_CLASS} font-bold text-[#2F4A5E]`}>
                  {company.phone}
                </a>
              </div>
              <div className="mt-2 space-y-0.5">
                {company.fullAddress.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>
              <div className="mt-2">
                <a href={`mailto:${company.email}`} className={LINK_CLASS}>
                  {company.email}
                </a>
              </div>
            </address>

            <p className="mt-4 font-sans text-[14px] leading-[1.6] text-[#2F4A5E]/82">
              {company.hours.office}
              <br />
              {company.hours.emergency}
            </p>
          </Reveal>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col justify-between gap-3 border-t border-[#2F4A5E]/15 pt-5 font-sans text-[12.5px] leading-[1.5] text-[#1D3242]/80 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </span>
          <span>ForWater is the brand of {company.name}.</span>
        </div>
      </div>
    </footer>
  )
}
