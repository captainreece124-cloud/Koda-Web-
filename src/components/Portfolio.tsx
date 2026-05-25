import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

interface Project {
  name: string
  url: string
  outcome: string
  tags: string
  description: string
  number: string
  layout: 'preview-left' | 'content-left'
}

const projects: Project[] = [
  {
    name: 'Atlantic AI Automation',
    url: 'https://www.atlanticaiautomation.com/',
    outcome: 'AI-powered business platform built and deployed in under 48 hours',
    tags: 'Web Design · Brand Identity · AI Solutions',
    description:
      'A full-service digital platform combining brand identity, web presence, and AI automation — built for speed without sacrificing quality.',
    number: '01',
    layout: 'preview-left',
  },
  {
    name: 'Horizon Freight',
    url: 'https://horizon-freight.vercel.app/',
    outcome: 'Enterprise logistics brand built for a company serving 120+ countries',
    tags: 'Web Design · Web Development',
    description:
      "A premium digital presence for South Africa's leading international freight operator. Built to match the scale of the business.",
    number: '02',
    layout: 'content-left',
  },
  {
    name: 'DMC Structural Rehabilitation',
    url: 'https://dmc-structural-react.vercel.app/',
    outcome: '25 years of industry expertise given a digital presence that matches it',
    tags: 'Web Design · Web Development',
    description:
      "Industrial-grade digital presence for Durban's specialist structural contractors. Built to convert serious enquiries.",
    number: '03',
    layout: 'preview-left',
  },
]

function IframePreview({ url, name }: { url: string; name: string }) {
  return (
    <iframe
      src={url}
      title={name}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '133%',
        height: '133%',
        border: 'none',
        pointerEvents: 'none',
        transform: 'scale(0.75)',
        transformOrigin: 'top left',
      }}
      loading="lazy"
      tabIndex={-1}
      aria-hidden="true"
    />
  )
}

function ProjectBand({ project, isLast }: { project: Project; isLast: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const reduce = useReducedMotion()

  const isContentLeft = project.layout === 'content-left'
  const previewInitialX = reduce ? 0 : isContentLeft ? 40 : -40
  const contentInitialX = reduce ? 0 : isContentLeft ? -40 : 40

  const contentPanel = (
    <motion.div
      initial={{ opacity: 0, x: contentInitialX }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        position: 'relative',
        padding: '64px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: 'var(--bg)',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '24px',
          ...(isContentLeft ? { left: '32px' } : { right: '32px' }),
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(6rem, 12vw, 10rem)',
          color: 'var(--primary)',
          opacity: 0.12,
          lineHeight: 1,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {project.number}
      </div>

      <h3
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
          fontWeight: 300,
          color: 'var(--text)',
          marginTop: '48px',
          marginBottom: 0,
        }}
      >
        {project.name}
      </h3>

      <p
        style={{
          fontFamily: 'var(--font-heading)',
          fontStyle: 'italic',
          fontSize: '18px',
          color: 'var(--primary)',
          marginTop: '12px',
        }}
      >
        {project.outcome}
      </p>

      <div
        style={{
          width: '60px',
          height: '1px',
          backgroundColor: 'var(--primary)',
          opacity: 0.4,
          marginTop: '20px',
        }}
      />

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '11px',
          letterSpacing: '0.15em',
          color: 'var(--muted)',
          marginTop: '20px',
          textTransform: 'uppercase',
        }}
      >
        {project.tags}
      </p>

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '15px',
          color: 'var(--muted)',
          lineHeight: 1.7,
          maxWidth: '380px',
          marginTop: '16px',
        }}
      >
        {project.description}
      </p>

      <motion.a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '13px',
          color: 'var(--primary)',
          marginTop: '32px',
          display: 'inline-block',
          textDecoration: 'none',
        }}
        whileHover={reduce ? {} : { x: 4 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        View Live Site →
      </motion.a>
    </motion.div>
  )

  const previewPanel = (
    <motion.div
      initial={{ opacity: 0, x: previewInitialX }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg)' }}
    >
      <IframePreview url={project.url} name={project.name} />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '120px',
          background: 'linear-gradient(to top, #080808, transparent)',
          pointerEvents: 'none',
        }}
      />
      {isContentLeft ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '80px',
            background: 'linear-gradient(to right, #080808, transparent)',
            pointerEvents: 'none',
          }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '80px',
            background: 'linear-gradient(to right, transparent, #080808)',
            pointerEvents: 'none',
          }}
        />
      )}
    </motion.div>
  )

  return (
    <div ref={ref}>
      {/* Desktop — full-width band */}
      <div
        className="hidden md:grid"
        style={{
          minHeight: '600px',
          gridTemplateColumns: isContentLeft ? '40fr 60fr' : '60fr 40fr',
        }}
      >
        {isContentLeft ? (
          <>{contentPanel}{previewPanel}</>
        ) : (
          <>{previewPanel}{contentPanel}</>
        )}
      </div>

      {/* Mobile — stacked */}
      <div className="md:hidden" style={{ backgroundColor: 'var(--bg)' }}>
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ aspectRatio: '16/9', overflow: 'hidden', position: 'relative' }}
        >
          <IframePreview url={project.url} name={`${project.name} preview`} />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: 'linear-gradient(to top, #080808, transparent)',
              pointerEvents: 'none',
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.7, ease: 'easeOut' }}
          style={{ position: 'relative', padding: '32px 24px' }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              right: '16px',
              fontFamily: 'var(--font-heading)',
              fontSize: '5rem',
              color: 'var(--primary)',
              opacity: 0.12,
              lineHeight: 1,
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            {project.number}
          </div>

          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.5rem, 5vw, 2rem)',
              fontWeight: 300,
              color: 'var(--text)',
              marginTop: '48px',
              marginBottom: 0,
            }}
          >
            {project.name}
          </h3>

          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontStyle: 'italic',
              fontSize: '16px',
              color: 'var(--primary)',
              marginTop: '12px',
            }}
          >
            {project.outcome}
          </p>

          <div
            style={{
              width: '60px',
              height: '1px',
              backgroundColor: 'var(--primary)',
              opacity: 0.4,
              marginTop: '20px',
            }}
          />

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              letterSpacing: '0.15em',
              color: 'var(--muted)',
              marginTop: '20px',
              textTransform: 'uppercase',
            }}
          >
            {project.tags}
          </p>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '15px',
              color: 'var(--muted)',
              lineHeight: 1.7,
              marginTop: '16px',
            }}
          >
            {project.description}
          </p>

          <motion.a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              color: 'var(--primary)',
              marginTop: '32px',
              display: 'inline-block',
              textDecoration: 'none',
            }}
            whileHover={reduce ? {} : { x: 4 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            View Live Site →
          </motion.a>
        </motion.div>
      </div>

      {/* Desktop separator */}
      {!isLast && (
        <div
          className="hidden md:block"
          style={{ height: '2px', backgroundColor: 'var(--primary)', opacity: 0.2 }}
        />
      )}

      {/* Mobile gap */}
      {!isLast && (
        <div
          className="md:hidden"
          style={{ height: '48px', backgroundColor: 'var(--bg)' }}
        />
      )}
    </div>
  )
}

export default function Portfolio() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()

  return (
    <section id="portfolio" style={{ backgroundColor: 'var(--bg)' }}>
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10" style={{ paddingTop: '6rem' }}>
        <div ref={headerRef} style={{ marginBottom: '4rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(3rem, 6vw, 5rem)',
              fontWeight: 300,
              color: 'var(--text)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: '16px',
            }}
          >
            The Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '16px',
              color: 'var(--muted)',
            }}
          >
            Three recent projects. Each one built to the same standard we hold every client to.
          </motion.p>
        </div>
      </div>

      {/* Project bands — full width */}
      <div>
        {projects.map((project, i) => (
          <ProjectBand
            key={project.name}
            project={project}
            isLast={i === projects.length - 1}
          />
        ))}
      </div>
    </section>
  )
}
