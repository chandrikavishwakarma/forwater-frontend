import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useInViewport } from '../../lib/useInViewport.js'

const DEFAULT_POSTER =
  '/images/Gemini_Generated_Image_y09hyy09hyy09hyy.jpg'

export default function HeroVideo({
  src = '/landing.mp4',
  poster = DEFAULT_POSTER,
  playbackRate = 1,
  className = 'h-full w-full object-cover object-center',
}) {
  const wrapperRef = useRef(null)
  const videoRef = useRef(null)
  const [isReady, setIsReady] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const isVisible = useInViewport(wrapperRef, '120px 0px')

  const applyPlaybackRate = () => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate
    }
  }

  const handleVideoReady = () => {
    applyPlaybackRate()
    setIsReady(true)
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (video.readyState >= 1) {
      applyPlaybackRate()
    }
    if (video.readyState >= 2) {
      setIsReady(true)
    }
  }, [playbackRate])

  // Pause video whenever it leaves the viewport or user prefers reduced motion
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (shouldReduceMotion || !isVisible) {
      video.pause()
      return
    }
    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => { })
    }
  }, [isVisible, shouldReduceMotion])

  return (
    <div ref={wrapperRef} className="relative h-full w-full">
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        decoding="sync"
        fetchPriority="high"
        onError={(e) => {
          e.currentTarget.style.visibility = 'hidden'
        }}
        className="pointer-events-none block h-full w-full object-cover object-center"
      />
      {!shouldReduceMotion && (
        <video
          ref={videoRef}
          onLoadedMetadata={applyPlaybackRate}
          onLoadedData={handleVideoReady}
          onCanPlay={handleVideoReady}
          onPlay={applyPlaybackRate}
          style={{
            opacity: isReady ? 1 : 0,
            transition: 'opacity 0.8s ease',
          }}
          className={`absolute inset-0 ${className}`}
          src={src}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      )}
    </div>
  )
}
