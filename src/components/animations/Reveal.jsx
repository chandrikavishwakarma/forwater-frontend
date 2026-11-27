import { useRef, useState, useLayoutEffect, useEffect } from 'react'

// Single shared IntersectionObserver for all Reveal elements across the site.
// Once an element enters (or is already above) the viewport, it reveals once and is unobserved.
let sharedObserver = null
const listeners = new Map()

function getSharedObserver() {
  if (sharedObserver || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return sharedObserver
  }
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
          const cb = listeners.get(entry.target)
          if (cb) {
            listeners.delete(entry.target)
            sharedObserver.unobserve(entry.target)
            cb()
          }
        }
      }
      // Also reveal any skipped elements now scrolled above the viewport (e.g., fast scrollbar drag / hash jump)
      for (const [targetEl, cb] of Array.from(listeners.entries())) {
        if (targetEl.getBoundingClientRect().bottom <= 0) {
          listeners.delete(targetEl)
          sharedObserver.unobserve(targetEl)
          cb()
        }
      }
      if (listeners.size === 0 && sharedObserver) {
        sharedObserver.disconnect()
        sharedObserver = null
      }
    },
    {
      rootMargin: '0px',
      threshold: 0.01
    }
  )
  return sharedObserver
}

function observeOnce(el, callback) {
  const obs = getSharedObserver()
  if (!obs) {
    callback()
    return () => {}
  }
  listeners.set(el, callback)
  obs.observe(el)
  return () => {
    listeners.delete(el)
    if (sharedObserver) {
      sharedObserver.unobserve(el)
      if (listeners.size === 0) {
        sharedObserver.disconnect()
        sharedObserver = null
      }
    }
  }
}

export default function Reveal({
  children,
  delay = 0,
  y = 20,
  as = 'div',
  className = '',
  style,
  amount: _amount,
  direction: _direction,
  ...props
}) {
  const ref = useRef(null)
  const revealedRef = useRef(false)
  const [phase, setPhase] = useState('init') // 'init' | 'hidden' | 'revealing' | 'settled'

  // Subtle upward movement clamped to 15-24px when non-zero
  const yOffset = y > 0 ? Math.min(Math.max(Math.abs(y), 15), 24) : 0
  const safeDelay = Math.min(Math.max(delay || 0, 0), 0.25)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || revealedRef.current) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || yOffset === 0) {
      revealedRef.current = true
      setPhase('settled')
      return
    }

    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight || document.documentElement.clientHeight

    // Keep above-the-fold and already-passed elements immediately visible with zero load blink
    if (rect.top < vh) {
      revealedRef.current = true
      setPhase('settled')
      return
    }

    setPhase('hidden')

    const cleanupObserve = observeOnce(el, () => {
      if (revealedRef.current) return
      revealedRef.current = true
      setPhase('revealing')
    })

    return cleanupObserve
  }, [yOffset])

  useEffect(() => {
    if (phase !== 'revealing') return
    const id = window.setTimeout(() => {
      setPhase('settled')
    }, Math.round((0.6 + safeDelay) * 1000) + 100)
    return () => window.clearTimeout(id)
  }, [phase, safeDelay])

  const handleTransitionEnd = (e) => {
    if (e.target === ref.current && e.propertyName === 'transform' && phase === 'revealing') {
      setPhase('settled')
    }
  }

  let animStyle
  if (phase === 'hidden') {
    animStyle = {
      opacity: 0,
      transform: `translate3d(0, ${yOffset}px, 0)`
    }
  } else if (phase === 'revealing') {
    animStyle = {
      opacity: 1,
      transform: 'translate3d(0, 0, 0)',
      transition: `opacity 600ms cubic-bezier(0.22, 1, 0.36, 1) ${safeDelay}s, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${safeDelay}s`,
      willChange: 'opacity, transform'
    }
  } else {
    animStyle = {
      opacity: 1,
      transform: 'none'
    }
  }

  const Comp = as
  return (
    <Comp
      ref={ref}
      className={className}
      style={{ ...style, ...animStyle }}
      onTransitionEnd={phase === 'revealing' ? handleTransitionEnd : undefined}
      {...props}
    >
      {children}
    </Comp>
  )
}
