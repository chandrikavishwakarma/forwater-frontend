import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import CountUp from '../animations/CountUp.jsx'
import { siteData } from '../../data/siteData.js'

export default function ExperienceAndTrust() {
  const { trustStats, milestones } = siteData

  return (
    <section className="relative overflow-hidden bg-[#1D3242] py-[clamp(80px,10vw,150px)] text-[#F5F6F7]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        {/* Heading */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]">
                <span className="h-px w-[34px] bg-[#A8C4D8]" aria-hidden="true" />
                <span>Experience &amp; Trust</span>
              </p>
              <h2 className="max-w-[18ch] font-serif text-[clamp(32px,4vw,54px)] font-normal leading-[1.08] text-[#F5F6F7]">
                Decades of proven work beneath New Hampshire.
              </h2>
            </div>

            <Link
              to="/history"
              className="group inline-flex items-center gap-2 font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C4D8] no-underline transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C4D8]"
            >
              <span className="border-b border-[#A8C4D8]/50 pb-0.5">Explore full history</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        {/* Animated Counters */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {trustStats.map((stat, idx) => (
            <Reveal
              key={stat.id}
              delay={idx * 0.08}
              className="rounded-3xl border border-white/12 bg-white/[0.04] p-7 backdrop-blur-sm"
            >
              <div className="font-serif text-[clamp(48px,4.8vw,68px)] font-normal leading-none tracking-[-0.02em] text-[#A8C4D8]">
                {stat.prefix || ''}
                <CountUp
                  from={0}
                  to={stat.value}
                  delay={idx * 0.08}
                  duration={1.3}
                  startOnView
                  formatLocale={stat.formatLocale}
                  suffix={stat.suffix}
                />
              </div>
              <p className="mt-4 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-[#F5F6F7]">
                {stat.label}
              </p>
              <p className="mt-1.5 font-sans text-[14.5px] leading-[1.6] text-[#F5F6F7]/72">
                {stat.detail}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Horizontal Timeline of Milestones Starting at 1936 */}
        <div className="mt-16 lg:mt-24">
          <Reveal>
            <p className="mb-8 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]">
              Milestones Since 1936
            </p>
          </Reveal>

          <div className="relative">
            {/* Horizontal connecting line on desktop */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[11px] hidden h-px bg-white/18 lg:block"
            />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {milestones.map((m, idx) => (
                <Reveal
                  key={m.year}
                  delay={idx * 0.08}
                  className="relative border-l border-white/18 pl-6 lg:border-l-0 lg:pl-0 lg:pt-9"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[6px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#A8C4D8] ring-4 ring-[#1D3242] lg:left-0 lg:top-[5px]"
                  />

                  <span className="font-serif text-[28px] font-normal leading-none text-[#A8C4D8]">
                    {m.year}
                  </span>
                  <h3 className="mt-3 font-serif text-[22px] font-normal leading-[1.2] text-[#F5F6F7]">
                    {m.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14px] leading-[1.65] text-[#F5F6F7]/74">
                    {m.text}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
