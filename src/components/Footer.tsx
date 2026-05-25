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

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: 'var(--bg)',
        borderTopColor: 'var(--primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* KodaMark watermark behind footer content */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <KodaMark size="min(40vw, 400px)" opacity={0.04} animate={false} />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16" style={{ position: 'relative', zIndex: 1 }}>
        {/* Top row */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-10 mb-16">
          {/* Logo + tagline */}
          <div>
            <a
              href="#"
              className="flex items-center gap-3 mb-4"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <polygon
                  points="10,1 19,6.5 19,13.5 10,19 1,13.5 1,6.5"
                  stroke="var(--primary)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <polygon
                  points="10,5 15.5,8 15.5,12 10,15 4.5,12 4.5,8"
                  stroke="var(--primary)"
                  strokeWidth="0.75"
                  fill="none"
                  opacity="0.45"
                />
              </svg>
              <span
                className="font-heading text-xl font-semibold"
                style={{
                  color: 'var(--primary)',
                  letterSpacing: '0.22em',
                  fontFamily: 'var(--font-heading)',
                }}
              >
                KODA
              </span>
            </a>
            <p
              className="text-sm"
              style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)', maxWidth: '220px' }}
            >
              Built Beautiful. Engineered to Perform.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col sm:flex-row gap-4 sm:gap-8">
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
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{ borderTopColor: 'var(--bg-border)' }}
        >
          <p
            className="text-xs"
            style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)' }}
          >
            © 2025 Koda Web Solutions. All rights reserved.
          </p>
          <p
            className="text-xs"
            style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)', opacity: 0.5 }}
          >
            Websites that solve real business problems.
          </p>
        </div>
      </div>
    </footer>
  )
}
