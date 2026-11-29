import { useState } from 'react'
import Seo from '../components/common/Seo.jsx'
import Button from '../components/common/Button.jsx'
import Reveal from '../components/animations/Reveal.jsx'
import Contours from '../components/animations/Contours.jsx'
import { company, serviceForOptions } from '../data/siteContent.js'

// Configure in .env: VITE_FORM_ENDPOINT=https://... (accepts JSON POST). Without it, nothing is "sent".
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''
const empty = { name: '', email: '', phone: '', service: '', location: '', message: '', emergency: false, website: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address, like name@example.com.'
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a phone number with area code.'
  if (!v.service) e.service = 'Choose what you need help with.'
  if (v.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).'
  return e
}

function F({ id, label, req, errors, children }) {
  return (
    <div className={`field ${errors[id] ? 'field--err' : ''}`}>
      <label htmlFor={id}>{label}{req && <i aria-hidden="true"> *</i>}</label>
      {children}
      {errors[id] && <span className="err" id={`${id}-err`} role="alert">{errors[id]}</span>}
    </div>
  )
}

export default function Contact() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | unconfigured
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  async function submit(e) {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) { document.querySelector('[aria-invalid="true"]')?.focus(); return }
    if (v.website) return // honeypot
    if (!ENDPOINT) { setStatus('unconfigured'); return }
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...v, website: undefined }) })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent'); setV(empty)
    } catch { setStatus('error') }
  }

  const aria = (id) => ({ id, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `${id}-err` : undefined, value: v[id], onChange: set(id) })
  const mailBody = encodeURIComponent(`Name: ${v.name}\nPhone: ${v.phone}\nService: ${v.service}\nLocation: ${v.location}\n\n${v.message}`)

  return (
    <>
      <Seo title="Contact" description="Contact Contoocook Artesian Well Co. in Henniker, New Hampshire for well drilling, pump service, water testing, filtration or emergency water service." />

      {/* 1. Page Hero & Contact Information */}
      <section className="phero contact-hero">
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
          <Reveal y={26}>
            <p className="eyebrow">Contact Us</p>
            <h1 className="h-xl">Let's talk about your water.</h1>
            <p className="lead" style={{ marginTop: 20 }}>
              Tell us what's happening and which service you need. For out-of-water emergencies, calling is fastest.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="contact-info-grid">
              <div className="contact-info-card">
                <span className="contact-info-label">Company & Postal Address</span>
                <h2 className="contact-info-name">Contoocook Artesian Well Co.</h2>
                <p className="contact-info-detail">
                  524 Weare Road<br />
                  PO BOX 2036<br />
                  Henniker, NH 03242
                </p>
              </div>

              <div className="contact-info-card">
                <span className="contact-info-label">Telephone</span>
                <p className="contact-info-name">Call Us Direct</p>
                <p className="contact-info-detail">
                  <a href="tel:6034286060" className="contact-phone-link">603-428-6060</a>
                </p>
                <p className="contact-info-sub">Available for emergency calls & regular enquiries</p>
              </div>

              <div className="contact-info-card">
                <span className="contact-info-label">EMAIL US!</span>
                <p className="contact-info-name">Electronic Inquiries</p>
                <p className="contact-info-detail">
                  Email address: <a href="mailto:info@forwater.com" className="contact-email-link">info@forwater.com</a>
                </p>
                <p className="contact-info-sub">Service area: {company.serviceArea}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Two-Column Emergency Contact Layout */}
      <section className="sec sec--grey emergency-contact-sec" id="enquiry-form">
        <div className="wrap">
          <div className="emergency-contact-grid">

            {/* Left Column: Emergency Water Service Content */}
            <div className="emergency-contact-col emergency-contact-col--info">
              <Reveal>
                <div className="promo-badge">
                  <span className="promo-badge__star" aria-hidden="true">&#9733;</span>
                  Save $50
                </div>
                <h2 className="h-lg emergency-water-title">Emergency Water Service for Southern NH</h2>
                <p className="lead emergency-water-desc">
                  When you need emergency water service, Contoocook Artesian Well Company is the first and only number to call. Don’t call the plumber if there’s no water coming from the faucet and your house is served by a water well. In all likelihood, the issue is the submersible pump system which brings water from the well into the home. Diagnosing pump problems and getting your water running again is our specialty.
                </p>
                <div className="emergency-call-highlight">
                  <p className="emergency-call-text">We’re the first and only number to call:</p>
                  <a href="tel:6034286060" className="emergency-phone-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                    603-428-6060
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Existing Contact/Enquiry Form */}
            <div className="emergency-contact-col emergency-contact-col--form">
              <Reveal delay={0.08}>
                <div className="contact-form-card">
                  <p className="eyebrow" style={{ marginBottom: 12 }}>Service Request Form</p>
                  <h3 className="h-md" style={{ marginBottom: 8 }}>Request service</h3>
                  <p className="muted" style={{ marginBottom: 24, fontSize: 15 }}>Fields marked * are required.</p>

                  {status === 'sent' ? (
                    <div className="alert alert--ok" role="status" style={{ marginTop: 24 }}>
                      <b>Message sent.</b> Thank you, the team will be in touch. For urgent water problems, please also call {company.phone}.
                    </div>
                  ) : (
                    <form className="form" onSubmit={submit} noValidate>
                      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} aria-hidden="true" />
                      <div className="form__row">
                        <F errors={errors} id="name" label="Name" req><input type="text" autoComplete="name" {...aria('name')} /></F>
                        <F errors={errors} id="phone" label="Phone" req><input type="tel" autoComplete="tel" {...aria('phone')} /></F>
                      </div>
                      <F errors={errors} id="email" label="Email" req><input type="email" autoComplete="email" {...aria('email')} /></F>
                      <div className="form__row">
                        <F errors={errors} id="service" label="I need help with" req>
                          <select {...aria('service')}><option value="">Select a service</option>{serviceForOptions.map((o) => <option key={o}>{o}</option>)}</select>
                        </F>
                        <F errors={errors} id="location" label="Town or address"><input type="text" autoComplete="address-level2" {...aria('location')} /></F>
                      </div>
                      <F errors={errors} id="message" label="Message" req><textarea rows={4} {...aria('message')} /></F>
                      <label className="check"><input type="checkbox" checked={v.emergency} onChange={set('emergency')} /><span>This is an emergency (no water or very low pressure). I will also call {company.phone}.</span></label>

                      {status === 'unconfigured' && (
                        <div className="alert alert--warn" role="alert">
                          <b>This form isn't connected yet, so nothing has been sent.</b> Please call <a href="tel:6034286060">603-428-6060</a>{company.email && <> or <a href={`mailto:info@forwater.com?subject=Service request&body=${mailBody}`}>email us</a></>}.
                        </div>
                      )}
                      {status === 'error' && <div className="alert alert--warn" role="alert"><b>We couldn't send your message.</b> Check your connection and try again, or call 603-428-6060.</div>}

                      <div><Button type="submit" variant="solid" disabled={status === 'sending'} icon={status !== 'sending'}>{status === 'sending' ? 'Sending…' : 'Send request'}</Button></div>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Service Availability and Office Hours */}
      <section className="sec service-hours-sec">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Availability & Hours</p>
            <h2 className="h-lg" style={{ marginBottom: 36 }}>Service 7 Days a Week</h2>
          </Reveal>

          <div className="service-hours-grid">
            <Reveal delay={0.08} className="hours-card hours-card--emergency">
              <div className="hours-card__header">
                <span className="hours-card__tag">24/7 Coverage</span>
                <h3 className="hours-card__title">Emergency Service</h3>
              </div>
              <p className="hours-card__text">
                Call our number and a service technician will be paged immediately. He will return your call right away, discuss your concerns with you, and schedule a visit to fix the problem.
              </p>
              <div className="hours-card__cta">
                <a href="tel:6034286060" className="hours-card__phone">
                  Call (603) 428-6060
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="hours-card hours-card--regular">
              <div className="hours-card__header">
                <span className="hours-card__tag">Regular Dispatch</span>
                <h3 className="hours-card__title">Office hours, 7am to 5pm, Monday through Friday</h3>
              </div>
              <p className="hours-card__text">
                Our dispatcher is ready to answer your questions, troubleshoot problems, and arrange for a service crew to visit your location if necessary.
              </p>
              <div className="hours-card__cta">
                <span className="hours-card__note">Monday – Friday: 7:00 AM – 5:00 PM</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

    </>
  )
}
