import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function HeroVideo({
  src = '/landing.mp4',
  poster = '/images/hero-poster.jpg',
  playbackRate = 1,
  className = 'h-full w-full object-cover object-center',
}) {
  const videoRef = useRef(null)
  const [isReady, setIsReady] = useState(false)
  const shouldReduceMotion = useReducedMotion()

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

  return (
    <div className="relative h-full w-full">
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
      <video
        ref={videoRef}
        onLoadedMetadata={applyPlaybackRate}
        onLoadedData={handleVideoReady}
        onCanPlay={handleVideoReady}
        onPlay={applyPlaybackRate}
        style={{
          opacity: isReady ? 1 : 0,
          transition: shouldReduceMotion ? 'none' : 'opacity 0.8s ease',
        }}
        className={`absolute inset-0 ${className}`}
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
    </div>
  )
}
