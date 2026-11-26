import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Reveal from '../animations/Reveal.jsx'
import Contours from '../animations/Contours.jsx'
import { company, nav, services } from '../../data/siteContent.js'

export default function Footer() {
  return (
    <footer className="footer">
      <Contours />
      <div className="wrap footer__grid">
        <Reveal className="footer__brand" delay={0}>
          <Logo light />
          <p>{company.tagline}</p>
          <Link className="footer__emergency" to="/no-water-or-pressure">No water? Get emergency help</Link>
        </Reveal>
        <Reveal delay={0.06}>
          <h3>Explore</h3>
          <ul>{nav.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
        </Reveal>
        <Reveal delay={0.12}>
          <h3>Services</h3>
          <ul>{services.map((s) => <li key={s.id}><Link to={`/services#${s.id}`}>{s.title}</Link></li>)}</ul>
        </Reveal>
        <Reveal delay={0.18}>
          <h3>Contact</h3>
          <address>
            <a href={company.phoneHref}>{company.phone}</a><br />
            {company.address.map((l) => <span key={l}>{l}<br /></span>)}
            {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
          </address>
          <h3 className="footer__h3b">Service area</h3>
          <p>{company.serviceArea}</p>
          {company.social.length > 0 && (
            <ul className="footer__social">{company.social.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
          )}
        </Reveal>
      </div>
      <Reveal delay={0.2} className="wrap footer__base">
        <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
        <span>ForWater is the brand of {company.name}.</span>
      </Reveal>
    </footer>
  )
}
