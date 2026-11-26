import Seo from '../components/common/Seo.jsx'
import Photo from '../components/common/Photo.jsx'
import Button from '../components/common/Button.jsx'
import Reveal from '../components/animations/Reveal.jsx'
import Contours from '../components/animations/Contours.jsx'
import { company } from '../data/siteContent.js'

export default function History() {
  return (
    <>
      <Seo title="Our History" description={`Contoocook Artesian Well Company is a family-owned New Hampshire well company serving the region since ${company.founded}.`} />
      <section className="phero">
        <Contours />
        <div className="wrap split split--flip" style={{ alignItems: 'end' }}>
          <Reveal y={30}>
            <p className="eyebrow">Our history</p>
            <h1 className="h-xl">Water work, handed down.</h1>
            <p className="lead">A family-owned Henniker company that has been serving New Hampshire's water needs since {company.founded}.</p>
          </Reveal>
          <div className="anchor-year" aria-hidden="true">{company.founded}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <Photo
              name="history-main"
              src="/images/history/history-early-crew-truck-4477a2_9614613a9d4740f588f8f0b0ff4c67f7.jpg"
              alt="Historic photograph of early Contoocook Artesian Well Company crew with drill truck"
              ratio="4/5"
              className="photo--history-main"
              imgStyle={{ objectFit: 'contain', padding: 'clamp(16px, 3.5vw, 28px)' }}
            />
          </Reveal>
          <Reveal delay={0.1} className="copy">
            <p className="eyebrow">The company</p>
            <h2 className="h-lg">Local, family-owned, and still drilling.</h2>
            <p className="lead">Contoocook Artesian Well Company is based in Henniker, New Hampshire, and has served the region's homes and builders since {company.founded}.</p>
            <p className="lead">Today the team continues to drill water wells, install and service pump systems, and help customers with water testing, filtration and out-of-water emergencies.</p>
          </Reveal>
        </div>
      </section>

      <section className="sec sec--grey">
        <div className="wrap split split--flip">
          <Reveal className="copy">
            <p className="eyebrow">Milestones</p>
            <h2 className="h-lg">The story so far.</h2>
            <div className="tl" style={{ marginTop: 40 }}>
              <Reveal delay={0.06}><div className="tl__item"><h3>{company.founded}</h3><p className="lead">The company begins serving water needs in the Contoocook area of New Hampshire.</p></div></Reveal>
              <Reveal delay={0.14}><div className="tl__item tl__item--pending"><h3>More chapters to come</h3><p className="lead">Ownership changes, equipment, landmark projects and milestones will be added here as the company supplies and confirms them.</p></div></Reveal>
            </div>
            <p className="note" style={{ marginTop: 8 }}>Content note for the team: add confirmed dates, names and photographs in <code>src/pages/History.jsx</code>.</p>
          </Reveal>
          <Reveal><Photo name="history-detail" alt="Company equipment or crew photograph (to be supplied)" ratio="4/5" className="zoom" /></Reveal>
        </div>
      </section>

      <section className="sec sec--navy">
        <Contours />
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <Reveal><h2 className="h-lg" style={{ maxWidth: '16ch' }}>Experience you can talk to.</h2></Reveal>
          <Reveal delay={0.1}><div><p className="lead" style={{ marginBottom: 24 }}>Questions about your well or water system? We're glad to help.</p><Button to="/contact" variant="aqua">Contact our team</Button></div></Reveal>
        </div>
      </section>
    </>
  )
}
