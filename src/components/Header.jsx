import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Container from './Container.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const buttonRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={scrolled ? 'site-header site-header--scrolled' : 'site-header'}>
      <Container className="site-header__inner">
        <a className="site-header__brand" href="#home" onClick={close}>
          <span className="brand-monogram" aria-hidden="true">MN</span>
          <span className="brand-name">Mark Marvin Noynay</span>
        </a>

        <nav id="primary-nav" aria-label="Primary" className={open ? 'site-nav site-nav--open' : 'site-nav'}>
          <ul className="nav-list">
            {links.map((link) => (
              <li key={link.href}>
                <a className="nav-link" href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav-item--mobile-cta">
              <a className="button button--sm button--shimmer" href="#contact" onClick={close}>
                Hire Me
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>

        <div className="site-header__actions">
          <a className="button button--sm button--shimmer header-cta" href="#contact">
            Hire Me
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            className="menu-button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </Container>
    </header>
  )
}

export default Header
