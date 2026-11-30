import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Reveal from '../motion/Reveal.jsx'
import { useInViewport } from '../../lib/useInViewport.js'
import { siteData } from '../../data/siteData.js'

const EASE_OUT = [0.22, 1, 0.36, 1]
const IN_VIEW_VIEWPORT = { once: true, amount: 0.15, margin: '-50px' }

const TILE_CONFIG = [
  // Tile 1: columns 1-3, rows 1-2 (tall)
  {
    layoutClass:
      'aspect-[4/3] md:aspect-auto lg:col-start-1 lg:col-end-4 lg:row-start-1 lg:row-end-3',
    objectPosition: 'object-[58%_45%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw',
    width: 800,
    height: 533,
    parallaxRange: [-14, 14],
  },
  // Tile 2: columns 4-7, row 1
  {
    layoutClass:
      'aspect-[4/3] md:aspect-auto lg:col-start-4 lg:col-end-8 lg:row-start-1 lg:row-end-2',
    objectPosition: 'object-[35%_50%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 34vw',
    width: 800,
    height: 533,
    parallaxRange: [-10, 10],
  },
  // Tile 3: columns 8-12, rows 1-2 (large)
  {
    layoutClass:
      'aspect-[4/3] md:aspect-auto lg:col-start-8 lg:col-end-13 lg:row-start-1 lg:row-end-3',
    objectPosition: 'object-center',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 42vw',
    width: 800,
    height: 533,
    parallaxRange: [-15, 15],
  },
  // Tile 4: columns 4-7, row 2
  {
    layoutClass:
      'aspect-[4/3] md:aspect-auto lg:col-start-4 lg:col-end-8 lg:row-start-2 lg:row-end-3',
    objectPosition: 'object-[50%_45%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 34vw',
    width: 800,
    height: 533,
    parallaxRange: [-11, 11],
  },
  // Tile 5: columns 1-8, row 3 (wide panoramic); spans both columns on tablet
  {
    layoutClass:
      'aspect-[4/3] md:aspect-auto md:col-span-2 lg:col-start-1 lg:col-end-9 lg:row-start-3 lg:row-end-4',
    objectPosition: 'object-[50%_60%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 98vw, 66vw',
    width: 1000,
    height: 560,
    parallaxRange: [-12, 12],
  },
  // Tile 6: columns 9-12, row 3
  {
    layoutClass:
      'aspect-[4/3] md:aspect-auto lg:col-start-9 lg:col-end-13 lg:row-start-3 lg:row-end-4',
    objectPosition: 'object-[65%_62%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 34vw',
    width: 800,
    height: 533,
    parallaxRange: [-10, 10],
  },
]

function buildUnsplashSrcSet(url) {
  return [480, 800, 1000]
    .map((width) => `${url.replace(/([?&]w=)\d+/, `$1${width}`)} ${width}w`)
    .join(', ')
}

function GalleryTile({ proj, index, tile, scrollYProgress, shouldReduceMotion }) {
  const parallaxY = useTransform(scrollYProgress, [0, 1], tile.parallaxRange)
  const tileNum = String(index + 1).padStart(2, '0')

  return (
    <div
      className={`${tile.layoutClass} transition-[opacity,filter] duration-500 ease-out ${
        shouldReduceMotion
          ? ''
          : '[@media(hover:hover)]:group-hover/grid:opacity-[0.65] [@media(hover:hover)]:group-hover/grid:saturate-[0.7] [@media(hover:hover)]:hover:!opacity-100 [@media(hover:hover)]:hover:!saturate-100 focus-within:!opacity-100 focus-within:!saturate-100'
      }`}
    >
      {/* One wrapper for clip-path curtain reveal */}
      <motion.div
        variants={
          shouldReduceMotion
            ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
            : {
                hidden: { clipPath: 'inset(0 100% 0 0)' },
                visible: { clipPath: 'inset(0 0% 0 0)' },
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.35 }
            : { duration: 1.0, delay: index * 0.1, ease: EASE_OUT }
        }
        className="h-full w-full overflow-hidden"
      >
        <figure
          tabIndex={0}
          aria-label={`${tileNum} — ${proj.title}. ${proj.location}, ${proj.category}.`}
          className="group/tile relative m-0 h-full w-full overflow-hidden bg-[#1D3242] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A5E]"
        >
          {/* Separate inner element for slow vertical parallax (~20-30px range) + initial scale */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: parallaxY }}
            variants={
              shouldReduceMotion
                ? { hidden: { scale: 1 }, visible: { scale: 1 } }
                : { hidden: { scale: 1.1 }, visible: { scale: 1 } }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 1.0, delay: index * 0.1, ease: EASE_OUT }
            }
            className="relative -mt-[15px] h-[calc(100%+30px)] w-full will-change-transform"
          >
            <img
              src={proj.image}
              srcSet={buildUnsplashSrcSet(proj.image)}
              sizes={tile.sizes}
              width={tile.width}
              height={tile.height}
              alt={proj.alt}
              loading="lazy"
              decoding="async"
              style={{
                filter: 'saturate(0.92) contrast(1.04)',
                transition: shouldReduceMotion
                  ? 'none'
                  : 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className={`block h-full w-full object-cover ${tile.objectPosition} ${
                shouldReduceMotion
                  ? ''
                  : 'group-hover/tile:scale-[1.06] group-focus-visible/tile:scale-[1.06]'
              }`}
            />
          </motion.div>

          {/* Consistent subtle blue palette tint (~12%) that fades out on hover/focus */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#2F4A5E]/[0.12] mix-blend-multiply transition-opacity duration-500 ease-out group-hover/tile:opacity-0 group-focus-visible/tile:opacity-0"
          />

          {/* Top scrim + small corner index ("01" - "06") */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1D3242]/55 via-[#1D3242]/20 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5F6F7]"
          >
            {tileNum}
          </span>

          {/* Bottom caption gradient: fades in on hover/focus; dimly visible at all times on touch */}
          <figcaption className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#1D3242]/90 via-[#1D3242]/32 to-transparent p-4 text-[#F5F6F7] opacity-0 transition-opacity duration-500 ease-out group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100 [@media(hover:none)]:opacity-80 sm:p-5">
            <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#A8C4D8]">
              {proj.location} <span aria-hidden="true">·</span> {proj.category}
            </span>
            <span className="mt-1 font-serif text-[clamp(17px,1.5vw,22px)] font-normal leading-[1.15] text-[#F5F6F7]">
              {proj.title}
            </span>
          </figcaption>
        </figure>
      </motion.div>
    </div>
  )
}

export default function FeaturedWork() {
  const gridRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isGridVisible = useInViewport(gridRef, '100px 0px')
  const { featuredWork } = siteData

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  })

  return (
    <section className="relative overflow-hidden bg-[#E6DCD3] py-[clamp(80px,10vw,150px)] text-[#2F4A5E]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <Reveal>
          <div className="text-center">
            <p className="mb-4 inline-flex items-center justify-center gap-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
              <span className="h-px w-[34px] bg-[#2F4A5E]/40" aria-hidden="true" />
              <span>Featured Work</span>
            </p>
            <h2 className="mx-auto font-serif text-[clamp(32px,4vw,54px)] font-normal leading-[1.08] text-[#2F4A5E]">
              In the field across New Hampshire.
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Full-Width 12-Column Editorial Bento Gallery (no 100vw or negative margins) */}
      <div ref={gridRef} className="relative mt-12 w-full overflow-hidden px-4 md:px-6 sm:mt-16">
        {/* Subtle grid-wide animated caustic light overlay */}
        {!shouldReduceMotion && isGridVisible && (
          <motion.div
            aria-hidden="true"
            animate={{
              x: ['-6%', '6%', '-6%'],
              y: ['-5%', '5%', '-5%'],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.9) 0%, rgba(168,196,216,0.45) 38%, transparent 72%)',
            }}
            className="pointer-events-none absolute -inset-1/4 z-20 opacity-[0.06] mix-blend-soft-light"
          />
        )}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW_VIEWPORT}
          className="group/grid grid grid-cols-1 gap-[10px] md:grid-cols-2 md:auto-rows-[clamp(200px,28vw,280px)] lg:grid-cols-12 lg:auto-rows-[clamp(180px,19vw,300px)]"
        >
          {featuredWork.map((proj, index) => (
            <GalleryTile
              key={proj.id}
              proj={proj}
              index={index}
              tile={TILE_CONFIG[index] || TILE_CONFIG[1]}
              scrollYProgress={scrollYProgress}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </motion.div>

        {/* Bottom Meta Row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW_VIEWPORT}
          className="mt-8"
        >
          <motion.div
            aria-hidden="true"
            variants={
              shouldReduceMotion
                ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
                : { hidden: { scaleX: 0 }, visible: { scaleX: 1 } }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.35 }
                : { duration: 0.75, delay: 0.6, ease: EASE_OUT }
            }
            className="h-px w-full origin-left bg-[#2F4A5E]/20"
          />

          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            transition={
              shouldReduceMotion
                ? { duration: 0.35 }
                : { duration: 0.55, delay: 0.85, ease: EASE_OUT }
            }
            className="flex flex-wrap items-center justify-between gap-4 pt-4 font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2F4A5E]"
          >
            <span>01 — {String(featuredWork.length).padStart(2, '0')}</span>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-[#2F4A5E] no-underline transition-colors hover:text-[#1D3242] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
            >
              <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2F4A5E] after:transition-transform after:duration-300 after:ease-out group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100">
                View all projects
              </span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
