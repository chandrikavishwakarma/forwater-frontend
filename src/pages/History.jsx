import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import Seo from '../components/common/Seo.jsx'
import PageHero from '../components/common/PageHero.jsx'
import ClosingCTA from '../components/common/ClosingCTA.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import WaveDivider from '../components/motion/WaveDivider.jsx'
import CountUp from '../components/animations/CountUp.jsx'
import { siteData, YEARS_IN_BUSINESS } from '../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]

const HISTORY_TIMELINE = [
  {
    year: '1936',
    eyebrow: 'Founding Roots',
    title: 'The story begins in Contoocook Valley.',
    paragraphs: [
      'Contoocook Artesian Well Company begins serving water needs in the Contoocook area of New Hampshire, building a reputation for showing up when families need water.',
    ],
    image: '/images/history/Contoocook Artesian Well Company_ History - Claude2.png',
    alt: 'Contoocook Artesian Well Company milestones timeline: 1936 founding, craftsmanship, family owned, dedicated service, and local heritage',
    aspectClass: 'aspect-[4/5]',
  },
  {
    year: '1960s',
    eyebrow: 'Wayne Patenaude, Owner',
    title: 'Local, family-owned, and still drilling.',
    paragraphs: [
      'Wayne Patenaude of Hopkinton, NH, purchased Contoocook Artesian Well Company from its original owner, who founded the business in 1936. Wayne has owned the business for more than 50 years, taking up the tradition of giving customers quality, old-fashioned service they could count on seven days a week.',
      'Today the team continues to drill water wells, install and service pump systems, and help customers with water testing, filtration and out-of-water emergencies.',
    ],
    image: '/images/history/contoocook-owner.png',
    alt: 'Wayne Patenaude, Owner of Contoocook Artesian Well Company',
    imgClass: 'object-cover object-[center_20%]',
    aspectClass: 'aspect-[4/5]',
  },
  {
    year: '1963',
    eyebrow: 'Community & Traditions',
    title: 'Water Wells and Ski Runs — Come Ski With Us.',
    paragraphs: [
      'In 1963, Wayne Patenaude began building Pats Peak Ski Area in Henniker, NH, with his brothers. By staying focused on pleasing the customer and making great snow, Pats Peak has become the #1 ski area within two hours drive of Boston. Choose us for your water business, and we’ll be sure to send you a pair of free ski passes to Pats Peak at Christmas to thank you.',
      'We enjoy relationships with some of New Hampshire’s finest building contractors and realtors. When we are rewarded with their business, we thank them in an exclusive program called “Drill with Us, Ski With Us.” Our valued customers from the building industry are rewarded with free skiing all season long at Pats Peak.',
    ],
    patsPeakLink: true,
    image: '/images/history/2people.png',
    alt: 'Contoocook Artesian Well Co. well drilling contractors in Hopkinton, NH',
    imgClass: 'object-cover object-[center_20%]',
  },
  {
    year: 'License #1',
    eyebrow: 'Vice President Rick Patenaude and his dog Chase',
    title: 'Always open when families need water.',
    paragraphs: [
      'Wayne’s son Rick Patenaude runs the company today. Rick recalls growing up at the family farm, and the phone would ring late at nights and on holidays, when frantic families were out of water or with a houseful of company. Wayne took the call and sent the service truck out right away.',
      '“Our business was always open, and that’s how people came to know they could count on us to get them water,” Rick recalls. It’s the same story today: 7 day service, a quality job, a fair price, and a name you can trust for over 70 years. We hold the very first New Hampshire Water Well License. We are a Patenaude family business and our name is on the line with every job we do.',
    ],
    image: '/images/history/contoocook-vice.png',
    alt: 'Vice President Rick Patenaude and his dog Chase',
    imgClass: 'object-cover object-[center_18%]',
    aspectClass: 'aspect-[4/5]',
  },
  {
    year: 'Today',
    eyebrow: 'Service Truck Heritage',
    title: 'Always there when customers need us.',
    paragraphs: [
      'From the earliest days operating historic drilling rigs like Keystone Driller #50 to our modern fleet, dependable service has been the cornerstone of Contoocook Artesian Well Company.',
      'That commitment to 7-day emergency response continues today across southern and central New Hampshire. Every generation brings new experiences, new challenges, and new milestones—our Heritage, our Promise.',
    ],
    image: '/images/history/truck.png',
    alt: 'Contoocook Artesian Well Co. vintage Keystone Driller #50 service truck rig',
    aspectClass: 'aspect-[4/5]',
  },
]

export default function History() {
  const { company } = siteData
  const timelineRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.72', 'end 0.78'],
  })

  const waterFillScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <>
      <Seo
        title="Our History"
        description={`Contoocook Artesian Well Company is a family-owned New Hampshire well company serving the region since ${company.founded}.`}
      />

      {/* Mini Hero */}
      <PageHero
        eyebrow="Our history"
        title={'Water work,\nhanded down.'}
        italicWord="down"
        intro={`A family-owned Henniker company that has been serving New Hampshire's water needs since ${company.founded}.`}
        breadcrumb={[{ label: 'Our History' }]}
        waveFill="#F5F6F7"
      />

      {/* Vertical Scroll Timeline from 1936 to Today */}
      <section className="relative bg-[#F5F6F7] py-[clamp(72px,9vw,136px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <div ref={timelineRef} className="relative">
            {/* Spine track */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-4 top-0 w-[2px] bg-[#2F4A5E]/14 md:left-1/2 md:-translate-x-1/2"
            />
            {/* Filling water line */}
            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: waterFillScaleY }}
              className="absolute bottom-0 left-4 top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#A8C4D8] via-[#5A8CAF] to-[#2F4A5E] md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-20 md:space-y-28">
              {HISTORY_TIMELINE.map((item, idx) => {
                const isEven = idx % 2 === 0

                return (
                  <div
                    key={item.year}
                    className="relative grid grid-cols-1 items-center gap-8 pl-12 md:grid-cols-2 md:gap-16 md:pl-0"
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0.7, opacity: 0.5 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.15, margin: '-50px' }}
                      transition={
                        shouldReduceMotion ? { duration: 0.3 } : { duration: 0.45, ease: EASE_OUT }
                      }
                      className="absolute left-[5px] top-8 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#2F4A5E] bg-[#F5F6F7] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#A8C4D8]" />
                    </motion.span>

                    {/* Copy + Huge Outlined Serif Year */}
                    <Reveal
                      className={`${
                        isEven
                          ? 'md:order-1 md:pr-10 md:text-right'
                          : 'md:order-2 md:pl-10 md:text-left'
                      }`}
                    >
                      <span
                        className="block font-serif text-[clamp(56px,7vw,98px)] font-normal leading-[0.88] tracking-[-0.02em]"
                        style={{
                          WebkitTextStroke: '1.25px #2F4A5E',
                          color: 'transparent',
                        }}
                      >
                        {item.year}
                      </span>

                      <p className="mt-4 font-sans text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#2B6285]">
                        {item.eyebrow}
                      </p>

                      <h2 className="mt-2 font-serif text-[clamp(28px,3.2vw,42px)] font-normal leading-[1.1] text-[#2F4A5E]">
                        {item.title}
                      </h2>

                      <div
                        className={`mt-4 space-y-3.5 font-sans text-[15.5px] leading-[1.7] text-[#2F4A5E]/85 ${
                          isEven ? 'md:ml-auto md:max-w-[48ch]' : 'md:max-w-[48ch]'
                        }`}
                      >
                        {item.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                        {item.patsPeakLink && (
                          <p>
                            <a
                              href="https://www.patspeak.com/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-1.5 font-semibold text-[#2F4A5E] no-underline transition-colors hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                            >
                              <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2B6285] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                                Visit Pats Peak Ski Area in Henniker, NH
                              </span>
                              <span
                                aria-hidden="true"
                                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                              >
                                →
                              </span>
                            </a>
                          </p>
                        )}
                      </div>
                    </Reveal>

                    {/* Image */}
                    <Reveal
                      delay={0.08}
                      className={`${isEven ? 'md:order-2 md:pl-10' : 'md:order-1 md:pr-10'}`}
                    >
                      <div
                        className={`group relative ${
                          item.aspectClass || 'aspect-[4/3]'
                        } w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/12 bg-[#E6DCD3] shadow-[0_18px_46px_rgba(47,74,94,0.1)]`}
                      >
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            shouldReduceMotion ? '' : 'group-hover:scale-105'
                          } ${item.imgClass || 'object-cover object-center'}`}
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
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#F5F6F7" fill="#1D3242" />

      {/* Full-Bleed "Family and craftsmanship" Section + Closing Stats Row */}
      <section className="relative overflow-hidden bg-[#1D3242] py-[clamp(80px,10vw,150px)] text-[#F5F6F7]">
        <img
          src="/images/history/2-people-history-hero.png"
          alt="Historical Contoocook Artesian Well Company crew and drilling rig truck in Hopkinton, NH"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(29,50,66,0.92)_0%,rgba(47,74,94,0.8)_55%,rgba(29,50,66,0.94)_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <Reveal className="max-w-3xl">
            <p className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]">
              <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
              <span>Family and craftsmanship</span>
            </p>
            <h2 className="font-serif text-[clamp(34px,4.4vw,60px)] font-normal leading-[1.08] text-[#F5F6F7]">
              Experience you can talk to.
            </h2>
            <p className="mt-5 font-sans text-[17.5px] leading-[1.7] text-[#F5F6F7]/85">
              “We are a Patenaude family business and our name is on the line with every job we do.”
              Questions about your well or water system? We&apos;re glad to help.
            </p>
          </Reveal>

          {/* Closing Stats Row with Counters */}
          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal delay={0.04} className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <div className="font-serif text-[clamp(44px,4.5vw,64px)] leading-none text-[#A8C4D8]">
                <CountUp from={0} to={YEARS_IN_BUSINESS} duration={1.2} startOnView />
              </div>
              <p className="mt-3 font-sans text-[12px] font-bold uppercase tracking-[0.15em] text-[#F5F6F7]">
                Years in New Hampshire
              </p>
            </Reveal>

            <Reveal delay={0.1} className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <div className="font-serif text-[clamp(44px,4.5vw,64px)] leading-none text-[#A8C4D8]">
                #<CountUp from={0} to={1} duration={0.8} startOnView />
              </div>
              <p className="mt-3 font-sans text-[12px] font-bold uppercase tracking-[0.15em] text-[#F5F6F7]">
                First NH Water Well License
              </p>
            </Reveal>

            <Reveal delay={0.16} className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <div className="font-serif text-[clamp(44px,4.5vw,64px)] leading-none text-[#A8C4D8]">
                <CountUp from={0} to={3} duration={0.9} startOnView />
              </div>
              <p className="mt-3 font-sans text-[12px] font-bold uppercase tracking-[0.15em] text-[#F5F6F7]">
                Patenaude Generations
              </p>
            </Reveal>

            <Reveal delay={0.22} className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <div className="font-serif text-[clamp(44px,4.5vw,64px)] leading-none text-[#A8C4D8]">
                <CountUp from={0} to={7} duration={1.0} startOnView suffix="/7" />
              </div>
              <p className="mt-3 font-sans text-[12px] font-bold uppercase tracking-[0.15em] text-[#F5F6F7]">
                Days a Week Service
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingCTA topBg="#1D3242" />
    </>
  )
}
