import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/common/Seo.jsx'
import Reveal from '../components/animations/Reveal.jsx'
import Contours from '../components/animations/Contours.jsx'
import Button from '../components/common/Button.jsx'
import { services } from '../data/siteContent.js'

export default function Resources() {
  return (
    <>
      <Seo title="Resources" description="Helpful starting points for New Hampshire well owners: our services and who to call when water stops." />
      <section className="phero">
        <Contours />
        <div className="wrap">
          <Reveal y={30}>
            <p className="eyebrow">Resources</p>
            <h1 className="h-xl">Starting points for well owners.</h1>
            <p className="lead">Guides and documents from the team will be collected here. Until then, these pages are the best places to start.</p>
          </Reveal>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Reveal delay={0.06}>
            <div className="cards">
              <Link to="/no-water-or-pressure"><h3>Out of water?</h3><p>Signs of a problem and the steps to take while you wait for help.</p><span className="more">Read more <ArrowRight size={15} /></span></Link>
              {services.filter((s) => !s.to).slice(0, 2).map((s) => (
                <Link key={s.id} to={`/services#${s.id}`}><h3>{s.title}</h3><p>{s.short}</p><span className="more">Read more <ArrowRight size={15} /></span></Link>
              ))}
              <Link to="/services#testing-filtration"><h3>Testing your water</h3><p>Talk to the team about water testing and filtration options.</p><span className="more">Read more <ArrowRight size={15} /></span></Link>
              <Link to="/history"><h3>About the company</h3><p>Who we are and where we've worked since {1936}.</p><span className="more">Read more <ArrowRight size={15} /></span></Link>
              <Link to="/contact"><h3>Ask a question</h3><p>Can't find what you need? Send us a note.</p><span className="more">Contact <ArrowRight size={15} /></span></Link>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="note" style={{ marginTop: 36 }}>Content note for the team: add articles, PDFs and links to <code>src/pages/Resources.jsx</code> as they are confirmed.</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
