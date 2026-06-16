import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { navLinks, profile } from '../data/portfolio'

type NavbarProps = {
  ready: boolean
}

export default function Navbar({ ready }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="#" className="nav__brand" aria-label="Home">
        <span className="nav__monogram">IK</span>
        <span className="nav__studio">Studio</span>
      </a>

      <nav className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
        {navLinks.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            className="nav__link"
            style={{ animationDelay: `${index * 0.08}s` }}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href={`mailto:${profile.email}`}
          className="nav__cta"
          onClick={() => setMenuOpen(false)}
        >
          Say hello
        </a>
      </nav>

      <button
        type="button"
        className={`nav__toggle ${menuOpen ? 'nav__toggle--open' : ''}`}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </motion.header>
  )
}
