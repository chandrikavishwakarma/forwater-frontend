import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const VARIANT_CLASSES = {
  aqua: 'bg-[#A8C4D8] text-[#2F4A5E] border border-[#A8C4D8] hover:border-[#2F4A5E]/30',
  ghost: 'bg-[#F5F6F7]/90 text-[#2F4A5E] border border-[#2F4A5E] hover:bg-[#F5F6F7]',
  solid: 'bg-[#2F4A5E] text-[#F5F6F7] border border-[#2F4A5E]',
}

const RIPPLE_COLORS = {
  aqua: 'bg-[#F5F6F7]/45',
  ghost: 'bg-[#A8C4D8]/45',
  solid: 'bg-[#A8C4D8]/25',
}

export default function RippleButton({
  to,
  href,
  children,
  variant = 'aqua',
  onClick,
  type = 'button',
  disabled = false,
  icon = true,
  className = '',
}) {
  const containerRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [ripple, setRipple] = useState({ x: 0, y: 0, size: 0, key: 0 })
  const shouldReduceMotion = useReducedMotion()

  const triggerRipple = (e) => {
    setHovered(true)
    if (shouldReduceMotion || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2.4
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setRipple((prev) => ({ x, y, size, key: prev.key + 1 }))
  }

  const baseClasses = `relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-[2px] px-[26px] py-4 font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] leading-none no-underline transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B6285] ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.aqua
  } ${disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'} ${className}`

  const content = (
    <>
      {!shouldReduceMotion && hovered && ripple.size > 0 && (
        <motion.span
          key={ripple.key}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
          }}
          className={`pointer-events-none absolute rounded-full ${
            RIPPLE_COLORS[variant] || RIPPLE_COLORS.aqua
          }`}
        />
      )}
      <span className="relative z-10">{children}</span>
      {icon && (
        <motion.span
          aria-hidden="true"
          className="relative z-10 inline-flex items-center"
          animate={shouldReduceMotion ? { x: 0 } : { x: hovered ? 4 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <ArrowRight size={16} />
        </motion.span>
      )}
    </>
  )

  if (to) {
    return (
      <Link
        ref={containerRef}
        to={to}
        onMouseEnter={triggerRipple}
        onMouseLeave={() => setHovered(false)}
        className={baseClasses}
      >
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        ref={containerRef}
        href={href}
        onMouseEnter={triggerRipple}
        onMouseLeave={() => setHovered(false)}
        className={baseClasses}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={containerRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={triggerRipple}
      onMouseLeave={() => setHovered(false)}
      className={baseClasses}
    >
      {content}
    </button>
  )
}
