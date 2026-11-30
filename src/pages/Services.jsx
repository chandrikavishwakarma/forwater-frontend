import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronDown, Check } from 'lucide-react'
import Seo from '../components/common/Seo.jsx'
import PageHero from '../components/common/PageHero.jsx'
import ClosingCTA from '../components/common/ClosingCTA.jsx'
import RippleButton from '../components/common/RippleButton.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import WaveDivider from '../components/motion/WaveDivider.jsx'
import { useInViewport } from '../lib/useInViewport.js'
import { siteData } from '../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]

const SERVICE_KEY_POINTS = {
  'well-drilling': [
    'Larger-sized artesian wells for higher yield at no extra cost',
    'Rotary bedrock drilling with anti-contamination steel casing',
    'Turnkey coordination for homeowners and NH builders',
  ],
  'pump-systems': [
    'Submersible well pump installation, pulling, and replacement',
    'Pre-charged pressure tanks and constant-pressure controls',
    'Service trucks stocked for rapid no-water restoration',
  ],
  hydrofracturing: [
    'Controlled high-pressure hydraulic fracturing of bedrock fissures',
    'Proven way to boost flow in existing low-yielding wells',
    'Often avoids the cost and disruption of drilling a new well',
  ],
  'testing-filtration': [
    'Water testing to understand minerals, hardness, and purity',
    'Whole-home Taste & Odor, Big Blue, and water softening systems',
    'Point-of-use Reverse Osmosis drinking water filtration',
  ],
  emergency: [
    '7-days-a-week emergency paging and rapid technician callback',
    'Diagnosing no-water and sudden low-pressure pump issues',
    'Serving Concord, Manchester, Henniker, and Southern/Central NH',
  ],
}

const HOW_WE_WORK = [
  {
    step: '01',
    title: 'Direct Assessment',
    text: 'Speak with our Henniker team about your property, flow goals, or urgent water issue.',
  },
  {
    step: '02',
    title: 'Site & System Plan',
    text: 'We inspect access, bedrock conditions, and existing equipment for a clear plan.',
  },
  {
    step: '03',
    title: 'Precision Field Work',
    text: 'Experienced crews drill, install, hydrofracture, or treat your water cleanly.',
  },
  {
    step: '04',
    title: 'Verified Flow',
    text: 'We test pressure, recovery, and water quality and stand behind every job.',
  },
]

const SERVICE_FAQS = [
  {
    q: 'How do I know whether I need a new well or hydrofracturing?',
    a: 'If you already have a bedrock well whose yield has dropped or can no longer keep up with household use, hydrofracturing can often open existing rock fissures to increase flow. Call us to talk through your well depth and history.',
  },
  {
    q: 'Who should I call first if my taps suddenly have no water?',
    a: 'If your home relies on a well and no faucets are flowing, call Contoocook Artesian Well Company first at (603) 428-6060. Most outages stem from the submersible pump system, switch, or tank.',
  },
  {
    q: 'Do you test well water before recommending filtration?',
    a: 'Yes. We offer water testing and filtration options so your treatment system—whether Taste & Odor, Big Blue, softening, or Reverse Osmosis—matches what is actually in your water.',
  },
  {
    q: 'Do you work with custom homebuilders as well as homeowners?',
    a: 'Yes. We partner closely with homeowners, realtors, and New Hampshire building contractors from initial site readiness through final pump and filtration commissioning.',
  },
]

export default function Services() {
  const { hash } = useLocation()
  const { services } = siteData
  const [activeId, setActiveId] = useState(services[0]?.id || 'well-drilling')
  const [openFaq, setOpenFaq] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const howWeWorkRef = useRef(null)
  const isHowWeWorkVisible = useInViewport(howWeWorkRef, '100px 0px')

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1)
      setActiveId(targetId)
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 150)
      return () => window.clearTimeout(timer)
    }
  }, [hash])

  useEffect(() => {
    const sections = services
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)

    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.4, 0.7] }
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [services])

  const jumpToService = (id) => {
    setActiveId(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <Seo
        title="Services"
        description="Water well drilling, pump system installation and service, hydrofracturing, water testing and filtration, and out-of-water emergency help in New Hampshire."
      />

      {/* Mini Hero */}
      <PageHero
        eyebrow="Services"
        title={'Wells, pumps and\nclean water, done properly.'}
        italicWord="properly"
        intro="Five ways we help New Hampshire properties get and keep a dependable water supply."
        breadcrumb={[{ label: 'Services' }]}
        waveFill="#F5F6F7"
      />

      {/* Alternating Service Story Rows + Sticky Side Index */}
      <section className="relative overflow-x-clip bg-[#F5F6F7] py-[clamp(64px,8vw,120px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Sticky Side Index (Desktop) */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28 rounded-2xl border border-[#2F4A5E]/12 bg-white/75 p-5 backdrop-blur-md">
                <p className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-[#2F4A5E]/80">
                  On This Page
                </p>
                <nav aria-label="Services on this page" className="flex flex-col gap-1.5">
                  {services.map((s, idx) => {
                    const isActive = activeId === s.id
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => jumpToService(s.id)}
                        className={`flex cursor-pointer items-baseline gap-3 rounded-xl border-0 px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2F4A5E] ${
                          isActive
                            ? 'bg-[#A8C4D8]/35 text-[#2F4A5E] translate-x-1'
                            : 'bg-transparent text-[#2F4A5E]/80 hover:bg-[#E6DCD3]/40 hover:text-[#2F4A5E]'
                        }`}
                      >
                        <span className="font-serif text-[15px] text-[#2B6285]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-sans text-[13px] font-semibold leading-snug">
                          {s.title}
                        </span>
                      </button>
                    )
                  })}
                </nav>
              </div>
            </aside>

            {/* Alternating Full-Width Story Rows */}
            <div className="space-y-20 lg:col-span-9 lg:space-y-28">
              {services.map((s, idx) => {
                const isEven = idx % 2 === 0
                const num = String(idx + 1).padStart(2, '0')
                const points = SERVICE_KEY_POINTS[s.id] || []

                return (
                  <article
                    key={s.id}
                    id={s.id}
                    style={{ scrollMarginTop: 112 }}
                    className="grid grid-cols-1 items-center gap-8 border-b border-[#2F4A5E]/12 pb-16 last:border-b-0 last:pb-0 md:grid-cols-12 md:gap-10"
                  >
                    {/* Image Side */}
      <Reveal
        className={`md:col-span-6 ${isEven ? 'md:order-1' : 'md:order-2'}`}
      >
        <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/12 bg-[#E6DCD3] shadow-[0_18px_48px_rgba(47,74,94,0.1)]">
          <img
            src={s.image}
            alt={s.alt}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              shouldReduceMotion ? '' : 'group-hover:scale-105'
            }`}
          />
                        {!shouldReduceMotion && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full border border-[#F5F6F7]/65 bg-[#A8C4D8]/20 opacity-0 transition-all duration-700 group-hover:scale-[2.2] group-hover:opacity-100"
                          />
                        )}
                      </div>
                    </Reveal>

                    {/* Content Side */}
                    <Reveal
                      delay={0.08}
                      className={`md:col-span-6 ${isEven ? 'md:order-2' : 'md:order-1'}`}
                    >
                      <span className="font-serif text-[44px] font-normal leading-none text-[#2B6285]">
                        {num}
                      </span>
                      <h2 className="mt-2 font-serif text-[clamp(28px,3.2vw,42px)] font-normal leading-[1.1] text-[#2F4A5E]">
                        {s.title}
                      </h2>
                      <p className="mt-4 font-sans text-[16.5px] leading-[1.7] text-[#2F4A5E]/85">
                        {s.long}
                      </p>

                      {points.length > 0 && (
                        <ul className="mt-5 space-y-2.5 list-none p-0">
                          {points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2.5 font-sans text-[14.5px] text-[#2F4A5E]/85"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#A8C4D8]/45 text-[#2F4A5E]">
                                <Check size={12} aria-hidden="true" />
                              </span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-7 flex flex-wrap gap-3">
                        <RippleButton to="/contact" variant="solid">
                          Ask about this
                        </RippleButton>
                        {s.to && (
                          <RippleButton to={s.to} variant="ghost">
                            Emergency details
                          </RippleButton>
                        )}
                      </div>
                    </Reveal>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#F5F6F7" fill="#E6DCD3" />

      {/* How We Work 4-Step Strip */}
      <section ref={howWeWorkRef} className="relative bg-[#E6DCD3] py-[clamp(72px,8vw,120px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <Reveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
                <span className="h-px w-8 bg-[#2F4A5E]/40" aria-hidden="true" />
                <span>How We Work</span>
              </p>
              <h2 className="font-serif text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.08] text-[#2F4A5E]">
                Clear steps from first call to flowing water.
              </h2>
            </div>
          </Reveal>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[8%] right-[8%] top-7 hidden h-[2px] overflow-hidden bg-[#2F4A5E]/15 lg:block"
            >
              {!shouldReduceMotion && isHowWeWorkVisible && (
                <motion.div
                  initial={{ x: '-40%' }}
                  animate={{ x: '120%' }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
                  className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#5A8CAF] to-[#A8C4D8]"
                />
              )}
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {HOW_WE_WORK.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.08}>
                  <div className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#2F4A5E]/20 bg-[#F5F6F7] font-serif text-[22px] text-[#2F4A5E] shadow-sm">
                    {item.step}
                  </div>
                  <h3 className="mt-5 font-serif text-[26px] font-normal text-[#2F4A5E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-[15px] leading-[1.65] text-[#2F4A5E]/82">
                    {item.text}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#E6DCD3" fill="#F5F6F7" flip />

      {/* FAQ Accordion */}
      <section className="bg-[#F5F6F7] py-[clamp(72px,8vw,120px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[960px] px-[clamp(20px,5vw,64px)]">
          <Reveal className="mb-10">
            <p className="mb-3 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
              <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
              <span>Common Questions</span>
            </p>
            <h2 className="font-serif text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.08] text-[#2F4A5E]">
              Not sure which service you need?
            </h2>
            <p className="mt-3 font-sans text-[16.5px] leading-[1.7] text-[#2F4A5E]/82">
              Describe what&apos;s happening and the team will point you the right way.
            </p>
          </Reveal>

          <div className="border-t border-[#2F4A5E]/15">
            {SERVICE_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.q} className="border-b border-[#2F4A5E]/15">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A5E]"
                  >
                    <span className="font-serif text-[clamp(22px,2.4vw,28px)] font-normal leading-snug text-[#2F4A5E]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`shrink-0 text-[#5A8CAF] transition-transform duration-300 ${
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
                            : { duration: 0.32, ease: EASE_OUT }
                        }
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 font-sans text-[16px] leading-[1.7] text-[#2F4A5E]/82">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <ClosingCTA topBg="#F5F6F7" />
    </>
  )
}
