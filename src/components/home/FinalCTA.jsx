import { Phone } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import RippleButton from '../common/RippleButton.jsx'
import { siteData } from '../../data/siteData.js'

export default function FinalCTA() {
  const { company } = siteData

  return (
    <section className="relative overflow-hidden bg-[#1D3242] py-[clamp(96px,12vw,170px)] text-[#F5F6F7]">
      {/* Full-width water background */}
      <img
        src="https://images.unsplash.com/photo-1527066236128-2ff79f7b9705?w=1920&auto=format&fit=crop&q=70&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        alt="Clear running water"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(29,50,66,0.94)_0%,rgba(47,74,94,0.88)_55%,rgba(29,50,66,0.95)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <Reveal>
          <p className="mb-5 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]">
            <span className="h-px w-[34px] bg-[#A8C4D8]" aria-hidden="true" />
            <span>{company.hours.emergency}</span>
          </p>

          <h2 className="max-w-[16ch] font-serif text-[clamp(40px,6vw,84px)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F6F7]">
            Let&apos;s keep your water flowing
          </h2>

          <p className="mt-6 max-w-[48ch] font-sans text-[clamp(17px,1.5vw,20px)] leading-[1.7] text-[#F5F6F7]/84">
            Whether you are planning a new artesian well, upgrading filtration, or facing an
            out-of-water emergency, talk directly with our Henniker team.
          </p>

          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
            <RippleButton to="/contact" variant="aqua">
              Request service
            </RippleButton>

            <a
              href={company.phoneHref}
              className="group inline-flex items-center gap-3.5 font-serif text-[clamp(30px,3.6vw,46px)] font-normal leading-none text-[#F5F6F7] no-underline transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C4D8]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#A8C4D8]/45 bg-[#A8C4D8]/15 text-[#A8C4D8] transition-transform duration-300 group-hover:scale-105">
                <Phone size={20} aria-hidden="true" />
              </span>
              <span className="border-b border-[#A8C4D8]/55 pb-1">{company.phone}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
