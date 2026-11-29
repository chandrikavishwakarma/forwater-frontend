import { useState } from 'react'
import { IMG } from '../../data/images.js'

// Renders /images/<name>.jpg eagerly to prevent late scroll-in flashes; falls back to a branded placeholder if missing.
export default function Photo({ name, alt, eager = true, className = '', ratio, src, imgStyle, style }) {
  const [failed, setFailed] = useState(false)
  const imageSrc = src || IMG(name)
  return (
    <div className={`photo ${className}`} style={{ ...(ratio ? { aspectRatio: ratio } : {}), ...style }}>
      {failed ? (
        <div className="photo__ph" role="img" aria-label={alt}>
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <path key={i} d={`M-20 ${70 + i * 28} C 80 ${40 + i * 28}, 160 ${110 + i * 28}, 260 ${70 + i * 28} S 380 ${50 + i * 28}, 440 ${80 + i * 28}`} fill="none" stroke="#A8C4D8" strokeOpacity={0.12 + i * 0.03} strokeWidth="1" />
            ))}
          </svg>
          <span>Photograph: {name || 'photo'}</span>
        </div>
      ) : (
        <img
          src={imageSrc}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="sync"
          style={imgStyle}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
