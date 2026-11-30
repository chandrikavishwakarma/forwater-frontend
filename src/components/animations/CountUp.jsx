import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useMotionValue, useReducedMotion } from 'framer-motion'

export default function CountUp({
  from = 1900,
  to = 1936,
  duration = 1.1,
  delay = 1.6,
  startOnView = false,
  formatLocale = false,
  suffix = '',
  className = '',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.35 })
  const shouldReduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(shouldReduceMotion ? to : from)
  const count = useMotionValue(shouldReduceMotion ? to : from)

  const shouldStart = startOnView ? isInView : true

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(to)
      return
    }
    if (!shouldStart) return

    count.set(from)
    setDisplay(from)

    const controls = animate(count, to, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(Math.round(latest))
      },
    })

    return () => controls.stop()
  }, [from, to, duration, delay, shouldStart, shouldReduceMotion, count])

  const formatted = formatLocale ? display.toLocaleString() : String(display)

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  )
}
