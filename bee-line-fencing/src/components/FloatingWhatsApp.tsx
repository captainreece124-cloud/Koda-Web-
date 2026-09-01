import { useState } from 'react'
import { motion } from 'framer-motion'
import { WhatsAppIcon } from './Icons'
import { WHATSAPP_URL } from '../lib/contact'
import { usePrefersReducedMotion } from '../lib/useReducedMotion'

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false)
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ opacity: 0, scale: reduced ? 1 : 0, y: reduced ? 0 : 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.6,
        delay: reduced ? 0 : 1.5,
        type: reduced ? 'tween' : 'spring',
        bounce: 0.5,
      }}
    >
      <div className="relative" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        {hovered && (
          <span
            className="absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-sm px-3 py-2 text-sm font-medium text-white"
            style={{ backgroundColor: 'var(--bg-mid)', border: '1px solid var(--border)' }}
          >
            WhatsApp Eugene
          </span>
        )}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Eugene"
          className="relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg"
          style={{ backgroundColor: 'var(--whatsapp)' }}
        >
          <WhatsAppIcon />
          <span
            className="absolute right-0 top-0 h-2 w-2 rounded-full"
            style={{ backgroundColor: 'var(--accent)' }}
          />
        </a>
      </div>
    </motion.div>
  )
}
