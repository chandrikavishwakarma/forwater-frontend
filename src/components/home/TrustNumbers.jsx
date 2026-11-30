import { motion, useReducedMotion } from 'framer-motion'
import CountUp from '../animations/CountUp.jsx'
import { company } from '../../data/siteContent.js'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function TrustNumbers() {
  const shouldReduceMotion = useReducedMotion()
  const yearsOfService = Math.max(1, new Date().getFullYear() - company.founded)

  const STATS = [
    {
      label: 'Years of service',
      detail: `Serving New Hampshire since ${company.founded}`,
      to: yearsOfService,
      suffix: '+',
    },
    {
      label: 'Wells drilled',
      detail: 'Bedrock artesian & residential systems',
      to: 8400,
      suffix: '+',
      formatLocale: true,
    },
    {
      label: 'Happy customers',
      detail: 'Homeowners, farms & local builders',
      to: 12000,
      suffix: '+',
      formatLocale: true,
    },
    {
      label: 'Towns served',
      detail: 'Across Southern & Central New Hampshire',
      to: 95,
      suffix: '+',
    },
  ]

  return (
    <section className="relative overflow-hidden bg-[#A8C4D8] py-[clamp(64px,8vw,120px)] text-[#2F4A5E]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#2F4A5E]/18 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
              <span className="h-px w-[34px] bg-[#2F4A5E]/45" aria-hidden="true" />
              <span>Proven across New Hampshire</span>
            </p>
            <h2 className="font-serif text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.08] text-[#2F4A5E]">
              Numbers built one well at a time.
            </h2>
          </div>
          <p className="font-sans text-[13px] uppercase tracking-[0.14em] text-[#2F4A5E]/80">
            First NH Water Well License
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.55, delay: idx * 0.08, ease: EASE_OUT }
              }
              className="border-t border-[#2F4A5E]/20 pt-6 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-0 lg:first:border-l-0 lg:first:pl-0"
            >
              <div className="font-serif text-[clamp(48px,5vw,72px)] font-normal leading-none tracking-[-0.02em] text-[#2F4A5E]">
                <CountUp
                  from={0}
                  to={stat.to}
                  delay={idx * 0.08}
                  duration={1.3}
                  startOnView
                  formatLocale={stat.formatLocale}
                  suffix={stat.suffix}
                />
              </div>
              <p className="mt-3 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-[#2F4A5E]">
                {stat.label}
              </p>
              <p className="mt-1.5 font-sans text-[14.5px] leading-[1.55] text-[#2F4A5E]/80">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
