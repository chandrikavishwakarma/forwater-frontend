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
          <Reveal><Photo name="careers" alt="Technician working on well equipment" ratio="4/5" className="zoom" /></Reveal>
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
    </>
  )
}
