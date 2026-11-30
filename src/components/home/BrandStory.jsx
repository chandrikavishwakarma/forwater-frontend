import { motion, useReducedMotion } from 'framer-motion'
import SplitLines from '../animations/SplitLines.jsx'
import RippleButton from '../common/RippleButton.jsx'
import { company } from '../../data/siteContent.js'

const EASE_OUT = [0.22, 1, 0.36, 1]

const STORY_IMAGE =
  'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=80'

export default function BrandStory() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-[#E6DCD3] py-[clamp(72px,9vw,140px)] text-[#2F4A5E]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left (7 columns): Large serif statement with hero-style mask reveal */}
          <div className="lg:col-span-7 lg:pr-6">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.55, ease: EASE_OUT }}
              className="mb-6 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]"
            >
              <span className="h-px w-[34px] bg-[#A8C4D8]" aria-hidden="true" />
              <span>Contoocook Artesian Well Company</span>
            </motion.p>

            <SplitLines
              as="h2"
              triggerOnView
              lines={[
                "Since 1936, we've",
                'been bringing New',
                'Hampshire its water.',
              ]}
              underlineWord="1936"
              delay={0.08}
              stagger={0.15}
              duration={0.65}
              className="font-serif text-[clamp(34px,4.4vw,62px)] font-normal leading-[1.06] tracking-[-0.015em] text-[#2F4A5E]"
            />

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 16, filter: 'blur(4px)' }
              }
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.65, delay: 0.35, ease: EASE_OUT }
              }
              className="mt-7 max-w-[54ch] space-y-4 font-sans text-[clamp(17px,1.45vw,20px)] leading-[1.7] text-[#2F4A5E]/85"
            >
              <p>
                {company.name}, known as ForWater, helps New Hampshire homeowners and builders with
                water and well pump services grounded in three generations of local care.
              </p>
              <p>
                From drilling a new well to installing and servicing pump systems, hydrofracturing,
                water testing and filtration, one team looks after the whole path your water takes.
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.55, delay: 0.45, ease: EASE_OUT }
              }
              className="mt-8"
            >
              <RippleButton to="/history" variant="solid">
                Our history
              </RippleButton>
            </motion.div>
          </div>

          {/* Right (5 columns): Tall full-height image bleeding off the right screen edge */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.9, ease: EASE_OUT }
              }
              className="relative lg:w-[calc(100%+max(0px,(100vw-1240px)/2+clamp(20px,5vw,64px)))]"
            >
              <div className="relative h-[420px] w-full overflow-hidden bg-[#A8C4D8]/30 sm:h-[520px] lg:h-[640px]">
                <img
                  src={STORY_IMAGE}
                  alt="Clear flowing water surface representing New Hampshire artesian groundwater"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#2F4A5E]/20 via-transparent to-[#F5F6F7]/15"
                />
              </div>

              {/* Overlapping floating card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.6, delay: 0.3, ease: EASE_OUT }
                }
                className="relative z-10 -mt-10 ml-4 mr-4 border border-[#2F4A5E]/15 bg-[#F5F6F7]/95 px-6 py-5 shadow-[0_18px_40px_rgba(47,74,94,0.14)] backdrop-blur-md sm:ml-8 sm:mr-0 sm:w-fit lg:absolute lg:-left-12 lg:bottom-10 lg:mt-0"
              >
                <span className="block h-[2px] w-8 bg-[#A8C4D8]" aria-hidden="true" />
                <p className="mt-3 font-serif text-[24px] font-normal leading-tight text-[#2F4A5E]">
                  Est. 1936 · Henniker, NH
                </p>
                <p className="mt-1 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2F4A5E]/70">
                  First NH Water Well License
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
