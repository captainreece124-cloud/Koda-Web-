import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { WHATSAPP_URL } from '../lib/contact'
import { usePrefersReducedMotion } from '../lib/useReducedMotion'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = usePrefersReducedMotion()

  return (
    <section id="contact" ref={ref} className="px-5 py-24 text-center md:px-10" style={{ backgroundColor: 'var(--accent)' }}>
      <motion.h2
        initial={{ opacity: 0, y: reduced ? 0 : 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-heading text-4xl font-bold uppercase leading-tight sm:text-5xl"
        style={{ color: 'var(--bg)' }}
      >
        Ready to Build Your Boundary?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: reduced ? 0 : 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mt-4 max-w-xl text-lg"
        style={{ color: 'var(--bg-hover)' }}
      >
        Get in touch with Eugene directly — free site visit, detailed quote, no obligation.
      </motion.p>

      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: reduced ? 0 : 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-9 inline-flex min-h-[52px] items-center justify-center px-10 font-heading text-lg font-bold uppercase tracking-wide text-white"
        style={{ backgroundColor: 'var(--bg)' }}
      >
        WhatsApp Eugene Now →
      </motion.a>
    </section>
  )
}
