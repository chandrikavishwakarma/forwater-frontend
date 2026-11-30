
const DEFAULT_POSTER =
  '/images/Gemini_Generated_Image_y09hyy09hyy09hyy.jpg'

export default function HeroVideo({
  poster = DEFAULT_POSTER,
  className = 'h-full w-full object-cover object-center',
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className={`block ${className}`}
      />
    </div>
  )
}
