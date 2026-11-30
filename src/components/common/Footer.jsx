import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Reveal from '../motion/Reveal.jsx'
import Contours from '../animations/Contours.jsx'
import WaveDivider from '../motion/WaveDivider.jsx'
import { siteData } from '../../data/siteData.js'

export default function Footer() {
  const { company, nav, services } = siteData

  return (
    <footer className="relative bg-[#A8C4D8] text-[#2F4A5E]">
      {/* Subtle animated wave at the top */}
      <div className="pointer-events-none -mt-12 overflow-hidden sm:-mt-16 md:-mt-20">
        <WaveDivider inline bg="transparent" fill="#A8C4D8" />
      </div>

      <div className="relative overflow-hidden pt-10 sm:pt-14">
        <Contours />

        <div className="wrap relative z-10">
          {/* Large Wordmark */}
          <Reveal className="mb-12 border-b border-[#2F4A5E]/18 pb-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-serif text-[clamp(52px,8.5vw,116px)] font-normal leading-[0.88] tracking-[-0.025em] text-[#2F4A5E]">
                  ForWater
                </p>
                <p className="mt-3 font-sans text-[12px] font-bold uppercase tracking-[0.2em] text-[#2F4A5E]/80">
                  {company.name} · Since {company.founded}
                </p>
              </div>
              <div className="shrink-0">
                <Logo light />
              </div>
            </div>
          </Reveal>

          {/* Link Columns, Address, Phone, Hours */}
          <div className="footer__grid">
            <Reveal className="footer__brand" delay={0}>
              <p style={{ marginTop: 0 }}>{company.tagline}</p>
              <Link className="footer__emergency" to="/no-water-or-pressure">
                No water? Get emergency help
              </Link>
            </Reveal>

            <Reveal delay={0.06}>
              <h3>Explore</h3>
              <ul>
                {nav.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to}>{n.label}</Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12}>
              <h3>Services</h3>
              <ul>
                {services.map((s) => (
                  <li key={s.id}>
                    <Link to={s.href}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.18}>
              <h3>Contact &amp; Hours</h3>
              <address>
                <a href={company.phoneHref} className="font-semibold">
                  {company.phone}
                </a>
                <br />
                {company.fullAddress.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </address>
              <h3 className="footer__h3b">Hours</h3>
              <p className="text-[14.5px] leading-relaxed">
                {company.hours.office}
                <br />
                {company.hours.emergency}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="footer__base">
            <span>
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </span>
            <span>ForWater is the brand of {company.name}.</span>
          </Reveal>
        </div>
      </div>
    </footer>
  )
}
