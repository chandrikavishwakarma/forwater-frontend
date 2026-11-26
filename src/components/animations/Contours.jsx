// Slow-drifting aquifer contour lines. Pure SVG + CSS transform, GPU-friendly, paused for reduced motion.
export default function Contours({ className = '' }) {
  const rows = Array.from({ length: 9 })
  return (
    <svg className={`contours ${className}`} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="contours__g">
        {rows.map((_, i) => (
          <g key={i} className={`contours__layer contours__layer--${i}`}>
            <path
              className={`contours__line contours__line--${i}`}
              d={`M-100 ${90 + i * 52} C 150 ${40 + i * 52}, 350 ${150 + i * 52}, 600 ${90 + i * 52} S 1050 ${40 + i * 52}, 1300 ${100 + i * 52}`}
              fill="none"
              stroke="#A9D6D2"
              strokeOpacity={0.07 + (i % 3) * 0.05}
              strokeWidth="1"
            />
          </g>
        ))}
      </g>
    </svg>
  )
}

