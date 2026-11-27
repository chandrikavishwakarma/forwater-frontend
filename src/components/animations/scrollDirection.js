import { useState, useEffect } from 'react'

// Lazy scroll-direction observer: attaches scroll listener only while active subscribers exist.
let currentDirection = 'down'
let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0
let ticking = false
let listening = false
const subscribers = new Set()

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
  if (typeof window !== 'undefined' && !listening) {
    lastScrollY = window.scrollY
    window.addEventListener('scroll', handleScroll, { passive: true })
    listening = true
  }
  return () => {
    subscribers.delete(callback)
    if (typeof window !== 'undefined' && listening && subscribers.size === 0) {
      window.removeEventListener('scroll', handleScroll)
      listening = false
    }
  }
}

export function useScrollDirection() {
  const [dir, setDir] = useState(getScrollDirection)
  useEffect(() => {
    return subscribeScrollDirection(setDir)
  }, [])
  return dir
}
