import Logo from './Logo'
import { WHATSAPP_URL } from '../lib/contact'

const SERVICE_LINKS = ['Palisade', 'Electric', 'Boundary Walls', 'Wooden', 'ClearVu']
const COMPANY_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Our Work', href: '#projects' },
  { label: 'Process', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--footer-bg)' }}>
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 lg:px-16">
        <div className="flex flex-col items-center gap-10 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2.5">
              <Logo className="h-7 w-7" />
              <span className="font-heading text-xl font-bold uppercase text-white">Bee Line Fencing</span>
            </div>
            <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>
              We Build Boundaries.
            </p>
            <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
              Durban, KwaZulu-Natal
            </p>
          </div>

          <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-16 md:items-start">
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white">Services</h4>
              <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 sm:block sm:space-y-2">
                {SERVICE_LINKS.map((label) => (
                  <li key={label}>
                    <a href="#services" className="text-sm transition-colors hover:text-white" style={{ color: 'var(--muted)' }}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white">Company</h4>
              <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 sm:block sm:space-y-2">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm transition-colors hover:text-white" style={{ color: 'var(--muted)' }}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white">Get In Touch</h4>
            <a href="tel:+27310000000" className="mt-4 min-h-11 text-sm transition-colors hover:text-white" style={{ color: 'var(--muted)' }}>
              031 000 0000
            </a>
            <a
              href="mailto:info@beelinefencing.co.za"
              className="mt-2 min-h-11 text-sm transition-colors hover:text-white"
              style={{ color: 'var(--muted)' }}
            >
              info@beelinefencing.co.za
            </a>
            <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
              Mon–Fri 7am–5pm, Sat 8am–1pm
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm font-semibold"
              style={{ color: 'var(--accent)' }}
            >
              WhatsApp Eugene →
            </a>
          </div>
        </div>
      </div>

      <div className="border-t" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}>
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 py-6 text-xs sm:flex-row sm:justify-between md:px-10 lg:px-16" style={{ color: 'var(--muted)' }}>
          <span>© 2025 Bee Line Fencing. All Rights Reserved.</span>
          <span>Built by Atlantic AI Automation</span>
        </div>
      </div>
    </footer>
  )
}
