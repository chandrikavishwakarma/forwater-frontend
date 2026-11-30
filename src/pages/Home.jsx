import Seo from '../components/common/Seo.jsx'
import Hero from '../components/home/Hero.jsx'
import BrandStatement from '../components/home/BrandStatement.jsx'
import InteractiveServices from '../components/home/InteractiveServices.jsx'
import WaterJourney from '../components/home/WaterJourney.jsx'
import ExperienceAndTrust from '../components/home/ExperienceAndTrust.jsx'
import FeaturedWork from '../components/home/FeaturedWork.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import FinalCTA from '../components/home/FinalCTA.jsx'
import WaveDivider from '../components/motion/WaveDivider.jsx'
import { siteData } from '../data/siteData.js'

export default function Home() {
  return (
    <>
      <Seo
        title="Well Drilling & Pump Services in New Hampshire"
        description={siteData.company.description}
      />

      {/* Hero (WaveDivider flows into BrandStatement #F5F6F7) */}
      <Hero />

      {/* 1. Brand Statement (Light #F5F6F7) */}
      <BrandStatement />

      <WaveDivider inline bg="#F5F6F7" fill="#E6DCD3" />

      {/* 2. Interactive Services (Soft #E6DCD3) */}
      <InteractiveServices />

      <WaveDivider inline bg="#E6DCD3" fill="#F5F6F7" flip />

      {/* 3. Water Journey (Light #F5F6F7) */}
      <WaterJourney />

      <WaveDivider inline bg="#F5F6F7" fill="#1D3242" />

      {/* 4. Experience & Trust (Dark Navy #1D3242) */}
      <ExperienceAndTrust />

      <WaveDivider inline bg="#1D3242" fill="#E6DCD3" flip />

      {/* 5. Featured Work Drag Gallery (Soft #E6DCD3) */}
      <FeaturedWork />

      <WaveDivider inline bg="#E6DCD3" fill="#F5F6F7" />

      {/* 6. Testimonials (Light #F5F6F7) */}
      <Testimonials />

      <WaveDivider inline bg="#F5F6F7" fill="#1D3242" flip />

      {/* 7. Final CTA (Dark Navy / Full-width water #1D3242) */}
      {/* <FinalCTA /> */}
    </>
  )
}
