import { useEffect, useState } from 'react'

/**
 * Tracks whether a referenced element is currently intersecting the viewport
 * so off-screen videos and infinite looping animations can pause cleanly.
 */
export function useInViewport(ref, rootMargin = '100px 0px') {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting))
      },
      { rootMargin, threshold: 0.01 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, rootMargin])

  return isVisible
}
