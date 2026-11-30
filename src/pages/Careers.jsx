import { useReducedMotion } from 'framer-motion'
import Seo from '../components/common/Seo.jsx'
import PageHero from '../components/common/PageHero.jsx'
import ClosingCTA from '../components/common/ClosingCTA.jsx'
import RippleButton from '../components/common/RippleButton.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import WaveDivider from '../components/motion/WaveDivider.jsx'
import { company } from '../data/siteContent.js'

// Add confirmed openings here: { title, type, summary }
const OPENINGS = []

export default function Careers() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      <Seo
        title="Careers"
        description="Careers at Contoocook Artesian Well Company, a family-owned well drilling and pump service company in Henniker, New Hampshire."
      />

      <PageHero
        eyebrow="Careers"
        title={'Build your future\nwith ForWater.'}
        italicWord="ForWater"
        intro="We're a family-owned company in Henniker, New Hampshire. We're always interested in skilled, hardworking people who take pride in their work."
        breadcrumb={[{ label: 'Careers' }]}
        waveFill="#F5F6F7"
      />

      <section className="bg-[#F5F6F7] py-[clamp(72px,9vw,132px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="group aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#2F4A5E]/12 bg-[#E6DCD3] shadow-[0_20px_50px_rgba(47,74,94,0.1)]">
                <img
                  src="/images/gallery/Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png"
                  alt="Contoocook Artesian Well Company team"
                  width={2726}
                  height={1536}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover object-[76%_28%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    shouldReduceMotion ? '' : 'group-hover:scale-105'
                  }`}
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
                <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
                <span>Open positions</span>
              </p>
              <h2 className="font-serif text-[clamp(30px,3.6vw,48px)] font-normal leading-[1.08] text-[#2F4A5E]">
                {OPENINGS.length ? 'Current openings.' : 'No openings listed right now.'}
              </h2>

              {OPENINGS.length ? (
                <div className="mt-6 space-y-5">
                  {OPENINGS.map((o) => (
                    <div
                      key={o.title}
                      className="rounded-2xl border border-[#2F4A5E]/12 bg-white p-5"
                    >
                      <h3 className="font-serif text-[26px] text-[#2F4A5E]">{o.title}</h3>
                      <p className="mt-1 font-sans text-[13px] font-bold uppercase tracking-wider text-[#2B6285]">
                        {o.type}
                      </p>
                      <p className="mt-2 font-sans text-[15.5px] leading-relaxed text-[#2F4A5E]/82">
                        {o.summary}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 font-sans text-[16.5px] leading-[1.7] text-[#2F4A5E]/85">
                  There are no confirmed vacancies on this page at the moment. If you&apos;d like to
                  be considered for future roles, get in touch and tell us about your experience.
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-3.5">
                <RippleButton to="/contact" variant="solid">
                  Get in touch
                </RippleButton>
                <RippleButton href={company.phoneHref} variant="ghost" icon={false}>
                  Call {company.phone}
                </RippleButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#F5F6F7" fill="#E6DCD3" />

      {/* Preserved Dave Benson Testimonial */}
      <section className="bg-[#E6DCD3] py-[clamp(72px,9vw,132px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[960px] px-[clamp(20px,5vw,64px)]">
          <Reveal>
            <svg
              className="mb-6 text-[#2B6285]"
              width="44"
              height="34"
              viewBox="0 0 44 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M18.8 0C10.2 3.6 4.6 10.4 2 20.4L11.6 22.8C12.8 17.8 15.6 14.6 20 13.2V34H0V19C0 7.8 8.2 1.4 18.8 0ZM42.8 0C34.2 3.6 28.6 10.4 26 20.4L35.6 22.8C36.8 17.8 39.6 14.6 44 13.2V34H24V19C24 7.8 32.2 1.4 42.8 0Z"
                fill="currentColor"
              />
            </svg>
            <blockquote className="m-0 font-serif text-[clamp(24px,3vw,38px)] font-normal leading-[1.28] text-[#2F4A5E]">
              &ldquo;You were completely responsive and you made a stressful situation as easy as
              possible. The outcome was a great fresh water system and the installation was
              accomplished professionally and on time. The equipment was perfectly located in an out
              of the way area. Your price beat the competition by a good amount and I can&rsquo;t
              say enough about how easy it was to work with you. I strongly recommend you to anyone
              in need of a water system professional.&rdquo;
            </blockquote>
            <div className="mt-7 flex items-center gap-3 font-sans text-[14.5px]">
              <span className="font-bold text-[#2F4A5E]">Dave Benson</span>
              <span aria-hidden="true" className="text-[#2B6285]">
                ·
              </span>
              <span className="text-[#2F4A5E]/78">Chester, NH</span>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingCTA topBg="#E6DCD3" />
    </>
  )
}
