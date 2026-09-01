import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'
import { HamburgerIcon, CloseIcon } from './Icons'
import { WHATSAPP_URL } from '../lib/contact'
import { usePrefersReducedMotion } from '../lib/useReducedMotion'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
    }
    onScroll()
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
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
        style={{
          backgroundColor: scrolled ? 'var(--bg)' : 'transparent',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-2.5">
            <Logo className="h-7 w-7" />
            <span className="font-heading text-xl font-bold uppercase tracking-wide text-white">
              Bee Line Fencing
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/85 transition-colors hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-[var(--accent)] px-5 py-2.5 font-heading text-sm font-semibold uppercase tracking-wide text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--bg)]"
            >
              Get a Quote
            </a>
          </nav>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center md:hidden"
          >
            <HamburgerIcon />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: reduced ? 0 : '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: reduced ? 0 : '-100%' }}
            transition={{ duration: reduced ? 0 : 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-[60] flex flex-col"
            style={{ backgroundColor: 'var(--bg)' }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setMenuOpen(false)
            }}
          >
            <div className="flex items-center justify-between px-5 py-5">
              <div className="flex items-center gap-2.5">
                <Logo className="h-7 w-7" />
                <span className="font-heading text-xl font-bold uppercase tracking-wide text-white">
                  Bee Line Fencing
                </span>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center"
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center px-5">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: reduced ? 0 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduced ? 0 : 0.1 + i * 0.08, duration: 0.4 }}
                  className="min-h-11 border-b border-[var(--border)] py-5 font-heading text-3xl font-semibold uppercase text-white"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="p-5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[52px] w-full items-center justify-center rounded-sm font-heading text-lg font-semibold uppercase tracking-wide text-[var(--bg)]"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
