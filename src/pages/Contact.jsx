import { useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Check,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Droplets,
} from 'lucide-react'
import Seo from '../components/common/Seo.jsx'
import PageHero from '../components/common/PageHero.jsx'
import ClosingCTA from '../components/common/ClosingCTA.jsx'
import RippleButton from '../components/common/RippleButton.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import WaveDivider from '../components/motion/WaveDivider.jsx'
import { useInViewport } from '../lib/useInViewport.js'
import { company, serviceForOptions } from '../data/siteContent.js'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''
const EASE_OUT = [0.22, 1, 0.36, 1]

const INITIAL_VALUES = {
  service: '',
  emergency: false,
  location: '',
  accessNotes: '',
  name: '',
  phone: '',
  email: '',
  message: '',
  website: '',
}

const STEP_LABELS = [
  { num: 1, title: 'Service type' },
  { num: 2, title: 'Location' },
  { num: 3, title: 'Contact details' },
  { num: 4, title: 'Confirmation' },
]

function FloatingInput({ id, label, error, hasValue, children }) {
  return (
    <div className="relative">
      {children}
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
          hasValue
            ? 'top-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#2B6285]'
            : 'top-4 text-[15px] text-[#2F4A5E]/80 peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.12em] peer-focus:text-[#2F4A5E]'
        }`}
      >
        {label}
      </label>
      {error && (
        <p
          id={`${id}-err`}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-[#991B1B]"
        >
          <AlertCircle size={13} aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [step, setStep] = useState(1)
  const [v, setV] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | unconfigured
  const shouldReduceMotion = useReducedMotion()
  const formCardRef = useRef(null)
  const isFormVisible = useInViewport(formCardRef, '100px 0px')

  const setField = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setV((prev) => ({ ...prev, [key]: val }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const validateStep = (targetStep) => {
    const e = {}
    if (targetStep === 1 && !v.service) {
      e.service = 'Choose what you need help with.'
    }
    if (targetStep === 2 && !v.location.trim()) {
      e.location = 'Enter your town or property address.'
    }
    if (targetStep === 3) {
      if (!v.name.trim()) e.name = 'Enter your name.'
      if (v.phone.replace(/\D/g, '').length < 10) {
        e.phone = 'Enter a phone number with area code.'
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) {
        e.email = 'Enter a valid email address, like name@example.com.'
      }
      if (v.message.trim().length < 10) {
        e.message = 'Tell us a little more (at least 10 characters).'
      }
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const nextStep = () => {
    if (!validateStep(step)) return
    setStep((prev) => Math.min(3, prev + 1))
  }

  const prevStep = () => {
    setErrors({})
    setStep((prev) => Math.max(1, prev - 1))
  }

  async function submitForm(e) {
    e.preventDefault()
    if (!validateStep(3)) {
      document.querySelector('[aria-invalid="true"]')?.focus()
      return
    }
    if (v.website) return // honeypot
    if (!ENDPOINT) {
      setStatus('unconfigured')
      setStep(4)
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...v, website: undefined }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setStep(4)
    } catch {
      setStatus('error')
    }
  }

  const resetForm = () => {
    setV(INITIAL_VALUES)
    setErrors({})
    setStatus('idle')
    setStep(1)
  }

  const mailBody = encodeURIComponent(
    `Name: ${v.name}\nPhone: ${v.phone}\nService: ${v.service}\nLocation: ${v.location}\nAccess notes: ${v.accessNotes}\n\n${v.message}`
  )

  const progressPercent = (step / 4) * 100
  const inputBase =
    'peer w-full rounded-xl border bg-white px-4 pb-2.5 pt-6 font-sans text-[15.5px] text-[#2F4A5E] outline-none transition-colors focus:border-[#2F4A5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A5E]'

  return (
    <>
      <Seo
        title="Contact"
        description="Contact Contoocook Artesian Well Co. in Henniker, New Hampshire for well drilling, pump service, water testing, filtration or emergency water service."
      />

      <PageHero
        eyebrow="Contact Us"
        title={"Let's talk about\nyour water."}
        italicWord="water"
        intro="Tell us what's happening and which service you need. For out-of-water emergencies, calling is fastest."
        breadcrumb={[{ label: 'Contact & Request Service' }]}
        waveFill="#F5F6F7"
      />

      {/* Multi-Step Request Service Form + Reassurance Sidebar */}
      <section className="overflow-x-clip bg-[#F5F6F7] py-[clamp(72px,9vw,132px)] text-[#2F4A5E]" id="enquiry-form">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Multi-Step Form */}
            <div className="lg:col-span-7">
              <div
                ref={formCardRef}
                className="rounded-3xl border border-[#2F4A5E]/14 bg-white p-6 shadow-[0_24px_60px_rgba(47,74,94,0.08)] sm:p-10"
              >
                {/* Step Indicator & Water-Filling Progress Line */}
                <div className="mb-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-[#2B6285]">
                      Step {step} of 4 · {STEP_LABELS[step - 1].title}
                    </p>
                    <span className="font-sans text-[12px] font-semibold text-[#2F4A5E]/80">
                      {Math.round(progressPercent)}% complete
                    </span>
                  </div>

                  {/* Water Progress Track */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E6DCD3]/70">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: step / 4 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.2 }
                          : { duration: 0.55, ease: EASE_OUT }
                      }
                      style={{ transformOrigin: 'left center' }}
                      className="h-full w-full rounded-full bg-gradient-to-r from-[#A8C4D8] via-[#5A8CAF] to-[#2F4A5E] will-change-transform"
                    />
                  </div>
                </div>

                <form onSubmit={submitForm} noValidate>
                  {/* Honeypot */}
                  <input
                    className="hidden"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={v.website}
                    onChange={setField('website')}
                    aria-hidden="true"
                  />

                  <AnimatePresence mode="wait">
                    {/* STEP 1: Service Type Cards */}
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                      >
                        <h2 className="font-serif text-[clamp(28px,3vw,38px)] font-normal text-[#2F4A5E]">
                          What can we help you with?
                        </h2>
                        <p className="mt-2 font-sans text-[15px] text-[#2F4A5E]/82">
                          Select the service that best matches your situation.
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {serviceForOptions.map((opt) => {
                            const selected = v.service === opt
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setV((prev) => ({ ...prev, service: opt }))
                                  setErrors((prev) => ({ ...prev, service: undefined }))
                                }}
                                aria-pressed={selected}
                                className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2F4A5E] ${
                                  selected
                                    ? 'border-[#2F4A5E] bg-[#A8C4D8]/30 shadow-sm'
                                    : 'border-[#2F4A5E]/15 bg-[#F5F6F7]/60 hover:border-[#5A8CAF]'
                                }`}
                              >
                                <span className="font-sans text-[14.5px] font-semibold text-[#2F4A5E]">
                                  {opt}
                                </span>
                                <span
                                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                                    selected
                                      ? 'border-[#2F4A5E] bg-[#2F4A5E] text-[#F5F6F7]'
                                      : 'border-[#2F4A5E]/25 bg-white'
                                  }`}
                                >
                                  {selected && <Check size={13} aria-hidden="true" />}
                                </span>
                              </button>
                            )
                          })}
                        </div>

                        {errors.service && (
                          <p
                            role="alert"
                            className="mt-3 flex items-center gap-1.5 font-sans text-[13px] font-medium text-[#991B1B]"
                          >
                            <AlertCircle size={14} aria-hidden="true" />
                            <span>{errors.service}</span>
                          </p>
                        )}

                        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-[#2F4A5E]/12 bg-[#E6DCD3]/45 p-4 font-sans text-[14px] text-[#2F4A5E]">
                          <input
                            type="checkbox"
                            checked={v.emergency}
                            onChange={setField('emergency')}
                            className="mt-0.5 h-4 w-4 accent-[#2F4A5E]"
                          />
                          <span>
                            This is an emergency (no water or very low pressure). I will also call{' '}
                            {company.phone}.
                          </span>
                        </label>

                        <div className="mt-8 flex justify-end">
                          <RippleButton type="button" variant="solid" onClick={nextStep}>
                            Continue to location
                          </RippleButton>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2: Location */}
                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                      >
                        <h2 className="font-serif text-[clamp(28px,3vw,38px)] font-normal text-[#2F4A5E]">
                          Where is the property located?
                        </h2>
                        <p className="mt-2 font-sans text-[15px] text-[#2F4A5E]/82">
                          We serve {company.serviceArea} from our base in Henniker.
                        </p>

                        <div className="mt-6 space-y-4">
                          <FloatingInput
                            id="location"
                            label="Town or street address in NH *"
                            error={errors.location}
                            hasValue={Boolean(v.location)}
                          >
                            <input
                              id="location"
                              type="text"
                              autoComplete="address-level2"
                              placeholder=" "
                              value={v.location}
                              onChange={setField('location')}
                              aria-invalid={Boolean(errors.location)}
                              aria-describedby={errors.location ? 'location-err' : undefined}
                              className={`${inputBase} ${
                                errors.location ? 'border-[#991B1B]' : 'border-[#2F4A5E]/20'
                              }`}
                            />
                          </FloatingInput>

                          <FloatingInput
                            id="accessNotes"
                            label="Property or gate notes (optional)"
                            hasValue={Boolean(v.accessNotes)}
                          >
                            <input
                              id="accessNotes"
                              type="text"
                              placeholder=" "
                              value={v.accessNotes}
                              onChange={setField('accessNotes')}
                              className={`${inputBase} border-[#2F4A5E]/20`}
                            />
                          </FloatingInput>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={prevStep}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#2F4A5E]/25 bg-transparent px-5 py-3.5 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-[#2F4A5E] transition-colors hover:border-[#2F4A5E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                          >
                            <ArrowLeft size={14} aria-hidden="true" />
                            <span>Back</span>
                          </button>

                          <RippleButton type="button" variant="solid" onClick={nextStep}>
                            Continue to contact
                          </RippleButton>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: Contact Details */}
                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                      >
                        <h2 className="font-serif text-[clamp(28px,3vw,38px)] font-normal text-[#2F4A5E]">
                          How should we reach you?
                        </h2>
                        <p className="mt-2 font-sans text-[15px] text-[#2F4A5E]/82">
                          Selected: <strong>{v.service}</strong> in <strong>{v.location}</strong>
                        </p>

                        <div className="mt-6 space-y-4">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <FloatingInput
                              id="name"
                              label="Name *"
                              error={errors.name}
                              hasValue={Boolean(v.name)}
                            >
                              <input
                                id="name"
                                type="text"
                                autoComplete="name"
                                placeholder=" "
                                value={v.name}
                                onChange={setField('name')}
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={errors.name ? 'name-err' : undefined}
                                className={`${inputBase} ${
                                  errors.name ? 'border-[#991B1B]' : 'border-[#2F4A5E]/20'
                                }`}
                              />
                            </FloatingInput>

                            <FloatingInput
                              id="phone"
                              label="Phone *"
                              error={errors.phone}
                              hasValue={Boolean(v.phone)}
                            >
                              <input
                                id="phone"
                                type="tel"
                                autoComplete="tel"
                                placeholder=" "
                                value={v.phone}
                                onChange={setField('phone')}
                                aria-invalid={Boolean(errors.phone)}
                                aria-describedby={errors.phone ? 'phone-err' : undefined}
                                className={`${inputBase} ${
                                  errors.phone ? 'border-[#991B1B]' : 'border-[#2F4A5E]/20'
                                }`}
                              />
                            </FloatingInput>
                          </div>

                          <FloatingInput
                            id="email"
                            label="Email *"
                            error={errors.email}
                            hasValue={Boolean(v.email)}
                          >
                            <input
                              id="email"
                              type="email"
                              autoComplete="email"
                              placeholder=" "
                              value={v.email}
                              onChange={setField('email')}
                              aria-invalid={Boolean(errors.email)}
                              aria-describedby={errors.email ? 'email-err' : undefined}
                              className={`${inputBase} ${
                                errors.email ? 'border-[#991B1B]' : 'border-[#2F4A5E]/20'
                              }`}
                            />
                          </FloatingInput>

                          <FloatingInput
                            id="message"
                            label="Message *"
                            error={errors.message}
                            hasValue={Boolean(v.message)}
                          >
                            <textarea
                              id="message"
                              rows={4}
                              placeholder=" "
                              value={v.message}
                              onChange={setField('message')}
                              aria-invalid={Boolean(errors.message)}
                              aria-describedby={errors.message ? 'message-err' : undefined}
                              className={`${inputBase} resize-y ${
                                errors.message ? 'border-[#991B1B]' : 'border-[#2F4A5E]/20'
                              }`}
                            />
                          </FloatingInput>
                        </div>

                        {status === 'error' && (
                          <div
                            role="alert"
                            className="mt-4 rounded-xl border border-[#991B1B]/30 bg-[#FEE2E2] p-4 font-sans text-[14px] text-[#991B1B]"
                          >
                            <strong>We couldn&apos;t send your message.</strong> Check your
                            connection and try again, or call 603-428-6060.
                          </div>
                        )}

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={prevStep}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#2F4A5E]/25 bg-transparent px-5 py-3.5 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-[#2F4A5E] transition-colors hover:border-[#2F4A5E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                          >
                            <ArrowLeft size={14} aria-hidden="true" />
                            <span>Back</span>
                          </button>

                          <RippleButton
                            type="submit"
                            variant="solid"
                            disabled={status === 'sending'}
                            icon={status !== 'sending'}
                          >
                            {status === 'sending' ? 'Sending…' : 'Send request'}
                          </RippleButton>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 4: Confirmation with Ripple + Check Animation */}
                    {step === 4 && (
                      <motion.div
                        key="step-4"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: EASE_OUT }}
                        className="py-6 text-center"
                      >
                        {/* Animated Ripple + Check */}
                        <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                          {!shouldReduceMotion && isFormVisible && (
                            <>
                              <motion.span
                                aria-hidden="true"
                                initial={{ scale: 0.5, opacity: 0.65 }}
                                animate={{ scale: 1.9, opacity: 0 }}
                                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                                className="absolute inset-0 rounded-full border border-[#A8C4D8] bg-[#A8C4D8]/25"
                              />
                              <motion.span
                                aria-hidden="true"
                                initial={{ scale: 0.5, opacity: 0.55 }}
                                animate={{ scale: 1.6, opacity: 0 }}
                                transition={{
                                  duration: 1.4,
                                  delay: 0.45,
                                  repeat: Infinity,
                                  ease: 'easeOut',
                                }}
                                className="absolute inset-0 rounded-full border border-[#5A8CAF]/50"
                              />
                            </>
                          )}

                          <motion.div
                            initial={shouldReduceMotion ? false : { scale: 0.6 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.45, ease: EASE_OUT }}
                            className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#2F4A5E] text-[#F5F6F7] shadow-md"
                          >
                            <Check size={28} strokeWidth={2.2} aria-hidden="true" />
                          </motion.div>
                        </div>

                        {status === 'sent' ? (
                          <div role="status" className="mt-6">
                            <h2 className="font-serif text-[34px] font-normal text-[#2F4A5E]">
                              Message sent.
                            </h2>
                            <p className="mx-auto mt-3 max-w-md font-sans text-[15.5px] leading-relaxed text-[#2F4A5E]/82">
                              Thank you, {v.name}. Our team will follow up about your{' '}
                              <strong>{v.service}</strong> request in <strong>{v.location}</strong>.
                              For urgent water problems, please also call {company.phone}.
                            </p>
                          </div>
                        ) : (
                          <div role="alert" className="mt-6">
                            <h2 className="font-serif text-[32px] font-normal text-[#2F4A5E]">
                              Ready to connect directly.
                            </h2>
                            <p className="mx-auto mt-3 max-w-md font-sans text-[15.5px] leading-relaxed text-[#2F4A5E]/82">
                              This form endpoint isn&apos;t connected yet, so nothing has been sent
                              automatically. Please call{' '}
                              <a href="tel:6034286060" className="font-bold underline">
                                603-428-6060
                              </a>{' '}
                              or{' '}
                              <a
                                href={`mailto:info@forwater.com?subject=Service request&body=${mailBody}`}
                                className="font-bold underline"
                              >
                                email info@forwater.com
                              </a>{' '}
                              with your details pre-filled.
                            </p>
                          </div>
                        )}

                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                          <RippleButton href="tel:6034286060" variant="aqua">
                            Call {company.phone}
                          </RippleButton>
                          <button
                            type="button"
                            onClick={resetForm}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#2F4A5E]/25 bg-transparent px-5 py-3.5 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-[#2F4A5E] hover:border-[#2F4A5E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                          >
                            Start another request
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>

            {/* Right: Persistent Sidebar with Phone, Save $50 Emergency Copy & Response Reassurance */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
              {/* Direct Phone & Reassurance Card */}
              <Reveal className="rounded-3xl bg-[#1D3242] p-8 text-[#F5F6F7] shadow-[0_24px_54px_rgba(29,50,66,0.18)]">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A8C4D8]/35 bg-[#A8C4D8]/15 px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#A8C4D8]">
                  <Droplets size={13} aria-hidden="true" />
                  <span>Save $50 · Emergency Service</span>
                </span>

                <h2 className="mt-5 font-serif text-[clamp(28px,3vw,36px)] font-normal leading-[1.12] text-[#F5F6F7]">
                  Emergency Water Service for Southern NH
                </h2>

                <p className="mt-4 font-sans text-[15px] leading-[1.7] text-[#F5F6F7]/82">
                  When you need emergency water service, Contoocook Artesian Well Company is the
                  first and only number to call. Don&apos;t call the plumber if there&apos;s no water
                  coming from the faucet and your house is served by a water well. In all likelihood,
                  the issue is the submersible pump system which brings water from the well into the
                  home. Diagnosing pump problems and getting your water running again is our
                  specialty.
                </p>

                <div className="mt-6 border-t border-white/15 pt-6">
                  <p className="font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#A8C4D8]">
                    We&apos;re the first and only number to call:
                  </p>
                  <a
                    href="tel:6034286060"
                    className="group mt-2 inline-flex items-center gap-3 font-serif text-[36px] leading-none text-[#F5F6F7] no-underline transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C4D8]"
                  >
                    <Phone size={24} className="text-[#A8C4D8]" aria-hidden="true" />
                    <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#A8C4D8] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                      603-428-6060
                    </span>
                  </a>
                </div>
              </Reveal>

              {/* Address & Hours Reassurance */}
              <Reveal
                delay={0.08}
                className="rounded-3xl border border-[#2F4A5E]/12 bg-white p-7 text-[#2F4A5E]"
              >
                <div className="space-y-5 font-sans text-[15px]">
                  <div className="flex items-start gap-3.5">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-[#5A8CAF]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#2F4A5E]">Contoocook Artesian Well Co.</p>
                      <p className="mt-0.5 text-[#2F4A5E]/80">
                        524 Weare Road, PO BOX 2036
                        <br />
                        Henniker, NH 03242
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail size={18} className="mt-0.5 shrink-0 text-[#5A8CAF]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#2F4A5E]">Email Us</p>
                      <a
                        href="mailto:info@forwater.com"
                        className="group relative mt-0.5 inline-block pb-0.5 text-[#2F4A5E]/85 no-underline transition-colors hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2B6285] after:transition-transform after:duration-300 hover:after:scale-x-100"
                      >
                        info@forwater.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock size={18} className="mt-0.5 shrink-0 text-[#5A8CAF]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#2F4A5E]">Service 7 Days a Week</p>
                      <p className="mt-0.5 text-[14px] leading-relaxed text-[#2F4A5E]/80">
                        24/7 Emergency Paging: A technician returns your call right away.
                        <br />
                        Office hours: 7am to 5pm, Monday through Friday.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#F5F6F7" fill="#E6DCD3" />

      {/* Service Availability & Office Hours Band */}
      <section className="bg-[#E6DCD3] py-[clamp(64px,8vw,116px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <Reveal className="mb-10">
            <p className="mb-3 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
              <span className="h-px w-8 bg-[#2F4A5E]/40" aria-hidden="true" />
              <span>Availability &amp; Hours</span>
            </p>
            <h2 className="font-serif text-[clamp(30px,3.6vw,48px)] font-normal text-[#2F4A5E]">
              Service 7 Days a Week
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal className="flex flex-col justify-between rounded-3xl border border-[#2F4A5E]/15 bg-[#F5F6F7] p-8">
              <div>
                <span className="inline-block rounded-full bg-[#A8C4D8]/45 px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F4A5E]">
                  24/7 Coverage
                </span>
                <h3 className="mt-4 font-serif text-[30px] font-normal text-[#2F4A5E]">
                  Emergency Service
                </h3>
                <p className="mt-3 font-sans text-[15.5px] leading-[1.7] text-[#2F4A5E]/82">
                  Call our number and a service technician will be paged immediately. He will return
                  your call right away, discuss your concerns with you, and schedule a visit to fix
                  the problem.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="tel:6034286060"
                  className="group inline-flex items-center gap-2 font-sans text-[14px] font-bold text-[#2F4A5E] no-underline transition-colors hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                >
                  <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2B6285] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                    Call (603) 428-6060
                  </span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="flex flex-col justify-between rounded-3xl border border-[#2F4A5E]/15 bg-[#F5F6F7] p-8"
            >
              <div>
                <span className="inline-block rounded-full bg-[#E6DCD3] px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F4A5E]">
                  Regular Dispatch
                </span>
                <h3 className="mt-4 font-serif text-[30px] font-normal text-[#2F4A5E]">
                  Office hours, 7am to 5pm, Monday through Friday
                </h3>
                <p className="mt-3 font-sans text-[15.5px] leading-[1.7] text-[#2F4A5E]/82">
                  Our dispatcher is ready to answer your questions, troubleshoot problems, and
                  arrange for a service crew to visit your location if necessary.
                </p>
              </div>
              <p className="mt-6 font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-[#2B6285]">
                Monday – Friday: 7:00 AM – 5:00 PM
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingCTA topBg="#E6DCD3" />
    </>
  )
}
