import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import Seo from '../components/common/Seo.jsx'
import Photo from '../components/common/Photo.jsx'
import Button from '../components/common/Button.jsx'
import Reveal from '../components/animations/Reveal.jsx'
import Contours from '../components/animations/Contours.jsx'
import { useScrollDirection } from '../components/animations/scrollDirection.js'
import { company, services, reasons } from '../data/siteContent.js'

const proudMembers = [
  {
    src: '/images/services/service-icon-well-drilling-4477a2_8dfbe63f5dff40fab7d4fafc1feb4d61.png',
    alt: 'Well drilling service emblem'
  },
  {
    src: '/images/services/service-icon-hydrofracturing-4477a2_0102df9ddcf34c55bccd833b66234814.png',
    alt: 'Hydrofracturing service emblem'
  },
  {
    src: '/images/services/service-icon-pump-systems-4477a2_9682bab8939643e9bc02648c02c429c9.png',
    alt: 'Pump systems service emblem'
  },
  {
    src: '/images/services/service-icon-water-filtration-4477a2_4dc4e117db854e538f9ca93255e226bc.png',
    alt: 'Water filtration service emblem'
  }
]

export default function Home() {
  const reduce = useReducedMotion()
  const heroRef = useRef(null)
  const dir = useScrollDirection()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])
  const a = (i) => (reduce ? {} : {
    initial: { opacity: 0, y: dir === 'down' ? -26 : 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay: 0.12 + i * 0.1, ease: [0.22, 1, 0.36, 1] }
  })

  return (
    <>
      <Seo title="Well Drilling & Pump Services in New Hampshire" description={company.description} />

      {/* Hero: the one orchestrated moment on the page */}
      <section className="hero" ref={heroRef} style={{ backgroundImage: "url('/images/david-becker-rrfdqjJWwmU-unsplash.jpg')", backgroundSize: 'cover', backgroundPosition: 'center 45%', backgroundRepeat: 'no-repeat' }}>
        <motion.div className="hero__img" style={{ y, backgroundImage: "url('/images/david-becker-rrfdqjJWwmU-unsplash.jpg')", backgroundSize: 'cover', backgroundPosition: 'center 45%', backgroundRepeat: 'no-repeat' }} initial={reduce ? false : { scale: 1.08, opacity: 0.6 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="photo" style={{ height: '100%', width: '100%' }}>
            <img src="/images/david-becker-rrfdqjJWwmU-unsplash.jpg" alt="Water surface ripples" loading="eager" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 45%' }} />
          </div>
        </motion.div>
        <div className="wrap hero__in">
          <motion.h1 className="h-xl" {...a(0)}>
            Reliable<br />water, built on<br />experience.
          </motion.h1>
          <motion.p className="lead" {...a(1)}>Well drilling, pump systems and dependable service to keep your water flowing across New Hampshire.</motion.p>
          <motion.div className="btn-row" {...a(2)}>
            <Button to="/services" variant="aqua">Explore our services</Button>
            <Button to="/contact" variant="ghost">Request service</Button>
          </motion.div>
          <motion.div className="hero__meta" {...a(3)}>
            <span><b>Henniker, NH</b>Our home base</span>
            <span><b>Since {company.founded}</b>Serving New Hampshire</span>
            <span><b>{company.phone}</b>Call us directly</span>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <div className="stack">
              <Photo
                name="intro-main"
                src="/images/gallery/Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png"
                alt="Contoocook Artesian Well Co. drill truck and field crew on an active job site"
                className="a"
              />
              <Photo
                name="intro-detail"
                src="/images/gallery/hero-drilling-rig-field-4477a2_e3d3fc2ad2854656b1a4f5dd684f0301.jpg"
                alt="Water well drilling rig operating in a rural New Hampshire field"
                className="b"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="copy">
            <p className="eyebrow">Contoocook Artesian Well Company</p>
            <h2 className="h-lg">Your water. Our expertise.</h2>
            <p className="lead">{company.name}, known as ForWater, helps New Hampshire homeowners and builders with water and well pump services.</p>
            <p className="lead">From drilling a new well to installing and servicing pump systems, hydrofracturing, water testing and filtration, one team looks after the whole path your water takes.</p>
            <div className="btn-row"><Button to="/history" variant="solid">Our history</Button></div>
          </Reveal>
        </div>
      </section>

      {/* Services: an index, not a card grid */}
      <section className="sec sec--grey">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">What we do</p>
            <h2 className="h-lg" style={{ maxWidth: '16ch' }}>Everything between the aquifer and your tap.</h2>
          </Reveal>
          <div className="svc-list">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.06} y={16}>
                <Link to={s.to || `/services#${s.id}`} className="svc-row">
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                  <ArrowUpRight className="arr" size={30} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency: split screen */}
      <section className="emg">
        <Reveal className="emg__txt">
          <Contours />
          <p className="eyebrow">Out-of-water emergency</p>
          <h2 className="h-lg">No water? We're here to help.</h2>
          <p className="lead" style={{ marginTop: 22 }}>When your water stops flowing or pressure drops unexpectedly, getting the right help matters.</p>
          <a className="emg__phone" href={company.phoneHref}>{company.phone}</a>
          <div className="btn-row">
            <Button to="/no-water-or-pressure" variant="aqua">Get emergency help</Button>
            <Button to="/no-water-or-pressure" variant="ghost">Learn more</Button>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Photo
            name="emergency"
            src="/images/water-emer.jpg"
            alt="Water running from a tap"
            className="zoom"
          />
        </Reveal>
      </section>

      {/* Reasons: sticky heading + editorial list */}
      <section className="sec">
        <div className="wrap reasons">
          <Reveal className="reasons__sticky">
            <p className="eyebrow">Why ForWater</p>
            <h2 className="h-lg">A water company you can call by name.</h2>
          </Reveal>
          <div>
            {reasons.map((r, i) => (
              <Reveal key={r.title} className="reason" delay={i * 0.08} y={16}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* History preview */}
      <section className="sec sec--navy">
        <Contours />
        <div className="wrap split split--flip">
          <Reveal className="copy">
            <p className="eyebrow">Our history</p>
            <h2 className="h-lg">Family-owned, in New Hampshire since {company.founded}.</h2>
            <p className="lead" style={{ marginTop: 22 }}>Read how a Henniker well company has been serving local water needs for generations.</p>
            <div className="btn-row"><Button to="/history" variant="aqua">Discover our history</Button></div>
          </Reveal>
          <Reveal><div className="anchor-year" aria-hidden="true">{company.founded}</div></Reveal>
        </div>
      </section>

      {/* Service area */}
      <section className="sec">
        <div className="wrap">
          <div className="area">
            <Reveal>
              <div className="area__map" aria-hidden="true">
                <img
                  src="/images/map2.jpg"
                  alt="Service area map"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                />
                <svg viewBox="0 0 400 400">
                  <circle className="pin" cx="205" cy="225" r="9" fill="#A9D6D2" fillOpacity=".5" />
                  <circle cx="205" cy="225" r="5" fill="#A9D6D2" />
                  <text x="222" y="229" fill="#fff" fontSize="14" fontFamily="Lato, sans-serif">Henniker</text>
                </svg>
              </div>
            </Reveal>
            <Reveal className="copy" delay={0.1}>
              <p className="eyebrow">Service area</p>
              <h2 className="h-lg">Serving New Hampshire.</h2>
              <p className="lead" style={{ marginTop: 22 }}>{company.serviceArea}, from our base in Henniker. Not sure whether we cover your town? Ask us.</p>
              <div className="btn-row"><Button to="/contact" variant="solid">Check your location</Button></div>
            </Reveal>
          </div>

          {/* Second row: PROUD MEMBERS feature centered across full container width */}
          <Reveal delay={0.15}>
            <div className="proud-members">
              <h3 className="proud-members__title">PROUD MEMBERS</h3>
              <div className="proud-members__grid">
                {proudMembers.map((m, i) => (
                  <div key={i} className="proud-members__item">
                    <img src={m.src} alt={m.alt} loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="sec sec--navy cta">
        <Contours />
        <div className="wrap">
          <Reveal><h2 className="h-xl">Let's get your water flowing.</h2></Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ marginBottom: 28 }}>Whether you need a new well solution or help with an existing water system, we're ready to hear from you.</p>
            <Button to="/contact" variant="aqua">Contact our team</Button>
          </Reveal>
        </div>
      </section>
    </>
  )
}
