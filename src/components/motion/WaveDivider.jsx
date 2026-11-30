import { motion, useReducedMotion } from 'framer-motion'

export default function WaveDivider({
  fill = '#E6DCD3',
  bg = 'transparent',
  inline = false,
  flip = false,
  flipVertical = false,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion()

  const wrapperClass = inline
    ? `pointer-events-none relative w-full overflow-hidden leading-none ${className}`
    : `pointer-events-none absolute inset-x-0 bottom-0 z-20 overflow-hidden leading-none ${className}`

  const flipClass = [flip ? 'scale-x-[-1]' : '', flipVertical ? 'scale-y-[-1]' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div
      aria-hidden="true"
      style={inline ? { backgroundColor: bg } : undefined}
      className={wrapperClass}
    >
      <div className={`relative h-12 w-full sm:h-16 md:h-20 ${flipClass}`}>
        {/* Layer 1: translucent icy-blue wave drifting left (14s seamless periodic loop) */}
        <motion.svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-[200%] max-w-none will-change-transform"
          animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 14, repeat: Infinity, ease: 'linear' }
          }
        >
          <path
            d="M0,64 C180,96 540,32 720,64 C900,96 1260,32 1440,64 L1440,120 L0,120 Z"
            fill="#A8C4D8"
            fillOpacity="0.35"
          />
        </motion.svg>

        {/* Layer 2: target-fill wave drifting right in opposite direction (18s seamless periodic loop) */}
        <motion.svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-[200%] max-w-none will-change-transform"
          animate={shouldReduceMotion ? undefined : { x: ['-50%', '0%'] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 18, repeat: Infinity, ease: 'linear' }
          }
        >
          <path
            d="M0,76 C180,44 540,108 720,76 C900,44 1260,108 1440,76 L1440,120 L0,120 Z"
            fill={fill}
          />
        </motion.svg>
      </div>
    </div>
  )
}
