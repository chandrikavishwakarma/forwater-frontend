import { useState, useEffect } from 'react'

// Global scroll-direction observer
// Single passive event listener throttled by requestAnimationFrame
let currentDirection = 'down'
let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0
let ticking = false
const subscribers = new Set()

if (typeof window !== 'undefined') {
  const onScrollUpdate = () => {
    const y = window.scrollY
    if (y <= 0) {
      if (currentDirection !== 'down') {
        currentDirection = 'down'
        subscribers.forEach((cb) => cb('down'))
      }
      lastScrollY = 0
      ticking = false
      return
    }
    const delta = y - lastScrollY

    // Require at least 4px delta to avoid trackpad micro-jitter
    if (Math.abs(delta) > 4) {
      const nextDir = delta > 0 ? 'down' : 'up'
      if (nextDir !== currentDirection) {
        currentDirection = nextDir
        subscribers.forEach((cb) => cb(nextDir))
      }
      lastScrollY = Math.max(0, y)
    }
    ticking = false
  }

  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(onScrollUpdate)
      ticking = true
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true })
}

export function resetScrollDirection() {
  currentDirection = 'down'
  lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0
  subscribers.forEach((cb) => cb('down'))
}

export function getScrollDirection() {
  return currentDirection
}

export function subscribeScrollDirection(callback) {
  subscribers.add(callback)
  return () => {
    subscribers.delete(callback)
  }
}

export function useScrollDirection() {
  const [dir, setDir] = useState(getScrollDirection)
  useEffect(() => {
    return subscribeScrollDirection(setDir)
  }, [])
  return dir
}
