import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

const EASE_OUT = [0.22, 1, 0.36, 1]

const MILESTONES = [
  {
    year: '1936',
    title: 'First wells drilled in the Contoocook Valley',
    text: 'Contoocook Artesian Well Company begins serving rural New Hampshire homesteads, farms, and builders with dependable artesian groundwater.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    alt: 'Rural New Hampshire valley landscape at sunrise',
  },
  {
    year: '1950s',
    title: 'First New Hampshire Water Well License',
    text: 'Establishing strict anti-contamination casing standards and earning License #1 while answering emergency calls seven days a week.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    alt: 'Granite ridges and bedrock formations in New Hampshire',
  },
  {
    year: '1970s',
    title: 'High-capacity rotary rigs & deeper aquifers',
    text: 'Modernizing field operations to drill larger-sized bedrock wells that store greater reserve volume and yield cleaner water.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80',
    alt: 'Heavy drilling machinery and field engineering crew',
  },
  {
    year: '1990s',
    title: 'Pump engineering, hydrofracturing & filtration',
    text: 'Expanding beyond drilling into submersible pump systems, yield-boosting hydrofracturing, and whole-home water testing and treatment.',
    image:
      'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1000&q=80',
    alt: 'Crystal clear drinking water poured into glass',
  },
  {
    year: 'Today',
    title: 'Three generations serving Southern & Central NH',
    text: 'Based in Henniker, our family team continues to keep water flowing across Concord, Manchester, and surrounding New Hampshire towns.',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    alt: 'Misty New Hampshire hills and forest watershed',
  },
]

export default function HistoryTimeline() {
  const timelineRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.75'],
  })

  const waterFillScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="relative overflow-hidden bg-[#E6DCD3] py-[clamp(72px,9vw,140px)] text-[#2F4A5E]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-left md:text-center">
          <p className="mb-5 inline-flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
            <span className="h-px w-[34px] bg-[#A8C4D8]" aria-hidden="true" />
            <span>Our history &amp; experience</span>
          </p>
          <h2 className="font-serif text-[clamp(32px,4.2vw,56px)] font-normal leading-[1.06] tracking-[-0.015em] text-[#2F4A5E]">
            Nearly a century of New Hampshire water work.
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] font-sans text-[17px] leading-[1.7] text-[#2F4A5E]/82">
            Scroll through the milestones that shaped Contoocook Artesian Well Company from 1936 to
            today.
          </p>
        </div>

        {/* Vertical Timeline with Scroll-Filling Water Line */}
        <div ref={timelineRef} className="relative mt-16 md:mt-20">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-[2px] bg-[#2F4A5E]/15 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-driven filling water line */}
          <motion.div
            aria-hidden="true"
            style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: waterFillScaleY }}
            className="absolute bottom-0 left-4 top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#A8C4D8] via-[#5A8CAF] to-[#2F4A5E] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-16 md:space-y-24">
            {MILESTONES.map((item, idx) => {
              const isEven = idx % 2 === 0

              return (
                <div
                  key={item.year}
                  className="relative grid grid-cols-1 items-center gap-8 pl-12 md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  {/* Water node marker on spine */}
                  <motion.span
                    aria-hidden="true"
                    initial={shouldReduceMotion ? false : { scale: 0.6, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, ease: EASE_OUT }}
                    className="absolute left-[7px] top-6 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#2F4A5E] bg-[#F5F6F7] shadow-sm md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#A8C4D8]" />
                  </motion.span>

                  {/* Copy Column */}
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, x: isEven ? -24 : 24 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.6, ease: EASE_OUT }
                    }
                    className={`${isEven ? 'md:order-1 md:pr-8 md:text-right' : 'md:order-2 md:pl-8 md:text-left'}`}
                  >
                    <span className="inline-block border-b border-[#A8C4D8] pb-1 font-serif text-[28px] font-normal leading-none text-[#5A8CAF]">
                      {item.year}
                    </span>
                    <h3 className="mt-3 font-serif text-[clamp(26px,2.8vw,36px)] font-normal leading-[1.12] text-[#2F4A5E]">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 font-sans text-[16px] leading-[1.7] text-[#2F4A5E]/82 ${
                        isEven ? 'md:ml-auto md:max-w-[44ch]' : 'md:max-w-[44ch]'
                      }`}
                    >
                      {item.text}
                    </p>
                  </motion.div>

                  {/* Image Column */}
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, x: isEven ? 24 : -24 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.65, delay: 0.08, ease: EASE_OUT }
                    }
                    className={`${isEven ? 'md:order-2 md:pl-8' : 'md:order-1 md:pr-8'}`}
                  >
                    <div className="group relative aspect-[16/10] w-full overflow-hidden border border-[#2F4A5E]/12 bg-[#F5F6F7]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
