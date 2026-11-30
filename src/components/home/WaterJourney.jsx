import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../motion/Reveal.jsx'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function WaterJourney() {
  const shouldReduceMotion = useReducedMotion()
  const { waterJourney } = siteData

  return (
    <section className="relative bg-[#F5F6F7] py-[clamp(80px,10vw,150px)] text-[#2F4A5E]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        {/* Section Header */}
        <Reveal className="mb-12 lg:mb-16">
          <div className="flex flex-col justify-between gap-4 border-b border-[#2F4A5E]/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
                <span className="h-px w-[34px] bg-[#A8C4D8]" aria-hidden="true" />
                <span>How a Well Works</span>
              </p>
              <h2 className="font-serif text-[clamp(30px,3.8vw,50px)] font-normal leading-[1.08] text-[#2F4A5E]">
                From site survey to clean water delivered.
              </h2>
            </div>
            <p className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F4A5E]/70">
              4-Step Aquifer Journey
            </p>
          </div>
        </Reveal>

        {/* Vertical Steps */}
        <div className="relative mt-12 lg:mt-8">
          {/* Background vertical track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-[2px] bg-[#2F4A5E]/14 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Water line revealing once on scroll into view */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 0 } : { scaleY: 0 }}
            whileInView={shouldReduceMotion ? { opacity: 1 } : { scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              shouldReduceMotion ? { duration: 0.3 } : { duration: 0.9, ease: EASE_OUT }
            }
            className="absolute bottom-0 left-4 top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#A8C4D8] via-[#5A8CAF] to-[#2F4A5E] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-16 md:space-y-24">
            {waterJourney.map((item, idx) => {
              const isEven = idx % 2 === 0

              return (
                <div
                  key={item.step}
                  className="relative grid grid-cols-1 items-center gap-8 pl-12 md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  {/* Step Node */}
                  <motion.span
                    aria-hidden="true"
                    initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0.75, opacity: 0.5 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={
                      shouldReduceMotion ? { duration: 0.3 } : { duration: 0.5, ease: EASE_OUT }
                    }
                    className="absolute left-[5px] top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#2F4A5E] bg-[#F5F6F7] shadow-sm md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#A8C4D8]" />
                  </motion.span>

                  {/* Text Column */}
                  <Reveal
                    className={`${
                      isEven ? 'md:order-1 md:pr-10 md:text-right' : 'md:order-2 md:pl-10 md:text-left'
                    }`}
                  >
                    <span className="inline-block border-b border-[#A8C4D8] pb-1 font-serif text-[26px] text-[#2B6285]">
                      Step {item.step}
                    </span>
                    <h3 className="mt-3 font-serif text-[clamp(28px,3vw,40px)] font-normal leading-[1.1] text-[#2F4A5E]">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 font-sans text-[16px] leading-[1.7] text-[#2F4A5E]/82 ${
                        isEven ? 'md:ml-auto md:max-w-[44ch]' : 'md:max-w-[44ch]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </Reveal>

                  {/* Alternating Image Column */}
                  <Reveal
                    delay={0.1}
                    className={`${isEven ? 'md:order-2 md:pl-10' : 'md:order-1 md:pr-10'}`}
                  >
                    <div className="group aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/12 bg-[#E6DCD3] shadow-[0_18px_44px_rgba(47,74,94,0.08)]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </Reveal>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
