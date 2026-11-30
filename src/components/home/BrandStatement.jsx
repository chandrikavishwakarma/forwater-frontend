import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import Reveal from '../motion/Reveal.jsx'
import RippleButton from '../common/RippleButton.jsx'
import { siteData } from '../../data/siteData.js'

export default function BrandStatement() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { brandStatement } = siteData

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-28, 28])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F6F7] py-[clamp(80px,10vw,150px)] text-[#2F4A5E]"
    >
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left (7 columns): Large serif statement */}
          <div className="lg:col-span-7 lg:pr-6">
            <Reveal>
              <p className="mb-6 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
                <span className="h-px w-[34px] bg-[#A8C4D8]" aria-hidden="true" />
                <span>{brandStatement.eyebrow}</span>
              </p>

              <p className="font-serif text-[clamp(28px,3.6vw,50px)] font-normal leading-[1.18] tracking-[-0.015em] text-[#2F4A5E]">
                {brandStatement.statement}
              </p>

              <div className="mt-9">
                <RippleButton to="/history" variant="solid">
                  Our history
                </RippleButton>
              </div>
            </Reveal>
          </div>

          {/* Right (5 columns): Tall bleeding image with slow parallax + overlapping glass card */}
          <div className="relative lg:col-span-5">
            <div className="relative lg:w-[calc(100%+max(0px,(100vw-1240px)/2+clamp(20px,5vw,64px)))]">
              <div className="relative h-[440px] w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/10 bg-[#E6DCD3] sm:h-[540px] lg:h-[640px] lg:rounded-r-none">
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: imageParallaxY }}
                  className="h-[112%] w-full -translate-y-[6%] will-change-transform"
                >
                  <img
                    src={brandStatement.image}
                    alt={brandStatement.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#2F4A5E]/20 via-transparent to-[#F5F6F7]/15"
                />
              </div>

              {/* Overlapping floating glass card */}
              <Reveal
                delay={0.18}
                className="relative z-10 -mt-12 ml-4 mr-4 rounded-2xl border border-[#2F4A5E]/15 bg-[#F5F6F7]/80 px-7 py-6 shadow-[0_20px_48px_rgba(47,74,94,0.14)] backdrop-blur-md sm:ml-8 sm:mr-0 sm:w-fit lg:absolute lg:-left-12 lg:bottom-10 lg:mt-0"
              >
                <span className="block h-[2px] w-9 bg-[#A8C4D8]" aria-hidden="true" />
                <p className="mt-3 font-serif text-[clamp(32px,3vw,42px)] font-normal leading-none text-[#2F4A5E]">
                  {brandStatement.yearsLabel}
                </p>
                <p className="mt-2 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2F4A5E]/78">
                  {brandStatement.caption}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
