import { motion, useReducedMotion } from 'framer-motion'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function PageTransition({ children }) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div>{children}</div>
  }

  return (
    <div className="relative">
      {/* Soft water-colored wipe curtain between routes */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="pointer-events-none fixed inset-0 z-[120] origin-top bg-gradient-to-b from-[#A8C4D8] via-[#E6DCD3] to-[#F5F6F7]"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </div>
  )
}
