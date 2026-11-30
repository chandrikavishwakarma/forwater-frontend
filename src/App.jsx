import { Suspense, lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/common/Navbar.jsx'
import Footer from './components/common/Footer.jsx'
import Loader from './components/common/Loader.jsx'
import LenisProvider from './components/motion/LenisProvider.jsx'
import PageTransition from './components/motion/PageTransition.jsx'
import RippleCursor from './components/motion/RippleCursor.jsx'
import Home from './pages/Home.jsx'

const Services = lazy(() => import('./pages/Services.jsx'))
const Emergency = lazy(() => import('./pages/Emergency.jsx'))
const History = lazy(() => import('./pages/History.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Resources = lazy(() => import('./pages/Resources.jsx'))
const Careers = lazy(() => import('./pages/Careers.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <RippleCursor />
        <Navbar />
        <main id="main">
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>
              <Suspense fallback={<Loader />}>
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/no-water-or-pressure" element={<Emergency />} />
                  <Route path="/history" element={<History />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/resources" element={<Resources />} />
                  <Route path="/open-positions" element={<Careers />} />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </PageTransition>
          </AnimatePresence>
        </main>
        <Footer />
      </LenisProvider>
    </MotionConfig>
  )
}
