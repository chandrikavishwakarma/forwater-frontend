import { motion, useReducedMotion } from 'framer-motion'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function SplitLines({
  lines = [],
  underlineWord = '',
  delay = 0.25,
  stagger = 0.15,
  duration = 0.65,
  triggerOnView = false,
  className = '',
  as: Tag = 'h1',
}) {
  const shouldReduceMotion = useReducedMotion()

  const renderLineContent = (line) => {
    if (!underlineWord) return line

    const lowerLine = line.toLowerCase()
    const lowerTarget = underlineWord.toLowerCase()
    const matchIndex = lowerLine.indexOf(lowerTarget)

    if (matchIndex === -1) return line

    const before = line.slice(0, matchIndex)
    const matched = line.slice(matchIndex, matchIndex + underlineWord.length)
    const after = line.slice(matchIndex + underlineWord.length)

    const underlineDelay = delay + (lines.length - 1) * stagger + duration * 0.72

    const underlineProps = shouldReduceMotion
      ? { initial: { scaleX: 1 }, animate: { scaleX: 1 }, transition: { duration: 0 } }
      : triggerOnView
        ? {
            initial: { scaleX: 0 },
            whileInView: { scaleX: 1 },
            viewport: { once: true, amount: 0.25 },
            transition: { duration: 0.55, delay: underlineDelay, ease: EASE_OUT },
          }
        : {
            initial: { scaleX: 0 },
            animate: { scaleX: 1 },
            transition: { duration: 0.55, delay: underlineDelay, ease: EASE_OUT },
          }

    return (
      <>
        {before}
        <span className="relative inline-block pb-1">
          <span className="relative z-10">{matched}</span>
          <motion.span
            aria-hidden="true"
            {...underlineProps}
            className="absolute bottom-1 left-0 right-0 z-0 h-[5px] origin-left rounded-full bg-[#A8C4D8]/85 sm:h-[6px]"
          />
        </span>
        {after}
      </>
    )
  }

  return (
    <Tag className={className}>
      {lines.map((line, i) => {
        const lineProps = shouldReduceMotion
          ? { initial: { y: '0%' }, animate: { y: '0%' }, transition: { duration: 0 } }
          : triggerOnView
            ? {
                initial: { y: '100%' },
                whileInView: { y: '0%' },
                viewport: { once: true, amount: 0.25 },
                transition: { duration, delay: delay + i * stagger, ease: EASE_OUT },
              }
            : {
                initial: { y: '100%' },
                animate: { y: '0%' },
                transition: { duration, delay: delay + i * stagger, ease: EASE_OUT },
              }

        return (
          <span key={line} className="block overflow-hidden">
            <motion.span className="block will-change-transform" {...lineProps}>
              {renderLineContent(line)}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}
