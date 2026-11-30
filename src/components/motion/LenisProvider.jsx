import { createContext, useContext, useEffect, useState } from 'react'
import { frame, cancelFrame, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'

const LenisContext = createContext(null)

export function useLenis() {
  return useContext(LenisContext)
}

export default function LenisProvider({ children }) {
  const [lenis, setLenis] = useState(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) {
      setLenis(null)
      return
    }

    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })

    setLenis(instance)

    function update(data) {
      instance.raf(data.timestamp)
    }

    frame.update(update, true)

    return () => {
      cancelFrame(update)
      instance.destroy()
      setLenis(null)
    }
  }, [shouldReduceMotion])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}
