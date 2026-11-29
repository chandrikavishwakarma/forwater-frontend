import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo.jsx'
import Photo from '../components/common/Photo.jsx'
import Button from '../components/common/Button.jsx'
import Reveal from '../components/animations/Reveal.jsx'
import Contours from '../components/animations/Contours.jsx'
import { services } from '../data/siteContent.js'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function Services() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
  }, [hash])
  return (
    <>
      <Seo title="Services" description="Water well drilling, pump system installation and service, hydrofracturing, water testing and filtration, and out-of-water emergency help in New Hampshire." />
      <section className="phero">
        <Contours />
        <video
          className="hero__video"
          src="/landing.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="wrap">
          <Reveal y={30}>
            <p className="eyebrow">Services</p>
            <h1 className="h-xl">Wells, pumps and clean water, done properly.</h1>
            <p className="lead">Five ways we help New Hampshire properties get and keep a dependable water supply.</p>
            <nav className="svc-index" aria-label="Services on this page">
              {services.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
            </nav>
          </Reveal>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap">
          {services.map((s) => (
            <article key={s.id} id={s.id} className="svc-block" style={{ scrollMarginTop: 100 }}>
              <Reveal><Photo name={s.image} alt={s.alt} className="zoom" /></Reveal>
              <Reveal delay={0.08} className="copy">
                <h2 className="h-lg">{s.title}</h2>
                <p className="lead">{s.long}</p>
                <div className="btn-row">
                  <Button to="/contact" variant="solid">Ask about this</Button>
                  {s.to && <Button to={s.to} variant="ghost">Emergency details</Button>}
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <section className="sec sec--navy">
        <Contours />
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <Reveal><h2 className="h-lg" style={{ maxWidth: '16ch' }}>Not sure which service you need?</h2></Reveal>
          <Reveal delay={0.1}><div><p className="lead" style={{ marginBottom: 24 }}>Describe what's happening and the team will point you the right way.</p><Button to="/contact" variant="aqua">Contact our team</Button></div></Reveal>
        </div>
      </section>
    </>
  )
}
