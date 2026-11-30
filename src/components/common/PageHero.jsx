import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import SplitText from '../motion/SplitText.jsx'
import WaveDivider from '../motion/WaveDivider.jsx'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function PageHero({
  eyebrow,
  title,
  italicWord = '',
  intro,
  breadcrumb = [],
  waveFill = '#F5F6F7',
  children,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative flex min-h-[62vh] flex-col justify-end overflow-hidden bg-[#1D3242] pb-20 pt-32 text-[#F5F6F7] sm:min-h-[66vh] sm:pb-24 sm:pt-36">
      {/* Water-textured video background with darker scrim */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          initial={
            shouldReduceMotion
              ? { scale: 1, filter: 'blur(0px)' }
              : { scale: 1.08, filter: 'blur(6px)' }
          }
          animate={{ scale: 1, filter: 'blur(0px)' }}
          transition={
            shouldReduceMotion ? { duration: 0.3 } : { duration: 1.6, ease: EASE_OUT }
          }
          className="h-full w-full will-change-transform"
        >
          <video
            className="h-full w-full object-cover object-center opacity-50"
            src="/landing.mp4"
            poster="/images/gallery/hero-drilling-rig-field-4477a2_e3d3fc2ad2854656b1a4f5dd684f0301.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(115deg,rgba(29,50,66,0.9)_0%,rgba(47,74,94,0.75)_52%,rgba(29,50,66,0.88)_100%)]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        {/* Breadcrumb */}
        {breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 list-none p-0 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#A8C4D8]">
              <li>
                <Link
                  to="/"
                  className="text-[#A8C4D8] no-underline transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8C4D8]"
                >
                  Home
                </Link>
              </li>
              {breadcrumb.map((item, idx) => (
                <li key={item.label} className="inline-flex items-center gap-2">
                  <ChevronRight size={13} aria-hidden="true" className="opacity-65" />
                  {item.to && idx < breadcrumb.length - 1 ? (
                    <Link
                      to={item.to}
                      className="text-[#A8C4D8] no-underline transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-[#F5F6F7]/90" aria-current="page">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Eyebrow */}
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.3 }
                : { duration: 0.6, delay: 0.1, ease: EASE_OUT }
            }
            className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#A8C4D8]"
          >
            <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </motion.p>
        )}

        {/* Page Title revealed via SplitText */}
        <SplitText
          as="h1"
          text={title}
          mode="words"
          trigger="mount"
          delay={0.2}
          stagger={0.05}
          duration={0.85}
          italicWord={italicWord}
          underlineWord={italicWord}
          className="max-w-[18ch] font-serif text-[clamp(36px,5vw,72px)] font-normal leading-[1.06] tracking-[-0.015em] text-[#F5F6F7]"
        />

        {/* Intro line */}
        {intro && (
          <motion.p
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.3 }
                : { duration: 0.7, delay: 0.55, ease: EASE_OUT }
            }
            className="mt-5 max-w-[54ch] font-sans text-[clamp(17px,1.5vw,20px)] leading-[1.7] text-[#F5F6F7]/85"
          >
            {intro}
          </motion.p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>

      <WaveDivider fill={waveFill} />
    </section>
  )
}
