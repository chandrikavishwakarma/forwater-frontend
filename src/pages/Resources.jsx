import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react'
import Seo from '../components/common/Seo.jsx'
import PageHero from '../components/common/PageHero.jsx'
import ClosingCTA from '../components/common/ClosingCTA.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import WaveDivider from '../components/motion/WaveDivider.jsx'
import { services } from '../data/siteContent.js'

const TROUBLESHOOTING_GUIDES = [
  {
    title: 'No Water, No or Low Water Pressure?',
    category: 'Troubleshooting Guide',
    url: 'https://www.forwater.com/_files/ugd/4477a2_40651cffc62f4b04a03dea90752b9f93.pdf',
  },
  {
    title: 'Is Your Submersible Pump Healthy?',
    category: 'Troubleshooting Guide',
    url: 'https://www.forwater.com/_files/ugd/4477a2_256da54108ca41bf88588d7804ea4cf4.pdf',
  },
  {
    title: 'Artesian or Dug Well? What is the Difference?',
    category: 'Troubleshooting Guide',
    url: 'https://www.forwater.com/_files/ugd/4477a2_58e714312dcf4c73925ae7ac67e5bec8.pdf',
  },
  {
    title: 'Getting Your Drill Site Ready',
    category: 'Troubleshooting Guide',
    url: 'https://www.forwater.com/_files/ugd/4477a2_af7ff6b89a8048c3bb54d7b9ed303d3e.pdf',
  },
]

const USE_AND_CARE_MANUALS = [
  {
    title: 'Taste & Odor Filtration System',
    category: 'Use & Care Manual',
    url: 'https://www.forwater.com/_files/ugd/4477a2_92fef774b5174bc88fe9056f1bc.pdf',
  },
  {
    title: 'Big Blue Filtration System',
    category: 'Use & Care Manual',
    url: 'https://www.forwater.com/_files/ugd/4477a2_8322782986c94a4dad66946d184d60c9.pdf',
  },
  {
    title: 'Reverse Osmosis Drink Water System',
    category: 'Use & Care Manual',
    url: 'https://www.forwater.com/_files/ugd/4477a2_f80418df5a9f4744aa075507e163f32e.pdf',
  },
  {
    title: 'Water Softening System',
    category: 'Use & Care Manual',
    url: 'https://www.forwater.com/_files/ugd/4477a2_fabf6f678ee444a6a6f8a8ce3f3a4e03.pdf',
  },
]

function PdfRow({ doc, idx, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <a
        href={doc.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${doc.title} — View PDF (opens in a new tab)`}
        className="group flex items-center justify-between gap-6 border-b border-[#2F4A5E]/15 py-6 text-[#2F4A5E] no-underline transition-colors hover:text-[#2B6285] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
      >
        <div className="flex items-baseline gap-5">
          <span className="font-serif text-[20px] text-[#2B6285]">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <div>
            <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F4A5E]/82">
              <FileText size={12} aria-hidden="true" />
              {doc.category}
            </span>
            <h3 className="mt-1 font-serif text-[clamp(24px,2.5vw,32px)] font-normal leading-[1.15] text-[#2F4A5E] transition-transform duration-300 group-hover:translate-x-2">
              {doc.title}
            </h3>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2F4A5E]">
          <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2B6285] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
            View PDF
          </span>
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
          />
        </span>
      </a>
    </Reveal>
  )
}

export default function Resources() {
  return (
    <>
      <Seo
        title="Resources"
        description="Helpful starting points for New Hampshire well owners: free troubleshooting guides, use and care manuals, our services, and who to call when water stops."
      />

      <PageHero
        eyebrow="Resources"
        title={'Starting points\nfor well owners.'}
        italicWord="owners"
        intro="Guides and documents from the team will be collected here. Until then, these pages are the best places to start."
        breadcrumb={[{ label: 'Resources' }]}
        waveFill="#F5F6F7"
      />

      {/* Section 1: Free Troubleshooting Guides (Asymmetrical Split) */}
      <section
        className="overflow-x-clip bg-[#F5F6F7] py-[clamp(72px,9vw,132px)] text-[#2F4A5E]"
        aria-labelledby="heading-troubleshooting-guides"
      >
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <p className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
                <span className="h-px w-8 bg-[#A8C4D8]" aria-hidden="true" />
                <span>Resources</span>
              </p>
              <h2
                id="heading-troubleshooting-guides"
                className="font-serif text-[clamp(30px,3.8vw,50px)] font-normal leading-[1.08] text-[#2F4A5E]"
              >
                Free Troubleshooting Guides
              </h2>
              <p className="mt-4 max-w-[40ch] font-sans text-[16px] leading-[1.7] text-[#2F4A5E]/80">
                Practical PDF field notes prepared by our technicians for low pressure, pump checks,
                well types, and site readiness.
              </p>
            </Reveal>

            <div className="border-t border-[#2F4A5E]/15 lg:col-span-7">
              {TROUBLESHOOTING_GUIDES.map((doc, i) => (
                <PdfRow key={doc.url} doc={doc} idx={i} delay={i * 0.05} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#F5F6F7" fill="#E6DCD3" />

      {/* Section 2: Use and Care Manuals */}
      <section
        className="overflow-x-clip bg-[#E6DCD3] py-[clamp(72px,9vw,132px)] text-[#2F4A5E]"
        aria-labelledby="heading-use-care-manuals"
      >
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <p className="mb-4 flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2F4A5E]">
                <span className="h-px w-8 bg-[#2F4A5E]/40" aria-hidden="true" />
                <span>System Documentation</span>
              </p>
              <h2
                id="heading-use-care-manuals"
                className="font-serif text-[clamp(30px,3.8vw,50px)] font-normal leading-[1.08] text-[#2F4A5E]"
              >
                Use and Care Manuals
              </h2>
              <p className="mt-4 max-w-[40ch] font-sans text-[16px] leading-[1.7] text-[#2F4A5E]/80">
                Documents for troubleshooting and maintenance.
              </p>
            </Reveal>

            <div className="border-t border-[#2F4A5E]/15 lg:col-span-7">
              {USE_AND_CARE_MANUALS.map((doc, i) => (
                <PdfRow key={doc.url} doc={doc} idx={i} delay={i * 0.05} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <WaveDivider inline bg="#E6DCD3" fill="#F5F6F7" flip />

      {/* Section 3: Helpful Links Across the Site */}
      <section className="bg-[#F5F6F7] py-[clamp(72px,9vw,132px)] text-[#2F4A5E]">
        <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
          <Reveal className="mb-10">
            <h2 className="font-serif text-[clamp(28px,3.2vw,42px)] font-normal text-[#2F4A5E]">
              Explore more resources
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                to: '/no-water-or-pressure',
                title: 'Out of water?',
                text: 'Signs of a problem and the steps to take while you wait for help.',
                cta: 'Read more',
              },
              ...services
                .filter((s) => !s.to)
                .slice(0, 2)
                .map((s) => ({
                  to: `/services#${s.id}`,
                  title: s.title,
                  text: s.short,
                  cta: 'Read more',
                })),
              {
                to: '/services#testing-filtration',
                title: 'Testing your water',
                text: 'Talk to the team about water testing and filtration options.',
                cta: 'Read more',
              },
              {
                to: '/history',
                title: 'About the company',
                text: "Who we are and where we've worked since 1936.",
                cta: 'Read more',
              },
              {
                to: '/contact',
                title: 'Ask a question',
                text: "Can't find what you need? Send us a note.",
                cta: 'Contact',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <Link
                  to={item.to}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-[#2F4A5E]/12 bg-white p-7 text-[#2F4A5E] no-underline transition-all duration-300 hover:border-[#A8C4D8] hover:shadow-[0_14px_34px_rgba(47,74,94,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A5E]"
                >
                  <div>
                    <h3 className="font-serif text-[26px] font-normal text-[#2F4A5E]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-[15px] leading-[1.65] text-[#2F4A5E]/80">
                      {item.text}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#2B6285]">
                    <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#2B6285] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                      {item.cta}
                    </span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA topBg="#F5F6F7" />
    </>
  )
}
