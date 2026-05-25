import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import KodaMark from './KodaMark'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

function smoothScroll(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const closeMobile = (href?: string) => {
    setMobileOpen(false)
    if (href) setTimeout(() => smoothScroll(href), 320)
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={
          scrolled
            ? {
                backgroundColor: 'rgba(8,8,8,0.95)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid var(--bg-border)',
              }
            : undefined
        }
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <KodaMark size="28px" opacity={1} animate={false} />
            <span
              className="font-heading text-2xl font-semibold"
              style={{
                color: 'var(--primary)',
                letterSpacing: '0.22em',
                fontFamily: 'var(--font-heading)',
              }}
            >
              KODA
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  smoothScroll(link.href)
                }}
                className="text-sm transition-colors duration-200 hover:text-[var(--text)]"
                style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)' }}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => smoothScroll('#contact')}
              className="px-5 py-2.5 text-sm border transition-all duration-200 min-h-[44px] hover:bg-[var(--primary)] hover:text-[var(--bg)]"
              style={{
                color: 'var(--primary)',
                borderColor: 'var(--primary)',
                fontFamily: 'var(--font-body)',
              }}
            >
              Start a Project
            </button>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] items-center justify-center w-11 h-11 p-2"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="block w-6 h-px"
              style={{ backgroundColor: 'var(--text)' }}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="block w-6 h-px"
              style={{ backgroundColor: 'var(--text)' }}
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="block w-6 h-px"
              style={{ backgroundColor: 'var(--text)' }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ backgroundColor: 'var(--bg)' }}
            onClick={() => closeMobile()}
          >
            <nav
              className="flex flex-col items-center gap-8"
              onClick={(e) => e.stopPropagation()}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => {
                    e.preventDefault()
                    closeMobile(link.href)
                  }}
                  className="font-heading text-4xl"
                  style={{ color: 'var(--text)', fontFamily: 'var(--font-heading)' }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: navLinks.length * 0.08,
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => closeMobile('#contact')}
                className="mt-4 px-10 py-3.5 border text-base min-h-[44px]"
                style={{
                  color: 'var(--primary)',
                  borderColor: 'var(--primary)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Start a Project
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
