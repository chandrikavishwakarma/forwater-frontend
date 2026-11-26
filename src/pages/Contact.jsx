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
      <Seo title="Contact" description="Contact Contoocook Artesian Well Company in Henniker, New Hampshire for well drilling, pump service, water testing, filtration or emergency help." />
      <section className="contact">
        <div className="contact__side">
          <Contours />
          <Reveal y={26}>
            <p className="eyebrow">Contact</p>
            <h1 className="h-lg">Let's talk about your water.</h1>
            <p className="lead" style={{ marginTop: 20 }}>Tell us what's happening and which service you need. For out-of-water emergencies, calling is fastest.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl>
              <div><dt>Phone</dt><dd><a href={company.phoneHref}>{company.phone}</a></dd></div>
              <div><dt>Address</dt><dd>{company.address.join(', ')}</dd></div>
              {company.email && <div><dt>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>}
              <div><dt>Service area</dt><dd>{company.serviceArea}</dd></div>
            </dl>
          </Reveal>
        </div>

        <div className="contact__form">
          <Reveal delay={0.08}>
            <h2 className="h-md">Request service</h2>
            <p className="muted" style={{ marginTop: 10 }}>Fields marked * are required.</p>
          </Reveal>

          {status === 'sent' ? (
            <Reveal delay={0.14}>
              <div className="alert alert--ok" role="status" style={{ marginTop: 36 }}><b>Message sent.</b> Thank you, the team will be in touch. For urgent water problems, please also call {company.phone}.</div>
            </Reveal>
          ) : (
            <Reveal delay={0.14}>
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
                <F errors={errors} id="message" label="Message" req><textarea rows={5} {...aria('message')} /></F>
                <label className="check"><input type="checkbox" checked={v.emergency} onChange={set('emergency')} /><span>This is an emergency (no water or very low pressure). I will also call {company.phone}.</span></label>

                {status === 'unconfigured' && (
                  <div className="alert alert--warn" role="alert"><b>This form isn't connected yet, so nothing has been sent.</b> Please call <a href={company.phoneHref}>{company.phone}</a>{company.email && <> or <a href={`mailto:${company.email}?subject=Service request&body=${mailBody}`}>email us</a></>}.</div>
                )}
                {status === 'error' && <div className="alert alert--warn" role="alert"><b>We couldn't send your message.</b> Check your connection and try again, or call {company.phone}.</div>}

                <div><Button type="submit" variant="solid" disabled={status === 'sending'} icon={status !== 'sending'}>{status === 'sending' ? 'Sending…' : 'Send request'}</Button></div>
              </form>
            </Reveal>
          )}
        </div>
      </section>
    </>
  )
}
