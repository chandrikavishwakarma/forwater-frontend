import { useRef, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useScrollDirection } from './scrollDirection.js'

export default function Reveal({
  children,
  delay = 0,
  y = 22,
  as = 'div',
  className = '',
  style,
  amount = 0.05,
  direction: explicitDirection,
  ...props
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const scrollDir = useScrollDirection()
  const dir = explicitDirection || scrollDir
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current || reduce) return
    const el = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      {
        rootMargin: '-20px 0px -20px 0px',
        threshold: amount
      }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reduce, amount])

  if (reduce) {
    const Comp = as
    return <Comp className={className} style={style} {...props}>{children}</Comp>
  }

  // Direction-aware entrance offset:
  // When scrolling down: content smoothly moves downward into the visible area (starts at -y, moves down to 0)
  // When scrolling up: content smoothly moves upward into the visible area (starts at +y, moves up to 0)
  const offset = dir === 'down' ? -Math.abs(y) : Math.abs(y)

  const M = motion[as] || motion.div

  return (
    <M
      ref={ref}
      className={className}
      style={{
        ...style,
        willChange: 'transform, opacity'
      }}
      initial={{ opacity: 0, y: offset }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: offset }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      {...props}
    >
      {children}
    </M>
  )
}
