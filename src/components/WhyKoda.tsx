import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const blocks = [
  {
    number: '01',
    title: 'Purpose-Built',
    body: "We don't build websites to look good in portfolios. We build them to solve your business problems. Every decision — layout, copy, speed — connects back to your goals.",
    from: 'left' as const,
  },
  {
    number: '02',
    title: 'Performance Obsessed',
    body: 'Every build targets Lighthouse 95+. Speed, accessibility, and SEO are non-negotiable — not optional add-ons you pay extra for at the end of the project.',
    from: 'right' as const,
  },
  {
    number: '03',
    title: 'Long-Term Partners',
    body: "We stay involved after launch. Your growth is our benchmark for success. We monitor, iterate, and improve — because a website isn't a product, it's a system.",
    from: 'left' as const,
  },
]

function Block({
  number,
  title,
  body,
  from,
}: {
  number: string
  title: string
  body: string
  from: 'left' | 'right'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const reduce = useReducedMotion()

  const x = reduce ? 0 : from === 'left' ? -60 : 60

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-start py-16 lg:py-20 border-b ${
        from === 'right' ? 'lg:flex-row-reverse' : ''
      }`}
      style={{ borderBottomColor: 'var(--bg-border)' }}
    >
      {/* Large display number */}
      <div className="flex-shrink-0 select-none">
        <span
          className="font-heading font-light"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(5rem, 10vw, 9rem)',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(212,175,55,0.25)',
          }}
          aria-hidden="true"
        >
          {number}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-2xl">
        <h3
          className="font-heading font-light mb-6"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
            color: 'var(--text)',
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h3>
        <p
          className="leading-relaxed"
          style={{
            color: 'var(--muted)',
            fontFamily: 'var(--font-body)',
            fontSize: '1.0625rem',
          }}
        >
          {body}
        </p>
      </div>
    </motion.div>
  )
}

export default function WhyKoda() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()

  return (
    <section
      id="why"
      className="section-padding"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={headerRef} className="mb-4">
          <motion.h2
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-heading font-light text-section-title"
            style={{ color: 'var(--text)', fontFamily: 'var(--font-heading)' }}
          >
            Why It Matters
          </motion.h2>
        </div>

        <div
          className="border-t"
          style={{ borderTopColor: 'var(--bg-border)' }}
        >
          {blocks.map((block) => (
            <Block key={block.number} {...block} />
          ))}
        </div>
      </div>
    </section>
  )
}
