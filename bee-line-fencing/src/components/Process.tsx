import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { usePrefersReducedMotion } from '../lib/useReducedMotion'

const STEPS = [
  {
    number: '01',
    title: 'Enquire',
    body: 'Call, WhatsApp, or fill in the contact form. Tell us what you need and where.',
  },
  {
    number: '02',
    title: 'Site Visit & Quote',
    body: 'We come to you, assess the site, and provide a detailed, no-obligation quote — no hidden costs.',
  },
  {
    number: '03',
    title: 'Installation',
    body: 'Our experienced team installs to specification, on the agreed timeline, with minimal disruption to your property.',
  },
  {
    number: '04',
    title: 'Handover',
    body: "We walk you through the installation, answer your questions, and ensure you're completely satisfied before we leave.",
  },
]

function Step({ step, index }: { step: (typeof STEPS)[number]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: reduced ? 0 : -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: reduced ? 0 : index * 0.15, ease: 'easeOut' }}
      className="relative flex-1 pl-6 md:pl-0"
    >
      <div className="flex items-start justify-between md:block">
        <div>
          <h3 className="font-heading text-xl font-bold uppercase text-white">{step.title}</h3>
          <p className="mt-2 max-w-[240px] text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            {step.body}
          </p>
        </div>
        <span
          className="font-heading text-6xl font-bold leading-none md:absolute md:-top-14 md:right-0"
          style={{ color: 'var(--accent)', opacity: 0.15 }}
        >
          {step.number}
        </span>
      </div>
    </motion.div>
  )
}

export default function Process() {
  return (
    <section className="px-5 py-24 md:px-10 lg:px-16" style={{ backgroundColor: 'var(--bg-mid)' }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <p className="section-label mb-3">How It Works</p>
          <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
            From Quote to Completion
          </h2>
        </div>

        {/* Desktop: horizontal dashed line spanning all steps */}
        <div
          className="relative hidden gap-10 pt-16 md:flex"
          style={{ }}
        >
          <div
            className="absolute left-0 right-0 top-8"
            style={{ borderTop: '2px dashed var(--accent)' }}
          />
          {STEPS.map((step, i) => (
            <Step key={step.number} step={step} index={i} />
          ))}
        </div>

        {/* Mobile: vertical dashed line */}
        <div className="relative flex flex-col gap-10 border-l-2 border-dashed md:hidden" style={{ borderColor: 'var(--accent)' }}>
          {STEPS.map((step, i) => (
            <Step key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
