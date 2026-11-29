import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react'
import Seo from '../components/common/Seo.jsx'
import Reveal from '../components/animations/Reveal.jsx'
import Contours from '../components/animations/Contours.jsx'
import { services } from '../data/siteContent.js'

const TROUBLESHOOTING_GUIDES = [
  {
    title: 'No Water, No or Low Water Pressure?',
    category: 'Troubleshooting Guide',
    url: 'https://www.forwater.com/_files/ugd/4477a2_40651cffc62f4b04a03dea90752b9f93.pdf',
  },
  {
    title: 'Is Your Submersible Pump Healthy?',
    category: 'Troubleshooting Guide',
    url: 'https://www.forwater.com/_files/ugd/4477a2_256da54108ca41bf88588d7804ea4cf4.pdf',
  },
  {
    title: 'Artesian or Dug Well? What is the Difference?',
    category: 'Troubleshooting Guide',
    url: 'https://www.forwater.com/_files/ugd/4477a2_58e714312dcf4c73925ae7ac67e5bec8.pdf',
  },
  {
    title: 'Getting Your Drill Site Ready',
    category: 'Troubleshooting Guide',
    url: 'https://www.forwater.com/_files/ugd/4477a2_af7ff6b89a8048c3bb54d7b9ed303d3e.pdf',
  },
]

const USE_AND_CARE_MANUALS = [
  {
    title: 'Taste & Odor Filtration System',
    category: 'Use & Care Manual',
    url: 'https://www.forwater.com/_files/ugd/4477a2_92fef774b5174bc88fe9056f1bc.pdf',
  },
  {
    title: 'Big Blue Filtration System',
    category: 'Use & Care Manual',
    url: 'https://www.forwater.com/_files/ugd/4477a2_8322782986c94a4dad66946d184d60c9.pdf',
  },
  {
    title: 'Reverse Osmosis Drink Water System',
    category: 'Use & Care Manual',
    url: 'https://www.forwater.com/_files/ugd/4477a2_f80418df5a9f4744aa075507e163f32e.pdf',
  },
  {
    title: 'Water Softening System',
    category: 'Use & Care Manual',
    url: 'https://www.forwater.com/_files/ugd/4477a2_fabf6f678ee444a6a6f8a8ce3f3a4e03.pdf',
  },
]

function PdfLibraryCard({ doc, variant = 'guides', delay = 0 }) {
  return (
    <Reveal delay={delay} y={16}>
      <a
        href={doc.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`pdf-card pdf-card--${variant}`}
        aria-label={`${doc.title} — View PDF (opens in a new tab)`}
      >
        <div className="pdf-card__top">
          <span className="pdf-card__icon" aria-hidden="true">
            <FileText size={20} strokeWidth={1.75} />
          </span>
          <span className="pdf-card__cat">{doc.category}</span>
        </div>
        <h3 className="pdf-card__title">{doc.title}</h3>
        <div className="pdf-card__action">
          <span>View PDF</span>
          <ArrowUpRight size={16} className="pdf-card__arrow" aria-hidden="true" />
        </div>
      </a>
    </Reveal>
  )
}

export default function Resources() {
  return (
    <>
      <Seo title="Resources" description="Helpful starting points for New Hampshire well owners: free troubleshooting guides, use and care manuals, our services, and who to call when water stops." />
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
            <p className="eyebrow">Resources</p>
            <h1 className="h-xl">Starting points for well owners.</h1>
            <p className="lead">Guides and documents from the team will be collected here. Until then, these pages are the best places to start.</p>
          </Reveal>
        </div>
      </section>

      {/* Section One: Free Troubleshooting Guides */}
      <section className="sec pdf-sec pdf-sec--guides" aria-labelledby="heading-troubleshooting-guides">
        <div className="wrap">
          <Reveal className="pdf-sec__head">
            <p className="eyebrow">RESOURCES</p>
            <h2 id="heading-troubleshooting-guides" className="h-lg">Free Troubleshooting Guides</h2>
          </Reveal>
          <div className="pdf-grid">
            {TROUBLESHOOTING_GUIDES.map((doc, i) => (
              <PdfLibraryCard key={doc.url} doc={doc} variant="guides" delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Two: Use and Care Manuals */}
      <section className="sec sec--grey pdf-sec pdf-sec--manuals" aria-labelledby="heading-use-care-manuals">
        <div className="wrap">
          <Reveal className="pdf-sec__head">
            <h2 id="heading-use-care-manuals" className="h-lg">Use and Care Manuals</h2>
            <p className="lead" style={{ marginTop: 14 }}>Documents for troubleshooting and maintenance.</p>
          </Reveal>
          <div className="pdf-grid">
            {USE_AND_CARE_MANUALS.map((doc, i) => (
              <PdfLibraryCard key={doc.url} doc={doc} variant="manuals" delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* Existing Starting Points Section */}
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
          {/* <Reveal delay={0.16}>
            <p className="note" style={{ marginTop: 36 }}>Content note for the team: add articles, PDFs and links to <code>src/pages/Resources.jsx</code> as they are confirmed.</p>
          </Reveal> */}
        </div>
      </section>
    </>
  )
}
