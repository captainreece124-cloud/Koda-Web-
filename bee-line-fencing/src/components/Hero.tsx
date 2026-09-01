import { motion } from 'framer-motion'
import ResponsiveImage from './ResponsiveImage'
import MovingBorderButton from './ui/MovingBorder'
import { CheckIcon } from './Icons'
import { IMG } from '../lib/images'
import { WHATSAPP_URL } from '../lib/contact'
import { usePrefersReducedMotion } from '../lib/useReducedMotion'

const TRUST = ['20+ Years Experience', 'All Fencing Types', 'Residential & Commercial']

export default function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col overflow-hidden md:flex-row"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Yellow draw-in line, just above the fold */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 z-10 hidden w-full md:block"
        height="2"
        preserveAspectRatio="none"
      >
        <motion.line
          x1="0"
          y1="1"
          x2="100%"
          y2="1"
          stroke="var(--accent)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 1, delay: reduced ? 0 : 0.5, ease: 'easeInOut' }}
        />
      </svg>

      {/* Left content */}
      <div className="relative z-20 flex w-full flex-col justify-center px-5 pt-28 pb-10 md:w-[55%] md:px-12 md:pt-24 lg:px-20">
        <p className="section-label mb-4">Durban's Fencing Specialists</p>

        <h1
          className="font-heading font-bold uppercase text-white"
          style={{ fontSize: 'clamp(44px, 8vw, 80px)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, x: reduced ? 0 : -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            We Build
          </motion.span>
          {' '}
          <motion.span
            className="block"
            style={{ color: 'var(--primary)' }}
            initial={{ opacity: 0, x: reduced ? 0 : 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            Boundaries.
          </motion.span>
        </h1>

        <p className="mt-6 max-w-lg text-base leading-relaxed md:text-lg" style={{ color: 'var(--muted)' }}>
          From residential security to large-scale commercial installations — Bee Line Fencing
          delivers quality workmanship, on time, every time.
        </p>

        <motion.div
          className="mt-8 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <MovingBorderButton
            as="a"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            duration={2800}
            containerClassName="rounded-sm min-h-[52px] w-full sm:w-auto"
            className="flex min-h-[52px] w-full items-center justify-center rounded-[inherit] px-8 font-heading text-base font-semibold uppercase tracking-wide sm:w-auto"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--bg)' }}
          >
            Get a Free Quote
          </MovingBorderButton>

          <a
            href="#projects"
            className="flex min-h-[52px] w-full items-center justify-center rounded-sm border border-white px-8 font-heading text-base font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[var(--bg)] sm:w-auto"
          >
            View Our Work
          </a>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm"
          style={{ color: 'var(--muted)' }}
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          {TRUST.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <CheckIcon />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Right image */}
      <motion.div
        className="relative h-[40vh] w-full md:h-auto md:w-[45%]"
        initial={{ opacity: 0, x: reduced ? 0 : 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
      >
        {/* Yellow diagonal slash cutting across the seam between content and image */}
        <div
          className="absolute inset-y-0 z-10 hidden w-20 md:block"
          style={{
            left: '-56px',
            backgroundColor: 'var(--accent)',
            clipPath: 'polygon(55% 0, 100% 0, 45% 100%, 0 100%)',
          }}
        />
        <ResponsiveImage
          id={IMG.palisadeHero}
          alt="Steel palisade fence installation, dramatic low angle"
          className="h-full w-full object-cover"
          loading="eager"
          sizes="(max-width: 768px) 100vw, 45vw"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
          style={{ background: 'linear-gradient(to top, rgba(58,158,204,0.35), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
