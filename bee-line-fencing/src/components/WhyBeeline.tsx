import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ResponsiveImage from './ResponsiveImage'
import { IMG } from '../lib/images'
import { usePrefersReducedMotion } from '../lib/useReducedMotion'

const DIFFERENTIATORS = [
  {
    title: 'Quality That Lasts',
    body: "We don't cut corners on materials or installation. Every fence we build is designed to stand for years, not just pass inspection.",
  },
  {
    title: 'On-Time Delivery',
    body: "We quote accurately and work to schedule. If we say we'll be there, we'll be there.",
  },
  {
    title: 'Fully Equipped for Any Job',
    body: 'From single residential gates to full commercial perimeter installations — our team and equipment are built to handle projects of any size.',
  },
  {
    title: 'Local Expertise',
    body: "We know Durban's terrain, building regulations, and what security challenges local properties face. That knowledge shows in every installation.",
  },
]

export default function WhyBeeline() {
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const leftInView = useInView(leftRef, { once: true, margin: '-80px' })
  const rightInView = useInView(rightRef, { once: true, margin: '-80px' })
  const reduced = usePrefersReducedMotion()

  return (
    <section id="about" className="px-5 py-24 md:px-10 lg:px-16" style={{ backgroundColor: 'var(--bg-mid)' }}>
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[45%_55%] md:gap-10">
        <motion.div
          ref={leftRef}
          initial={{ opacity: 0, x: reduced ? 0 : -40 }}
          animate={leftInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
            Decades of experience.{' '}
            <br />
            Zero shortcuts.
          </h2>
          <div className="my-6 h-1 w-[60px]" style={{ backgroundColor: 'var(--accent)' }} />
          <p className="text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            Bee Line Fencing has been building and securing properties across Durban and surrounds
            for over two decades. From a single gate to a full estate perimeter, we bring the same
            standard of workmanship to every job.
          </p>

          <div className="relative mt-8 h-[300px] w-full overflow-hidden">
            <ResponsiveImage
              id={IMG.installation}
              alt="Fencing installation in progress, workers on site"
              className="h-full w-full object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(58,158,204,0.25)' }} />
          </div>
        </motion.div>

        <motion.div
          ref={rightRef}
          initial={{ opacity: 0, x: reduced ? 0 : 40 }}
          animate={rightInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {DIFFERENTIATORS.map((item) => (
            <div key={item.title} className="diff-item">
              <h3 className="font-heading text-xl font-bold uppercase text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                {item.body}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
