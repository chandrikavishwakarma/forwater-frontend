import { CircleDot } from 'lucide-react'
import Seo from '../components/common/Seo.jsx'
import Photo from '../components/common/Photo.jsx'
import Button from '../components/common/Button.jsx'
import Reveal from '../components/animations/Reveal.jsx'
import Contours from '../components/animations/Contours.jsx'
import { company, emergencyChecklist } from '../data/siteContent.js'

export default function Emergency() {
  return (
    <>
      <Seo title="No Water or Low Pressure" description="Out of water or dealing with low pressure in New Hampshire? Contoocook Artesian Well Company can help with well pump and water system problems." />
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
            <p className="eyebrow">No water or low pressure</p>
            <h1 className="h-xl">No water? Let's find the solution.</h1>
            <p className="lead">When your water stops flowing or pressure drops unexpectedly, the quickest step is to talk to someone who works on wells and pumps every day.</p>
            <div className="callbar">
              <a className="bigphone" href={company.phoneHref}>{company.phone}</a>
              <Button to="/contact" variant="aqua">Request emergency service</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <Reveal className="copy">
            <p className="eyebrow">Does this sound familiar?</p>
            <h2 className="h-lg">Common signs of a water supply problem.</h2>
            <ul className="checks">
              {emergencyChecklist.map((c) => (<li key={c}><CircleDot size={14} aria-hidden="true" /><span>{c}</span></li>))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Photo
              name="well-pump"
              src="/images/vecteezy_irrigation-water-flow-from-pipe-to-canal-for-agriculture-fields_17775422 (1).jpg"
              alt="Irrigation water flow from pipe"
              ratio="4/5"
              className="zoom"
            />
          </Reveal>
        </div>
      </section>

      <section className="sec sec--navy">
        <Contours />
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">What to do</p>
            <h2 className="h-lg" style={{ maxWidth: '18ch' }}>Three calm steps while you wait for help.</h2>
          </Reveal>
          <div className="steps">
            <Reveal delay={0.05}><div className="step"><b>1</b><h3>Call us</h3><p>Phone the team and describe what you're seeing. Not every problem can be diagnosed over the phone, but it's the fastest way to get help moving.</p></div></Reveal>
            <Reveal delay={0.15}><div className="step"><b>2</b><h3>Note the details</h3><p>When did it start? Is it every tap or only some? Did it follow a power cut or storm? These details help.</p></div></Reveal>
            <Reveal delay={0.25}><div className="step"><b>3</b><h3>Leave repairs to the pros</h3><p>Well and pump systems involve electricity and pressurised equipment. Don't open or repair them yourself.</p></div></Reveal>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split split--flip">
          <Reveal className="copy">
            <h2 className="h-lg">Services that bring water back.</h2>
            <p className="lead">We help with low water pressure solutions, installing and servicing pump systems, drilling new water wells, hydrofracturing, and water testing and filtration.</p>
            <div className="btn-row"><Button to="/services" variant="solid">View all services</Button><Button to="/contact" variant="ghost">Send us a message</Button></div>
          </Reveal>
          <Reveal><Photo name="emergency" alt="Water running from a tap" ratio="5/4" className="zoom" /></Reveal>
        </div>
      </section>
    </>
  )
}
