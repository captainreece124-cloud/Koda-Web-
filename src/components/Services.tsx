import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

interface Service {
  number: string
  name: string
  description: string
  backDescription: string
  italicStatement?: string
  gridCol: string
  gridRow: number
  isHero?: boolean
}

const services: Service[] = [
  {
    number: '01',
    name: 'Web Design',
    description: 'Custom, conversion-focused design. Every layout decision is intentional.',
    backDescription:
      'Custom interfaces built to convert. Every layout, colour, and typographic decision is intentional — designed to turn visitors into clients.',
    italicStatement: 'Where first impressions become lasting decisions.',
    gridCol: '1 / -1',
    gridRow: 1,
    isHero: true,
  },
  {
    number: '02',
    name: 'Web Development',
    description: 'Clean, performant code. No bloat. Built to last.',
    backDescription:
      'Clean, performant React code. No bloat, no shortcuts. Built to load fast, scale well, and last.',
    gridCol: '1',
    gridRow: 2,
  },
  {
    number: '03',
    name: 'SEO',
    description: 'Visibility that compounds. Technical SEO and content strategy that drives qualified traffic.',
    backDescription:
      'Technical and on-page optimisation that compounds over time. We build sites search engines understand and users trust.',
    gridCol: '2',
    gridRow: 2,
  },
  {
    number: '04',
    name: 'Brand Identity',
    description: 'Visual systems that hold together across every touchpoint.',
    backDescription:
      'Visual systems that hold together across every touchpoint — logo, colour, typography, and guidelines your team can actually use.',
    gridCol: '2',
    gridRow: 3,
  },
  {
    number: '05',
    name: 'Maintenance',
    description:
      'We offer maintenance exclusively to our clients. Once we build your site, we keep it running — updates, monitoring, and ongoing improvements handled for you.',
    backDescription:
      'Exclusively for Koda clients. We keep your site fast, secure, and current — so you never have to think about it.',
    gridCol: '1',
    gridRow: 3,
  },
]

const arrowVariants = {
  initial: { x: 0 },
  hover: { x: 6 },
}

function ArrowIcon() {
  return (
    <motion.svg
      variants={arrowVariants}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      style={{ color: 'var(--primary)' }}
    >
      <path
        d="M4 10h12M10 4l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  )
}

function CardBack({ service }: { service: Service }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        backgroundColor: 'var(--primary)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '24px',
          fontWeight: 300,
          color: '#080808',
          marginBottom: '20px',
          letterSpacing: '-0.01em',
        }}
      >
        {service.name}
      </p>
      <div
        style={{
          width: '60px',
          height: '1px',
          backgroundColor: '#080808',
          opacity: 0.3,
          marginBottom: '20px',
        }}
      />
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '15px',
          color: '#080808',
          lineHeight: 1.8,
          maxWidth: '320px',
        }}
      >
        {service.backDescription}
      </p>
      <span
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-body)',
          fontSize: '12px',
          color: '#080808',
          opacity: 0.5,
        }}
      >
        ×
      </span>
    </div>
  )
}

function HeroCard({
  service,
  index,
  flippedCard,
  onFlip,
}: {
  service: Service
  index: number
  flippedCard: string | null
  onFlip: (num: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const reduce = useReducedMotion()
  const isFlipped = flippedCard === service.number

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduce ? 0 : 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onFlip(service.number)}
      style={{
        gridColumn: service.gridCol,
        gridRow: service.gridRow,
        minHeight: '400px',
        perspective: '1000px',
        cursor: 'pointer',
      }}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{
          transformStyle: 'preserve-3d',
          position: 'relative',
          height: '100%',
          minHeight: '400px',
        }}
      >
        {/* Front */}
        <div
          className="relative flex flex-col justify-between p-12"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            height: '100%',
            backgroundColor: 'var(--bg-surface)',
            borderTop: '2px solid var(--primary)',
            background:
              'radial-gradient(ellipse 400px 200px at 30% 50%, rgba(212,175,55,0.04) 0%, transparent 70%), var(--bg-surface)',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                letterSpacing: '0.15em',
                color: 'var(--primary)',
                opacity: 0.7,
                marginBottom: '1.5rem',
              }}
            >
              {service.number}
            </p>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '42px',
                fontWeight: 300,
                color: 'var(--text)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: '0.75rem',
              }}
            >
              {service.name}
            </h3>
            {service.italicStatement && (
              <p
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontStyle: 'italic',
                  fontSize: '20px',
                  color: 'var(--muted)',
                  marginBottom: '1.25rem',
                }}
              >
                {service.italicStatement}
              </p>
            )}
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                color: 'var(--muted)',
                lineHeight: 1.7,
                maxWidth: '380px',
              }}
            >
              {service.description}
            </p>
          </div>
          <div className="flex justify-end mt-8">
            <ArrowIcon />
          </div>
        </div>

        {/* Back */}
        <CardBack service={service} />
      </motion.div>
    </motion.div>
  )
}

function ServiceCard({
  service,
  index,
  flippedCard,
  onFlip,
}: {
  service: Service
  index: number
  flippedCard: string | null
  onFlip: (num: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const reduce = useReducedMotion()
  const isFlipped = flippedCard === service.number

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduce ? 0 : 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce || isFlipped ? {} : 'hover'}
      variants={{
        hover: { y: -4 },
      }}
      onClick={() => onFlip(service.number)}
      style={{
        gridColumn: service.gridCol,
        gridRow: service.gridRow,
        minHeight: '320px',
        perspective: '1000px',
        cursor: 'pointer',
      }}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{
          transformStyle: 'preserve-3d',
          position: 'relative',
          height: '100%',
          minHeight: '320px',
        }}
      >
        {/* Front */}
        <div
          className="relative flex flex-col justify-between p-12"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            height: '100%',
            backgroundColor: 'var(--bg-surface)',
            borderTop: '1px solid rgba(212,175,55,0.4)',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                letterSpacing: '0.15em',
                color: 'var(--primary)',
                opacity: 0.7,
                marginBottom: '1.5rem',
              }}
            >
              {service.number}
            </p>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '28px',
                fontWeight: 300,
                color: 'var(--text)',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                marginBottom: '1rem',
              }}
            >
              {service.name}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                color: 'var(--muted)',
                lineHeight: 1.7,
                maxWidth: '380px',
              }}
            >
              {service.description}
            </p>
          </div>
          <div className="flex justify-end mt-8">
            <ArrowIcon />
          </div>
        </div>

        {/* Back */}
        <CardBack service={service} />
      </motion.div>
    </motion.div>
  )
}

function MobileCard({
  service,
  flippedCard,
  onFlip,
}: {
  service: Service
  flippedCard: string | null
  onFlip: (num: string) => void
}) {
  const [hasTapped, setHasTapped] = useState(false)
  const isFlipped = flippedCard === service.number

  function handleFlip() {
    if (!hasTapped) setHasTapped(true)
    onFlip(service.number)
  }

  return (
    <div>
      <div
        onClick={handleFlip}
        style={{
          minHeight: '280px',
          perspective: '1000px',
          cursor: 'pointer',
        }}
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            transformStyle: 'preserve-3d',
            position: 'relative',
            minHeight: '280px',
          }}
        >
          {/* Front */}
          <div
            className="flex flex-col justify-between p-10"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              minHeight: '280px',
              backgroundColor: 'var(--bg-surface)',
              borderTop: service.isHero
                ? '2px solid var(--primary)'
                : '1px solid rgba(212,175,55,0.4)',
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '12px',
                  letterSpacing: '0.15em',
                  color: 'var(--primary)',
                  opacity: 0.7,
                  marginBottom: '1.25rem',
                }}
              >
                {service.number}
              </p>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: service.isHero ? '32px' : '24px',
                  fontWeight: 300,
                  color: 'var(--text)',
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: '0.75rem',
                }}
              >
                {service.name}
              </h3>
              {service.italicStatement && (
                <p
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontStyle: 'italic',
                    fontSize: '17px',
                    color: 'var(--muted)',
                    marginBottom: '1rem',
                  }}
                >
                  {service.italicStatement}
                </p>
              )}
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  color: 'var(--muted)',
                  lineHeight: 1.7,
                }}
              >
                {service.description}
              </p>
            </div>
            <div className="flex justify-end mt-6">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                style={{ color: 'var(--primary)' }}
              >
                <path
                  d="M4 10h12M10 4l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Back */}
          <CardBack service={service} />
        </motion.div>
      </div>

      {/* Tap hint */}
      <motion.p
        initial={{ opacity: 1 }}
        animate={{ opacity: hasTapped ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        aria-hidden="true"
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '11px',
          color: 'var(--muted)',
          textAlign: 'center',
          marginTop: '8px',
          pointerEvents: 'none',
        }}
      >
        Tap to learn more
      </motion.p>
    </div>
  )
}

export default function Services() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const [flippedCard, setFlippedCard] = useState<string | null>(null)

  function handleFlip(num: string) {
    setFlippedCard((prev) => (prev === num ? null : num))
  }

  return (
    <section
      id="services"
      className="section-padding"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-heading font-light text-section-title mb-4"
            style={{ color: 'var(--text)', fontFamily: 'var(--font-heading)' }}
          >
            What We Do
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
            className="max-w-xl"
            style={{
              color: 'var(--muted)',
              fontFamily: 'var(--font-body)',
              fontSize: '1.0625rem',
              lineHeight: 1.7,
            }}
          >
            Every service connects back to one goal — a website that performs.
          </motion.p>
        </div>

        {/* Bento grid — desktop */}
        <div
          className="hidden md:grid"
          style={{
            gridTemplateColumns: '3fr 2fr',
            gap: '1px',
            backgroundColor: 'var(--bg-border)',
          }}
        >
          {services.map((service, i) =>
            service.isHero ? (
              <HeroCard
                key={service.name}
                service={service}
                index={i}
                flippedCard={flippedCard}
                onFlip={handleFlip}
              />
            ) : (
              <ServiceCard
                key={service.name}
                service={service}
                index={i}
                flippedCard={flippedCard}
                onFlip={handleFlip}
              />
            )
          )}
        </div>

        {/* Mobile — single column stack */}
        <div
          className="flex flex-col md:hidden"
          style={{ gap: '1px', backgroundColor: 'var(--bg-border)' }}
        >
          {services.map((service) => (
            <MobileCard
              key={service.name}
              service={service}
              flippedCard={flippedCard}
              onFlip={handleFlip}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
