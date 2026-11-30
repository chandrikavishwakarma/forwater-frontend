import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useLenis } from './LenisProvider.jsx'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function PageTransition({ children }) {
  const shouldReduceMotion = useReducedMotion()
  const lenis = useLenis()

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [lenis])

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className="relative">
      {/* Water-colored panel that wipes up over the page, then reveals the new page (0.7s total) */}
      <motion.div
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={{ y: '-100%' }}
        exit={{ y: ['100%', '0%'] }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        className="pointer-events-none fixed inset-0 z-[150] bg-gradient-to-b from-[#A8C4D8] via-[#E6DCD3] to-[#F5F6F7]"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, delay: 0.12, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </div>
  )
}
