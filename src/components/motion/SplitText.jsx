import { motion, useReducedMotion } from 'framer-motion'

const EASE_OUT = [0.22, 1, 0.36, 1]

export default function SplitText({
  text = '',
  mode = 'words', // 'words' | 'chars'
  trigger = 'mount', // 'mount' | 'inView'
  delay = 0,
  stagger = 0.06,
  duration = 0.9,
  italicWord = '',
  underlineWord = '',
  className = '',
  as: Tag = 'h1',
}) {
  const shouldReduceMotion = useReducedMotion()
  const lines = text.split('\n')

  let globalUnitIndex = 0

  const renderToken = (token, tokenIndex, isLastInLine) => {
    const cleanToken = token.replace(/[.,!?;:]+$/, '')
    const punct = token.slice(cleanToken.length)

    const isItalic =
      italicWord && cleanToken.toLowerCase() === italicWord.toLowerCase()
    const isUnderlined =
      underlineWord && cleanToken.toLowerCase() === underlineWord.toLowerCase()

    const units = mode === 'chars' ? Array.from(token) : [token]

    const wordSpan = (
      <span
        key={`${token}-${tokenIndex}`}
        className={`relative inline-block ${isItalic ? 'italic' : ''}`}
      >
        {units.map((unit, uIdx) => {
          const idx = globalUnitIndex++
          const unitDelay = delay + idx * stagger

          const motionProps = shouldReduceMotion
            ? {
                initial: { opacity: 0 },
                ...(trigger === 'inView'
                  ? { whileInView: { opacity: 1 }, viewport: { once: true, amount: 0.25 } }
                  : { animate: { opacity: 1 } }),
                transition: { duration: 0.4, delay: Math.min(delay, 0.2) },
              }
            : {
                initial: { y: '105%', opacity: 0 },
                ...(trigger === 'inView'
                  ? {
                      whileInView: { y: '0%', opacity: 1 },
                      viewport: { once: true, amount: 0.25 },
                    }
                  : { animate: { y: '0%', opacity: 1 } }),
                transition: { duration, delay: unitDelay, ease: EASE_OUT },
              }

          return (
            <span key={uIdx} className="inline-block overflow-hidden align-bottom">
              <motion.span className="inline-block will-change-transform" {...motionProps}>
                {mode === 'chars' ? unit : cleanToken}
              </motion.span>
            </span>
          )
        })}

        {mode === 'words' && punct && (
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              initial={shouldReduceMotion ? { opacity: 0 } : { y: '105%', opacity: 0 }}
              {...(trigger === 'inView'
                ? {
                    whileInView: shouldReduceMotion ? { opacity: 1 } : { y: '0%', opacity: 1 },
                    viewport: { once: true, amount: 0.25 },
                  }
                : {
                    animate: shouldReduceMotion ? { opacity: 1 } : { y: '0%', opacity: 1 },
                  })}
              transition={
                shouldReduceMotion
                  ? { duration: 0.4 }
                  : { duration, delay: delay + (globalUnitIndex - 1) * stagger, ease: EASE_OUT }
              }
            >
              {punct}
            </motion.span>
          </span>
        )}

        {isUnderlined && (
          <motion.span
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 0, scaleX: 1 } : { scaleX: 0 }}
            {...(trigger === 'inView'
              ? {
                  whileInView: { opacity: 1, scaleX: 1 },
                  viewport: { once: true, amount: 0.25 },
                }
              : { animate: { opacity: 1, scaleX: 1 } })}
            transition={
              shouldReduceMotion
                ? { duration: 0.4 }
                : {
                    duration: 0.75,
                    delay: delay + globalUnitIndex * stagger + duration * 0.6,
                    ease: EASE_OUT,
                  }
            }
            className="absolute bottom-0.5 left-0 right-0 h-[4px] origin-left rounded-full bg-[#A8C4D8] sm:h-[5px]"
          />
        )}
      </span>
    )

    return (
      <span key={`wrap-${tokenIndex}`} className="inline-block">
        {wordSpan}
        {!isLastInLine && <span>&nbsp;</span>}
      </span>
    )
  }

  return (
    <Tag className={className}>
      {lines.map((line, lIdx) => {
        const words = line.trim().split(/\s+/)
        return (
          <span key={lIdx} className="block">
            {words.map((word, wIdx) => renderToken(word, wIdx, wIdx === words.length - 1))}
          </span>
        )
      })}
    </Tag>
  )
}
