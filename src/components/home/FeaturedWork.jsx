import { useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import { siteData } from '../../data/siteData.js'

export default function FeaturedWork() {
  const trackRef = useRef(null)
  const galleryRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { featuredWork } = siteData

  const [isHovering, setIsHovering] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 })

  const cursorX = useMotionValue(-120)
  const cursorY = useMotionValue(-120)
  const smoothX = useSpring(cursorX, { stiffness: 340, damping: 30 })
  const smoothY = useSpring(cursorY, { stiffness: 340, damping: 30 })

  const handleMouseMove = (e) => {
    if (!galleryRef.current) return
    const rect = galleryRef.current.getBoundingClientRect()
    cursorX.set(e.clientX - rect.left)
    cursorY.set(e.clientY - rect.top)

    if (!dragState.current.active || !trackRef.current) return
    const delta = (e.pageX - dragState.current.startX) * 1.2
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
    <section className="relative overflow-hidden bg-[#E6DCD3] py-[clamp(80px,10vw,150px)] text-[#2F4A5E]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
                <span className="h-px w-[34px] bg-[#2F4A5E]/40" aria-hidden="true" />
                <span>Featured Work</span>
              </p>
              <h2 className="font-serif text-[clamp(32px,4vw,54px)] font-normal leading-[1.08] text-[#2F4A5E]">
                In the field across New Hampshire.
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll to previous project"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#2F4A5E]/25 bg-[#F5F6F7]/80 text-[#2F4A5E] transition-colors hover:border-[#2F4A5E] hover:bg-[#F5F6F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A5E]"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll to next project"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#2F4A5E]/25 bg-[#F5F6F7]/80 text-[#2F4A5E] transition-colors hover:border-[#2F4A5E] hover:bg-[#F5F6F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A5E]"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Horizontal Drag-Scroll Gallery */}
      <div
        ref={galleryRef}
        data-drag-cursor="true"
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
        {/* Custom "Drag" cursor badge on desktop hover */}
        <AnimatePresence>
          {isHovering && !shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ x: smoothX, y: smoothY }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: isDragging ? 0.92 : 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-none absolute left-0 top-0 z-30 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F6F7]/65 bg-[#1D3242]/92 px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5F6F7] shadow-lg backdrop-blur-sm md:flex"
            >
              {isDragging ? 'Dragging' : 'Drag'}
            </motion.div>
          )}
        </AnimatePresence>

        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Featured projects horizontal gallery"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault()
              scrollByCard(1)
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault()
              scrollByCard(-1)
            }
          }}
          className="flex gap-6 overflow-x-auto px-[clamp(20px,5vw,64px)] pb-4 focus-visible:outline-2 focus-visible:outline-[#2F4A5E] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {featuredWork.map((proj) => (
            <article
              key={proj.id}
              className="group relative h-[460px] w-[82vw] shrink-0 overflow-hidden rounded-3xl border border-[#2F4A5E]/15 bg-[#1D3242] sm:h-[540px] sm:w-[440px] lg:w-[500px]"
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
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D3242]/92 via-[#1D3242]/28 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-7 text-[#F5F6F7] sm:p-8">
                <div className="flex flex-wrap items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A8C4D8]">
                  <span>{proj.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{proj.service}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-[clamp(24px,2.5vw,32px)] font-normal leading-[1.14] text-[#F5F6F7]">
                  {proj.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
