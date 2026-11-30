import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CircleDot, MapPin, Phone } from 'lucide-react'
import Seo from '../components/common/Seo.jsx'
import PageHero from '../components/common/PageHero.jsx'
import ClosingCTA from '../components/common/ClosingCTA.jsx'
import RippleButton from '../components/common/RippleButton.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import WaveDivider from '../components/motion/WaveDivider.jsx'
import { useInViewport } from '../lib/useInViewport.js'
import { company, emergencyChecklist } from '../data/siteContent.js'

const NH_TOWNS = [
  { name: 'Henniker', note: 'Home base & 7-day dispatch yard', x: 185, y: 218 },
  { name: 'Hopkinton', note: 'Contoocook Valley & founding roots', x: 208, y: 205 },
  { name: 'Concord', note: 'Capital region & Merrimack County', x: 235, y: 192 },
  { name: 'Bow', note: 'Residential wells & pump upgrades', x: 242, y: 215 },
  { name: 'Hillsborough', note: 'Bedrock drilling & hydrofracturing', x: 152, y: 230 },
  { name: 'Weare', note: 'Submersible pumps & tank replacements', x: 202, y: 248 },
  { name: 'Goffstown', note: 'Emergency water & filtration', x: 224, y: 268 },
  { name: 'Manchester', note: 'Greater Manchester residential & builders', x: 248, y: 278 },
  { name: 'Bedford', note: 'Custom builds & constant-pressure systems', x: 238, y: 295 },
  { name: 'Keene', note: 'Monadnock region emergency coverage', x: 112, y: 278 },
]

export default function Emergency() {
  const [activeTown, setActiveTown] = useState(NH_TOWNS[0])
  const shouldReduceMotion = useReducedMotion()
  const mapSectionRef = useRef(null)
  const isMapVisible = useInViewport(mapSectionRef, '100px 0px')

  return (
    <>
      <Seo
        title="No Water or Low Pressure"
        description="Out of water or dealing with low pressure in New Hampshire? Contoocook Artesian Well Company can help with well pump and water system problems."
      />

      {/* Mini Hero */}
      <PageHero
        eyebrow="No water or low pressure"
        title={"No water? Let's\nfind the solution."}
        italicWord="solution"
        intro="When your water stops flowing or pressure drops unexpectedly, the quickest step is to talk to someone who works on wells and pumps every day."
        breadcrumb={[{ label: 'No Water / Low Pressure' }]}
        waveFill="#F5F6F7"
      >
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={company.phoneHref}
            className="group inline-flex items-center gap-3 font-serif text-[clamp(26px,3vw,38px)] text-[#2F4A5E] no-underline transition-colors hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
          >
            <Phone size={22} className="text-[#2F4A5E]" aria-hidden="true" />
            <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2B6285] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
              {company.phone}
            </span>
          </a>
          <RippleButton to="/contact" variant="aqua">
            Request emergency service
          </RippleButton>
        </div>
      </PageHero>

      {/* Common Signs Split */}
      <section className="bg-[#F5F6F7] py-[clamp(72px,9vw,132px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
                <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
                <span>Does this sound familiar?</span>
              </p>
              <h2 className="font-serif text-[clamp(30px,3.8vw,50px)] font-normal leading-[1.08] text-[#2F4A5E]">
                Common signs of a water supply problem.
              </h2>

              <ul className="mt-8 divide-y divide-[#2F4A5E]/14 border-t border-[#2F4A5E]/14 list-none p-0">
                {emergencyChecklist.map((c) => (
                  <li key={c} className="flex items-start gap-4 py-5 font-sans text-[16.5px] leading-relaxed text-[#2F4A5E]">
                    <CircleDot size={16} className="mt-1 shrink-0 text-[#5A8CAF]" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/12 bg-[#E6DCD3] shadow-[0_20px_50px_rgba(47,74,94,0.1)]">
                <img
                  src="/images/vecteezy_irrigation-water-flow-from-pipe-to-canal-for-agriculture-fields_17775422 (1).jpg"
                  alt="Water flowing through pressurized pump pipe"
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
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#F5F6F7" fill="#1D3242" />

      {/* Three Calm Steps (Dark Navy) */}
      <section className="bg-[#1D3242] py-[clamp(72px,9vw,132px)] text-[#F5F6F7]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <Reveal className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]">
              <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
              <span>What to do</span>
            </p>
            <h2 className="font-serif text-[clamp(30px,3.8vw,50px)] font-normal leading-[1.08] text-[#F5F6F7]">
              Three calm steps while you wait for help.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Call us',
                text: "Phone the team and describe what you're seeing. Not every problem can be diagnosed over the phone, but it's the fastest way to get help moving.",
              },
              {
                num: '02',
                title: 'Note the details',
                text: 'When did it start? Is it every tap or only some? Did it follow a power cut or storm? These details help.',
              },
              {
                num: '03',
                title: 'Leave repairs to the pros',
                text: "Well and pump systems involve electricity and pressurised equipment. Don't open or repair them yourself.",
              },
            ].map((step, idx) => (
              <Reveal
                key={step.num}
                delay={idx * 0.08}
                className="rounded-3xl border border-white/14 bg-white/[0.04] p-8"
              >
                <span className="font-serif text-[48px] leading-none text-[#A8C4D8]">
                  {step.num}
                </span>
                <h3 className="mt-4 font-serif text-[28px] font-normal text-[#F5F6F7]">
                  {step.title}
                </h3>
                <p className="mt-3 font-sans text-[15.5px] leading-[1.7] text-[#F5F6F7]/78">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#1D3242" fill="#F5F6F7" flip />

      {/* Interactive NH Service Area Section */}
      <section ref={mapSectionRef} className="bg-[#F5F6F7] py-[clamp(72px,9vw,132px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <p className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
                <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
                <span>Service Area</span>
              </p>
              <h2 className="font-serif text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.08] text-[#2F4A5E]">
                Emergency dispatch across Southern &amp; Central New Hampshire.
              </h2>
              <p className="mt-4 font-sans text-[16px] leading-[1.7] text-[#2F4A5E]/82">
                Hover or select a community below to highlight our regional dispatch coverage from
                our yard in Henniker.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {NH_TOWNS.map((town) => {
                  const isActive = activeTown.name === town.name
                  return (
                    <button
                      key={town.name}
                      type="button"
                      onMouseEnter={() => setActiveTown(town)}
                      onClick={() => setActiveTown(town)}
                      onFocus={() => setActiveTown(town)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 font-sans text-[13px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2F4A5E] ${
                        isActive
                          ? 'border-[#2F4A5E] bg-[#2F4A5E] text-[#F5F6F7]'
                          : 'border-[#2F4A5E]/20 bg-white text-[#2F4A5E] hover:border-[#5A8CAF]'
                      }`}
                    >
                      <MapPin size={13} aria-hidden="true" />
                      <span>{town.name}</span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#2F4A5E]/12 bg-[#E6DCD3]/55 px-5 py-4">
                <p className="font-serif text-[22px] text-[#2F4A5E]">{activeTown.name}, NH</p>
                <p className="mt-1 font-sans text-[14px] text-[#2F4A5E]/80">{activeTown.note}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/12 bg-[#E6DCD3] shadow-[0_20px_50px_rgba(47,74,94,0.1)]">
                <img
                  src="/images/map2.jpg"
                  alt="Southern and central New Hampshire service area map"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <svg viewBox="0 0 400 360" className="absolute inset-0 h-full w-full">
                  {NH_TOWNS.map((town) => {
                    const isActive = activeTown.name === town.name
                    return (
                      <g key={town.name}>
                        {isActive && !shouldReduceMotion && isMapVisible && (
                          <motion.circle
                            cx={town.x}
                            cy={town.y}
                            r="18"
                            fill="#A8C4D8"
                            initial={{ scale: 0.5, opacity: 0.7 }}
                            animate={{ scale: 1.5, opacity: 0 }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                        )}
                        <circle
                          cx={town.x}
                          cy={town.y}
                          r={isActive ? 7 : 4}
                          fill={isActive ? '#2F4A5E' : '#A8C4D8'}
                          stroke="#F5F6F7"
                          strokeWidth="1.5"
                        />
                      </g>
                    )
                  })}
                </svg>

                <div className="absolute bottom-5 left-5 rounded-xl border border-[#2F4A5E]/15 bg-[#F5F6F7]/90 px-4 py-2.5 backdrop-blur-md">
                  <p className="font-serif text-[20px] leading-none text-[#2F4A5E]">
                    {activeTown.name}, NH
                  </p>
                  <p className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2B6285]">
                    7-Day Dispatch Zone
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#F5F6F7" fill="#E6DCD3" />

      {/* Services That Bring Water Back */}
      <section className="bg-[#E6DCD3] py-[clamp(72px,9vw,132px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="group aspect-[5/4] w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/12 bg-[#F5F6F7]">
                <img
                  src="/images/water-emer.jpg"
                  alt="Water running from a tap"
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    shouldReduceMotion ? '' : 'group-hover:scale-105'
                  }`}
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <h2 className="font-serif text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.08] text-[#2F4A5E]">
                Services that bring water back.
              </h2>
              <p className="mt-4 font-sans text-[16.5px] leading-[1.7] text-[#2F4A5E]/85">
                We help with low water pressure solutions, installing and servicing pump systems,
                drilling new water wells, hydrofracturing, and water testing and filtration.
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <RippleButton to="/services" variant="solid">
                  View all services
                </RippleButton>
                <RippleButton to="/contact" variant="ghost">
                  Send us a message
                </RippleButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingCTA topBg="#E6DCD3" />
    </>
  )
}
