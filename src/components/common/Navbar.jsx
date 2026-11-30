import { useEffect, useState, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import { nav } from '../../data/siteContent.js'

const mainNav = nav.filter((n) => ['/', '/services', '/history'].includes(n.to))
const moreNav = nav.filter((n) => ['/no-water-or-pressure', '/resources'].includes(n.to))
const EASE_OUT = [0.22, 1, 0.36, 1]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [drawerMoreOpen, setDrawerMoreOpen] = useState(false)
  const { pathname } = useLocation()
  const moreRef = useRef(null)
  const timeoutRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const isMoreActive = moreNav.some((n) => pathname === n.to)

  useEffect(() => {
    setOpen(false)
    setMoreOpen(false)
    if (isMoreActive) setDrawerMoreOpen(true)
  }, [pathname, isMoreActive])

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    function handleClickOutside(e) {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false)
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setMoreOpen(false)
        setOpen(false)
      }
    }
    if (moreOpen || open) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [moreOpen, open])

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setMoreOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setMoreOpen(false)
    }, 180)
  }

  const isHome = pathname === '/'
  const useLightNavText = !isHome && !isScrolled
  const navBaseDelay = isHome ? 1.92 : 0.08

  const navItemAnim = (index) =>
    shouldReduceMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }
      : {
          initial: { opacity: 0, y: -10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay: navBaseDelay + 0.08 + index * 0.06, ease: EASE_OUT },
        }

  return (
    <motion.header
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0.3 }
          : { duration: 0.75, delay: navBaseDelay, ease: EASE_OUT }
      }
      className={`nav ${isScrolled ? 'nav--solid' : ''}`}
    >
      <div className="nav__bar">
        <div
          className={`inline-flex items-center transition-all duration-300 ${
            useLightNavText ? 'rounded-xl bg-[#F5F6F7]/92 px-3 py-1 shadow-sm' : ''
          }`}
        >
          <Logo light />
        </div>
        <nav className="nav__links" aria-label="Primary">
          {mainNav.map((n, index) => (
            <motion.div key={n.to} {...navItemAnim(index)} className="inline-flex items-center">
              <NavLink
                to={n.to}
                end={n.to === '/'}
                className={`nav__link ${useLightNavText ? '!text-[#F5F6F7]' : ''}`}
              >
                {n.label}
              </NavLink>
            </motion.div>
          ))}
          <motion.div
            {...navItemAnim(mainNav.length)}
            className="nav__more"
            ref={moreRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onPointerEnter={handleMouseEnter}
            onPointerLeave={handleMouseLeave}
          >
            <button
              type="button"
              className={`nav__link nav__more-btn ${moreOpen ? 'open' : ''} ${isMoreActive ? 'active' : ''} ${
                useLightNavText ? '!text-[#F5F6F7]' : ''
              }`}
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-haspopup="true"
              aria-expanded={moreOpen}
              aria-label="More navigation options"
            >
              <span>More</span>
              <ChevronDown
                size={14}
                className={`nav__arrow ${moreOpen ? 'nav__arrow--open' : ''}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  className="nav__dropdown"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  role="menu"
                  aria-label="More options"
                >
                  {moreNav.map((n) => (
                    <NavLink
                      key={n.to}
                      to={n.to}
                      className="nav__dropdown-item"
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                    >
                      {n.label}
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </nav>

        <motion.div {...navItemAnim(mainNav.length + 1)} className="nav__cta">
          <Button to="/contact" variant="aqua" icon={false}>
            Request service
          </Button>
        </motion.div>

        <button
          className={`nav__toggle ${useLightNavText ? '!text-[#F5F6F7]' : ''}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile">
              {mainNav.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className="drawer__link"
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </NavLink>
              ))}
              <div className="drawer__more">
                <button
                  type="button"
                  className={`drawer__link drawer__more-btn ${drawerMoreOpen ? 'open' : ''} ${isMoreActive ? 'active' : ''}`}
                  onClick={() => setDrawerMoreOpen((prev) => !prev)}
                  aria-expanded={drawerMoreOpen}
                >
                  <span>More</span>
                  <ChevronDown
                    size={22}
                    className={`drawer__arrow ${drawerMoreOpen ? 'drawer__arrow--open' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {drawerMoreOpen && (
                    <motion.div
                      className="drawer__submenu"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ overflow: 'hidden' }}
                    >
                      {moreNav.map((n) => (
                        <NavLink
                          key={n.to}
                          to={n.to}
                          className="drawer__sublink"
                          onClick={() => setOpen(false)}
                        >
                          {n.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>
            <Button to="/contact" variant="aqua" icon={false}>
              Request service
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
