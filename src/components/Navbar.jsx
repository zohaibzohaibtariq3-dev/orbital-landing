import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'

const links = ['Features', 'About', 'Services', 'Pricing', 'FAQ', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="navbar__inner">
        <div className="navbar__logo">
          <span className="orbit-dot" /> Orbital
        </div>
        <nav className="navbar__links">
          {links.map((l) => (
            <button key={l} onClick={() => go(l)} className="navbar__link">{l}</button>
          ))}
        </nav>
        <button className="btn btn--primary btn--sm navbar__cta" onClick={() => go('Contact')}>
          Get Started
        </button>
        <button className="navbar__burger" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <HiOutlineX size={26} /> : <HiOutlineMenu size={26} />}
        </button>
      </div>
      {open && (
        <motion.div
          className="navbar__mobile"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {links.map((l) => (
            <button key={l} onClick={() => go(l)} className="navbar__mobile-link">{l}</button>
          ))}
        </motion.div>
      )}
    </motion.header>
  )
}
