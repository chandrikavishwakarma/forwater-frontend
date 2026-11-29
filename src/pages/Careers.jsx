import Seo from '../components/common/Seo.jsx'
import Photo from '../components/common/Photo.jsx'
import Button from '../components/common/Button.jsx'
import Reveal from '../components/animations/Reveal.jsx'
import Contours from '../components/animations/Contours.jsx'
import { company } from '../data/siteContent.js'

// Add confirmed openings here: { title, type, summary }
const OPENINGS = []

export default function Careers() {
  return (
    <>
      <Seo title="Careers" description="Careers at Contoocook Artesian Well Company, a family-owned well drilling and pump service company in Henniker, New Hampshire." />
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
            <p className="eyebrow">Careers</p>
            <h1 className="h-xl">Build your future with ForWater.</h1>
            <p className="lead">We're a family-owned company in Henniker, New Hampshire. We're always interested in skilled, hardworking people who take pride in their work.</p>
          </Reveal>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split">
          <Reveal><Photo name="careers" src="/images/gallery/Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png" alt="Contoocook Artesian Well Company team" ratio="4/3" className="zoom" imgStyle={{ objectFit: 'cover', objectPosition: '80% center' }} /></Reveal>
          <Reveal delay={0.1} className="copy">
            <p className="eyebrow">Open positions</p>
            <h2 className="h-lg">{OPENINGS.length ? 'Current openings.' : 'No openings listed right now.'}</h2>
            {OPENINGS.length ? OPENINGS.map((o) => (
              <div key={o.title} className="tl__item"><h3>{o.title}</h3><p className="muted">{o.type}</p><p>{o.summary}</p></div>
            )) : (
              <p className="lead">There are no confirmed vacancies on this page at the moment. If you'd like to be considered for future roles, get in touch and tell us about your experience.</p>
            )}
            <div className="btn-row">
              <Button to="/contact" variant="solid">Get in touch</Button>
              <Button href={company.phoneHref} variant="ghost" icon={false}>Call {company.phone}</Button>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="sec sec--testimonial">
        <div className="wrap">
          <Reveal className="testimonial">
            <svg className="testimonial__mark" width="44" height="34" viewBox="0 0 44 34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M18.8 0C10.2 3.6 4.6 10.4 2 20.4L11.6 22.8C12.8 17.8 15.6 14.6 20 13.2V34H0V19C0 7.8 8.2 1.4 18.8 0ZM42.8 0C34.2 3.6 28.6 10.4 26 20.4L35.6 22.8C36.8 17.8 39.6 14.6 44 13.2V34H24V19C24 7.8 32.2 1.4 42.8 0Z" fill="currentColor"/>
            </svg>
            <blockquote className="testimonial__quote">
              &ldquo;You were completely responsive and you made a stressful situation as easy as possible. The outcome was a great fresh water system and the installation was accomplished professionally and on time. The equipment was perfectly located in an out of the way area. Your price beat the competition by a good amount and I can’t say enough about how easy it was to work with you. I strongly recommend you to anyone in need of a water system professional.&rdquo;
            </blockquote>
            <div className="testimonial__author">
              <span className="testimonial__name">Dave Benson</span>
              <span className="testimonial__location">Chester, NH</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
