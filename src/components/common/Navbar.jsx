import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import { nav } from '../../data/siteContent.js'

const headerNav = nav.filter((n) => n.to !== '/open-positions' && n.to !== '/contact')

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <header className={`nav ${scrolled || pathname === '/contact' ? 'nav--solid' : ''}`}>
      <div className="nav__bar">
        <Logo light />
        <nav className="nav__links" aria-label="Primary">
          {headerNav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav__link">{n.label}</NavLink>
          ))}
        </nav>
        <div className="nav__cta"><Button to="/contact" variant="aqua" icon={false}>Request service</Button></div>
        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            <nav aria-label="Mobile">
              {headerNav.map((n) => (<NavLink key={n.to} to={n.to} end={n.to === '/'} className="drawer__link">{n.label}</NavLink>))}
            </nav>
            <Button to="/contact" variant="aqua" icon={false}>Request service</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
