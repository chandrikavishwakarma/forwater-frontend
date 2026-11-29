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

      {/* 1. Page Hero */}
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
        <div className="wrap split split--flip" style={{ alignItems: 'end' }}>
          <Reveal y={30}>
            <p className="eyebrow">Our history</p>
            <h1 className="h-xl">Water work, handed down.</h1>
            <p className="lead">A family-owned Henniker company that has been serving New Hampshire's water needs since {company.founded}.</p>
          </Reveal>
          <div className="anchor-year" aria-hidden="true">{company.founded}</div>
        </div>
      </section>

      {/* Main History Hero Archival Banner (Image 1) */}
      <section className="history-banner-sec">
        <div className="wrap">
          <Reveal>
            <div className="history-banner-wrap">
              <img
                src="/images/history/2-people-history-hero.png"
                alt="Historical Contoocook Artesian Well Company crew and drilling rig truck in Hopkinton, NH"
                className="history-banner-img"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Existing Leadership Content (Wayne & Rick Patenaude) */}
      <section className="sec">
        <div className="wrap split">
          <Reveal>
            <Photo
              name="history-owner"
              src="/images/history/contoocook-owner.png"
              alt="Wayne Patenaude, Owner of Contoocook Artesian Well Company"
              ratio="4/5"
              className="zoom"
              imgStyle={{ objectFit: 'cover', objectPosition: 'center 20%', width: '100%', height: '100%' }}
            />
          </Reveal>
          <Reveal delay={0.1} className="copy">
            <p className="eyebrow">Wayne Patenaude, Owner</p>
            <h2 className="h-lg">Local, family-owned, and still drilling.</h2>
            <p className="lead">Wayne Patenaude of Hopkinton, NH, purchased Contoocook Artesian Well Company from its original owner, who founded the business in 1936. Wayne has owned the business for more than 50 years, taking up the tradition of giving customers quality, old-fashioned service they could count on seven days a week.</p>
            <p className="lead">Today the team continues to drill water wells, install and service pump systems, and help customers with water testing, filtration and out-of-water emergencies.</p>
          </Reveal>
        </div>

        <div className="wrap split split--rev" style={{ marginTop: 'clamp(48px, 7vw, 88px)' }}>
          <Reveal className="copy">
            <p className="eyebrow">Vice President Rick Patenaude and his dog Chase</p>
            <h2 className="h-lg">Local, family-owned, and still drilling.</h2>
            <p className="lead">
              Wayne’s son Rick Patenaude runs the company today. Rick recalls growing up at the family farm, and the phone would ring late at nights and on holidays, when frantic families were out of water or with a houseful of company. Wayne took the call and sent the service truck out right away.
            </p>
            <p className='lead'>
              “Our business was always open, and that’s how people came to know they could count on us to get them water,” Rick recalls. It’s the same story today: 7 day service, a quality job, a fair price, and a name you can trust for over 70 years. We hold the very first New Hampshire Water Well License. We are a Patenaude family business and our name is on the line with every job we do.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Photo
              name="history-vice"
              src="/images/history/contoocook-vice.png"
              alt="Vice President Rick Patenaude and his dog Chase"
              ratio="4/5"
              className="zoom"
              imgStyle={{ objectFit: 'cover', objectPosition: 'center center', width: '100%', height: '100%' }}
            />
          </Reveal>
        </div>
      </section>

      {/* 3. Always There When Customers Need Us (Image 3 - Historical Truck) */}
      <section className="sec sec--grey">
        <div className="wrap split">
          <Reveal>
            <Photo
              name="history-truck"
              src="/images/history/truck.png"
              alt="Contoocook Artesian Well Co. vintage Keystone Driller #50 service truck rig"
              ratio="4/5"
              className="zoom"
              imgStyle={{ objectFit: 'cover', objectPosition: 'center center', width: '100%', height: '100%' }}
            />
          </Reveal>
          <Reveal delay={0.1} className="copy">
            <p className="eyebrow">Service Truck Heritage</p>
            <h2 className="h-lg">Always there when customers need us.</h2>
            <p className="lead">
              From the earliest days operating historic drilling rigs like Keystone Driller #50 to our modern fleet, dependable service has been the cornerstone of Contoocook Artesian Well Company.
            </p>
            <p className="lead">
              Growing up at the family farm, Rick remembers that the phone would ring late at night and on holidays. Whether it was a frantic family with a houseful of guests or a neighbor with dry taps, Wayne took the call and sent the service truck out right away.
            </p>
            <p className="lead">
              “Our business was always open, and that’s how people came to know they could count on us to get them water.” That commitment to 7-day emergency response continues today across southern and central New Hampshire.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. Water Wells and Ski Runs / Come Ski With Us (Image 2 - Family History) */}
      <section className="sec">
        <div className="wrap split split--rev">
          <Reveal className="copy">
            <p className="eyebrow">Community & Traditions</p>
            <h2 className="h-lg">Water Wells and Ski Runs</h2>
            <p className="lead">
              In 1963, Wayne Patenaude began building <a href="https://www.patspeak.com/" target="_blank" rel="noopener noreferrer" className="story-link">Pats Peak Ski Area</a> in Henniker, NH, with his brothers. By staying focused on pleasing the customer and making great snow, Pats Peak has become the #1 ski area within two hours drive of Boston. Choose us for your water business, and we’ll be sure to send you a pair of free ski passes to Pats Peak at Christmas to thank you.
            </p>
            <h3 className="h-md" style={{ marginTop: 28, marginBottom: 12 }}>Come Ski With Us</h3>
            <p className="lead">
              We enjoy relationships with some of New Hampshire’s finest building contractors and realtors. When we are rewarded with their business, we thank them in an exclusive program called “Drill with Us, Ski With Us.”
            </p>
            <p className="lead">
              Our valued customers from the building industry are rewarded with free skiing all season long at Pats Peak.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Photo
              name="history-family"
              src="/images/history/2people.png"
              alt="Contoocook Artesian Well Co. well drilling contractors in Hopkinton, NH"
              ratio="3/2"
              className="zoom"
              imgStyle={{ objectFit: 'cover', objectPosition: 'center center', width: '100%', height: '100%' }}
            />
          </Reveal>
        </div>
      </section>

      {/* 5. Existing Milestones Section (Completely Preserved) */}
      <section className="sec sec--grey">
        <div className="wrap split split--flip">
          <Reveal className="copy">
            <p className="eyebrow">Milestones</p>
            <h2 className="h-lg">The story so far.</h2>
            <div className="tl" style={{ marginTop: 40 }}>
              <Reveal delay={0.06}><div className="tl__item"><h3>{company.founded}</h3><p className="lead">The company begins serving water needs in the Contoocook area of New Hampshire.</p></div></Reveal>
              <Reveal delay={0.14}><div className="tl__item tl__item--pending"><h3>A Legacy That Continues</h3><p className=''>Every generation brings new experiences, new challenges, and new milestones. Our commitment remains the same: dependable water well services, quality workmanship, and old-fashioned customer care.</p></div></Reveal>
            </div>
            <p className="note" style={{ marginTop: 8 }}>Our Heritage, Our Promise</p>
          </Reveal>
          <Reveal>
            <Photo
              name="history-milestones"
              src="/images/history/Contoocook Artesian Well Company_ History - Claude2.png"
              alt="Contoocook Artesian Well Company milestones timeline: 1936 founding, craftsmanship, family owned, dedicated service, and local heritage"
              ratio="4/5"
              className="zoom"
              imgStyle={{ objectFit: 'cover', objectPosition: 'center center', width: '100%', height: '100%' }}
            />
          </Reveal>
        </div>
      </section>

      {/* 6. Existing CTA */}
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
