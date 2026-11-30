import { useReducedMotion } from 'framer-motion'
import Reveal from '../motion/Reveal.jsx'
import { siteData } from '../../data/siteData.js'

const TILE_CONFIG = [
  // Tile 1: columns 1-3, rows 1-2 (tall)
  {
    layoutClass:
      'aspect-[16/10] md:aspect-auto lg:col-start-1 lg:col-end-4 lg:row-start-1 lg:row-end-3',
    objectPosition: 'object-[56%_40%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 250px',
    width: 800,
    height: 533,
  },
  // Tile 2: columns 4-7, row 1
  {
    layoutClass:
      'aspect-[16/10] md:aspect-auto lg:col-start-4 lg:col-end-8 lg:row-start-1 lg:row-end-2',
    objectPosition: 'object-[35%_50%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 330px',
    width: 800,
    height: 533,
  },
  // Tile 3: columns 8-12, rows 1-2 (large)
  {
    layoutClass:
      'aspect-[16/10] md:aspect-auto lg:col-start-8 lg:col-end-13 lg:row-start-1 lg:row-end-3',
    objectPosition: 'object-center',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 420px',
    width: 800,
    height: 533,
  },
  // Tile 4: columns 4-7, row 2
  {
    layoutClass:
      'aspect-[16/10] md:aspect-auto lg:col-start-4 lg:col-end-8 lg:row-start-2 lg:row-end-3',
    objectPosition: 'object-[50%_45%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 330px',
    width: 800,
    height: 533,
  },
  // Tile 5: columns 1-8, row 3 (wide panoramic); spans both columns on tablet
  {
    layoutClass:
      'aspect-[16/10] md:aspect-auto md:col-span-2 lg:col-start-1 lg:col-end-9 lg:row-start-3 lg:row-end-4',
    objectPosition: 'object-[50%_62%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 96vw, 665px',
    width: 1000,
    height: 560,
  },
  // Tile 6: columns 9-12, row 3
  {
    layoutClass:
      'aspect-[16/10] md:aspect-auto lg:col-start-9 lg:col-end-13 lg:row-start-3 lg:row-end-4',
    objectPosition: 'object-[60%_65%]',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 330px',
    width: 800,
    height: 533,
  },
]

function buildUnsplashSrcSet(url) {
  return [480, 800, 1000]
    .map((width) => `${url.replace(/([?&]w=)\d+/, `$1${width}`)} ${width}w`)
    .join(', ')
}

export default function FeaturedWork() {
  const shouldReduceMotion = useReducedMotion()
  const { featuredWork } = siteData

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

      {/* Compact Framed Photo Gallery Grid */}
      <div className="mx-auto mt-10 max-w-5xl px-[clamp(20px,5vw,64px)] sm:mt-12">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:auto-rows-[160px] lg:grid-cols-12 lg:auto-rows-[150px]">
          {featuredWork.map((proj, index) => {
            const tile = TILE_CONFIG[index] || TILE_CONFIG[1]

            return (
              <Reveal key={proj.id} delay={index * 0.06} className={tile.layoutClass}>
                <figure
                  tabIndex={0}
                  aria-label={`${proj.title}. ${proj.location}, ${proj.category}.`}
                  className="group relative m-0 h-full w-full overflow-hidden outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A5E]"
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
                    style={
                      shouldReduceMotion
                        ? undefined
                        : { transition: 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)' }
                    }
                    className={`block h-full w-full object-cover ${tile.objectPosition} ${
                      shouldReduceMotion
                        ? ''
                        : 'group-hover:scale-[1.06] group-focus-visible:scale-[1.06]'
                    }`}
                  />

                  <figcaption
                    className={`pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#1D3242]/88 via-[#1D3242]/28 to-transparent p-3.5 text-[#F5F6F7] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-75 sm:p-4`}
                  >
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8C4D8]">
                      {proj.location} <span aria-hidden="true">·</span> {proj.category}
                    </span>
                    <span className="mt-1 font-serif text-[clamp(16px,1.5vw,20px)] font-normal leading-[1.15] text-[#F5F6F7]">
                      {proj.title}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
