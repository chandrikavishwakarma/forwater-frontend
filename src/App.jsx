import { Suspense, lazy, useLayoutEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/common/Navbar.jsx'
import Footer from './components/common/Footer.jsx'
import Loader from './components/common/Loader.jsx'
import Home from './pages/Home.jsx'
const Services = lazy(() => import('./pages/Services.jsx'))
const Emergency = lazy(() => import('./pages/Emergency.jsx'))
const History = lazy(() => import('./pages/History.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Resources = lazy(() => import('./pages/Resources.jsx'))
const Careers = lazy(() => import('./pages/Careers.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollToTop />
      <Navbar />
      <main id="main">
        <Suspense fallback={<Loader />}>
          <Routes>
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
      </main>
      <Footer />
    </>
  )
}
