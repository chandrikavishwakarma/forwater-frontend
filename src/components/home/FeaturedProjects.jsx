import { useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const PROJECTS = [
  {
    id: 'henniker-bedrock',
    location: 'Henniker, NH',
    category: 'Artesian Well Drilling',
    title: 'Deep bedrock artesian well for hillside homestead',
    metric: '420 ft bore · 18 GPM yield',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    alt: 'New Hampshire hillside and misty valley surrounding well installation',
  },
  {
    id: 'concord-constant-pressure',
    location: 'Concord, NH',
    category: 'Pump Systems',
    title: 'Constant-pressure submersible upgrade for multi-bath home',
    metric: 'Variable-speed drive · Steady 60 PSI',
    image:
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Clear pressurized water surface flow',
  },
  {
    id: 'manchester-filtration',
    location: 'Manchester, NH',
    category: 'Water Testing & Filtration',
    title: 'Whole-home mineral filtration & reverse osmosis',
    metric: 'Big Blue + UV + RO drinking tap',
    image:
      'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Pure drinking water pouring cleanly',
  },
  {
    id: 'hopkinton-hydrofrac',
    location: 'Hopkinton, NH',
    category: 'Hydrofracturing',
    title: 'Bedrock hydrofracturing yield restoration',
    metric: 'Flow raised from 1.5 GPM to 11 GPM',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Granite mountain terrain representing bedrock hydrofracturing',
  },
  {
    id: 'bedford-builder',
    location: 'Bedford, NH',
    category: 'New Construction Well',
    title: 'Turnkey well, trenching & pressure tank for custom build',
    metric: 'Cased, sealed & tested before move-in',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
    alt: 'Wooded New England property prepared for custom home well',
  },
]

export default function FeaturedProjects() {
  const trackRef = useRef(null)
  const galleryRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const [isHovering, setIsHovering] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 })

  const cursorX = useMotionValue(-120)
  const cursorY = useMotionValue(-120)
  const smoothX = useSpring(cursorX, { stiffness: 360, damping: 30 })
  const smoothY = useSpring(cursorY, { stiffness: 360, damping: 30 })

  const handleMouseMove = (e) => {
    if (!galleryRef.current) return
    const rect = galleryRef.current.getBoundingClientRect()
    cursorX.set(e.clientX - rect.left)
    cursorY.set(e.clientY - rect.top)

    if (!dragState.current.active || !trackRef.current) return
    const delta = (e.pageX - dragState.current.startX) * 1.25
    trackRef.current.scrollLeft = dragState.current.scrollLeft - delta
  }

  const handleMouseDown = (e) => {
    if (!trackRef.current) return
    dragState.current = {
      active: true,
      startX: e.pageX,
      scrollLeft: trackRef.current.scrollLeft,
    }
    setIsDragging(true)
  }

  const stopDragging = () => {
    dragState.current.active = false
    setIsDragging(false)
  }

  const scrollByCard = (dir) => {
    if (!trackRef.current) return
    trackRef.current.scrollBy({ left: dir * 440, behavior: 'smooth' })
  }

  return (
    <section className="relative overflow-hidden bg-[#E6DCD3] py-[clamp(72px,9vw,140px)] text-[#2F4A5E]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
              <span className="h-px w-[34px] bg-[#A8C4D8]" aria-hidden="true" />
              <span>Featured Projects</span>
            </p>
            <h2 className="font-serif text-[clamp(30px,3.8vw,52px)] font-normal leading-[1.08] text-[#2F4A5E]">
              Field work across New Hampshire.
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous project"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#2F4A5E]/25 bg-[#F5F6F7]/80 text-[#2F4A5E] transition-colors hover:border-[#2F4A5E] hover:bg-[#F5F6F7]"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next project"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#2F4A5E]/25 bg-[#F5F6F7]/80 text-[#2F4A5E] transition-colors hover:border-[#2F4A5E] hover:bg-[#F5F6F7]"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Horizontal Drag-Scroll Gallery */}
      <div
        ref={galleryRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false)
          stopDragging()
        }}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={stopDragging}
        className="relative mt-10 select-none sm:mt-12 md:cursor-none"
      >
        {/* Custom "Drag" Cursor Pill (Desktop Hover) */}
        <AnimatePresence>
          {isHovering && !shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ x: smoothX, y: smoothY }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: isDragging ? 0.92 : 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-none absolute left-0 top-0 z-30 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F6F7]/60 bg-[#2F4A5E]/92 px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5F6F7] shadow-lg backdrop-blur-sm md:flex"
            >
              {isDragging ? 'Dragging' : 'Drag'}
            </motion.div>
          )}
        </AnimatePresence>

        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto px-[clamp(20px,5vw,64px)] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECTS.map((proj) => (
            <article
              key={proj.id}
              className="group relative h-[460px] w-[82vw] shrink-0 overflow-hidden border border-[#2F4A5E]/15 bg-[#2F4A5E] sm:h-[540px] sm:w-[440px] lg:w-[500px]"
            >
              <img
                src={proj.image}
                alt={proj.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F4A5E]/90 via-[#2F4A5E]/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 text-[#F5F6F7] sm:p-8">
                <div className="flex flex-wrap items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A8C4D8]">
                  <span>{proj.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{proj.category}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-[clamp(26px,2.6vw,34px)] font-normal leading-[1.12] text-[#F5F6F7]">
                  {proj.title}
                </h3>
                <p className="mt-3 inline-block border-t border-[#A8C4D8]/45 pt-2.5 font-sans text-[13px] text-[#F5F6F7]/85">
                  {proj.metric}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
