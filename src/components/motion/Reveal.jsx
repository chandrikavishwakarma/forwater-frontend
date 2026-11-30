import { motion, useReducedMotion } from 'framer-motion'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function Reveal({ children, delay = 0, duration = 0.8, className = '' }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        shouldReduceMotion
          ? { duration: 0.4, delay: Math.min(delay, 0.15) }
          : { duration, delay, ease: EASE_OUT }
      }
      className={className}
    >
      {children}
    </motion.div>
  )
}
