import { Phone } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import RippleButton from './RippleButton.jsx'
import WaveDivider from '../motion/WaveDivider.jsx'
import { siteData } from '../../data/siteData.js'

export default function ClosingCTA({ topBg = '#F5F6F7' }) {
  const { company } = siteData

  return (
    <>
      <WaveDivider inline bg={topBg} fill="#1D3242" />
      <section className="relative overflow-hidden bg-[#1D3242] py-[clamp(80px,10vw,140px)] text-[#F5F6F7]">
        <img
          src="https://images.unsplash.com/photo-1527066236128-2ff79f7b9705?w=1920&auto=format&fit=crop&q=70&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt="Clear running water"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(29,50,66,0.94)_0%,rgba(47,74,94,0.88)_60%,rgba(29,50,66,0.95)_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]">
                <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
                <span>{company.hours.emergency}</span>
              </p>
              <h2 className="max-w-[16ch] font-serif text-[clamp(34px,4.6vw,60px)] font-normal leading-[1.06] text-[#F5F6F7]">
                Need water service? Call {company.phone}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={company.phoneHref}
                className="group inline-flex items-center gap-3 rounded-[2px] border border-[#A8C4D8]/45 bg-white/10 px-6 py-4 font-sans text-[13px] font-semibold tracking-[0.08em] text-[#F5F6F7] no-underline backdrop-blur-sm transition-colors hover:border-[#A8C4D8] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C4D8]"
              >
                <Phone size={16} className="text-[#A8C4D8]" aria-hidden="true" />
                <span>{company.phone}</span>
              </a>
              <RippleButton to="/contact" variant="aqua">
                Request service
              </RippleButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
