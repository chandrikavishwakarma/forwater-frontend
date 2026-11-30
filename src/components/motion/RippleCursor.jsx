import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

export default function RippleCursor() {
  const shouldReduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hoverInteractive, setHoverInteractive] = useState(false)
  const [ripples, setRipples] = useState([])

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.4 })
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.4 })

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setEnabled(false)
      return
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setEnabled(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [shouldReduceMotion])

  useEffect(() => {
    if (!enabled) return

    const onMove = (e) => {
      const target = e.target
      const inDragZone =
        target && typeof target.closest === 'function'
          ? Boolean(target.closest('[data-drag-cursor="true"]'))
          : false

      setVisible(!inDragZone)
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)

      const interactive =
        target && typeof target.closest === 'function'
          ? Boolean(target.closest('a, button, [role="button"], [role="tab"], input, select, textarea'))
          : false
      setHoverInteractive(interactive)
    }

    const onLeave = () => setVisible(false)

    const onDown = (e) => {
      const id = Date.now() + Math.random()
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }])
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id))
      }, 650)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled || shouldReduceMotion) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]">
      {/* Center dot */}
      <motion.span
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hoverInteractive ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2F4A5E]"
      />

      {/* Spring trailing ring that grows over links/buttons */}
      <motion.span
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 0.75 : 0,
          scale: hoverInteractive ? 1.65 : 1,
          borderColor: hoverInteractive ? '#5A8CAF' : 'rgba(47, 74, 94, 0.45)',
        }}
        transition={{ duration: 0.2 }}
        className="fixed left-0 top-0 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] bg-[#A8C4D8]/10"
      />

      {/* Expanding water ripple on click */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            style={{ left: r.x, top: r.y }}
            initial={{ scale: 0.2, opacity: 0.55 }}
            animate={{ scale: 2.8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="fixed h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#A8C4D8] bg-[#A8C4D8]/20"
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
