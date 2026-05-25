import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import KodaMark from './KodaMark'

const steps = [
  {
    number: '01',
    name: 'Discovery',
    description:
      'We learn your business, your goals, and your audience before touching a single pixel.',
    detail:
      'Every project starts with a dedicated strategy session — no briefs, no forms, no assumptions.',
  },
  {
    number: '02',
    name: 'Strategy',
    description: 'We map the structure, conversion path, and copy direction. No guesswork.',
    detail:
      'You see and approve the full site architecture before a single line of code is written.',
  },
  {
    number: '03',
    name: 'Build',
    description: 'Precision development. Performance obsessed. Every detail intentional.',
    detail:
      "React 19, Framer Motion, Lighthouse 95+ — built to the standard most developers can't reach.",
  },
  {
    number: '04',
    name: 'Launch & Grow',
    description: "We deploy, monitor, and improve. We don't disappear after handover.",
    detail:
      'Every Koda site is deployed to Vercel with CI/CD — updates ship in seconds, not days.',
  },
]

const STEP_KODA_OPACITIES = [0.03, 0.06, 0.09, 0.12]

function ScrollCue({ visible }: { visible: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 0.4 : 0 }}
      transition={{ duration: 0.4 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      aria-hidden="true"
    >
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '11px',
          letterSpacing: '0.15em',
          color: 'var(--muted)',
          textTransform: 'uppercase',
        }}
      >
        scroll
      </span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
        style={{ color: 'var(--primary)' }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M2 4l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </motion.div>
  )
}

function StepPanel({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[number]
  index: number
  isLast: boolean
}) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const inView = useInView(wrapperRef, { once: true, amount: 0.2 })
  const reduce = useReducedMotion()

  const stepOpacity = STEP_KODA_OPACITIES[index]

  return (
    <div
      ref={wrapperRef}
      style={{ height: '90vh' }}
      className="relative"
    >
      <div
        className="sticky top-0 flex items-center justify-center overflow-hidden"
        style={{
          height: '70vh',
          backgroundColor: 'var(--bg)',
          zIndex: (index + 1) * 10,
        }}
      >
        {/* KodaMark backdrop — fades to per-step opacity on entry */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: stepOpacity } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        >
          <KodaMark size="min(60vw, 600px)" opacity={1} animate={false} />
        </motion.div>

        {/* Content */}
        <div
          className="relative w-full px-6 lg:px-10"
          style={{ maxWidth: '900px', position: 'relative', zIndex: 10 }}
        >
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0, duration: 0.5, ease: 'easeOut' }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                letterSpacing: '0.2em',
                color: 'var(--primary)',
                marginBottom: '1.5rem',
              }}
            >
              STEP {step.number}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={inView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ delay: 0.05, duration: 0.5, ease: 'easeOut' }}
              style={{
                width: '80px',
                height: '1px',
                backgroundColor: 'var(--primary)',
                transformOrigin: 'left',
                marginBottom: '1.5rem',
              }}
            />

            <motion.h3
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(3rem, 6vw, 5rem)',
                fontWeight: 300,
                color: 'var(--text)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                marginBottom: '1.5rem',
              }}
            >
              {step.name}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '18px',
                color: 'var(--muted)',
                lineHeight: 1.8,
                maxWidth: '580px',
              }}
            >
              {step.description}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                color: 'var(--primary)',
                opacity: 0.8,
                fontStyle: 'italic',
                marginTop: '16px',
                maxWidth: '480px',
                borderLeft: '2px solid var(--primary)',
                paddingLeft: '16px',
                lineHeight: 1.6,
              }}
            >
              {step.detail}
            </motion.p>
          </motion.div>
        </div>

        <ScrollCue visible={!isLast} />
      </div>
    </div>
  )
}

function ProgressIndicator({
  scrollYProgress,
  activeStep,
  sectionInView,
}: {
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
  activeStep: number
  sectionInView: boolean
}) {
  const fillHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: sectionInView ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className="hidden md:flex fixed flex-col items-center gap-0"
      style={{
        right: '32px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 100,
        height: '120px',
      }}
      aria-hidden="true"
    >
      <div
        style={{
          position: 'relative',
          width: '1px',
          height: '120px',
          backgroundColor: 'var(--bg-border)',
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: fillHeight,
            backgroundColor: 'var(--primary)',
          }}
        />

        {steps.map((_, i) => {
          const isActive = i <= activeStep
          const top = `${(i / (steps.length - 1)) * 100}%`
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                top,
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: isActive ? '8px' : '6px',
                height: isActive ? '8px' : '6px',
                borderRadius: '50%',
                backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                border: '1px solid var(--primary)',
                transition: 'all 0.3s ease',
              }}
            />
          )
        })}
      </div>
    </motion.div>
  )
}

function MobileStep({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[number]
  index: number
  isLast: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const reduce = useReducedMotion()

  const stepOpacity = STEP_KODA_OPACITIES[index]

  return (
    <div
      ref={ref}
      className="relative flex items-center justify-center px-6"
      style={{
        minHeight: '80vh',
        backgroundColor: 'var(--bg)',
        paddingTop: '64px',
        paddingBottom: '64px',
        overflow: 'hidden',
      }}
    >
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
        <KodaMark size="min(80vw, 500px)" opacity={stepOpacity} animate={false} />
      </div>

      <div className="relative w-full" style={{ zIndex: 10 }}>
        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            letterSpacing: '0.2em',
            color: 'var(--primary)',
            marginBottom: '1.25rem',
          }}
        >
          STEP {step.number}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 0.05, duration: 0.5, ease: 'easeOut' }}
          style={{
            width: '80px',
            height: '1px',
            backgroundColor: 'var(--primary)',
            transformOrigin: 'left',
            marginBottom: '1.25rem',
          }}
        />

        <motion.h3
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 10vw, 3.5rem)',
            fontWeight: 300,
            color: 'var(--text)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '1.25rem',
          }}
        >
          {step.name}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '16px',
            color: 'var(--muted)',
            lineHeight: 1.8,
          }}
        >
          {step.description}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            color: 'var(--primary)',
            opacity: 0.8,
            fontStyle: 'italic',
            marginTop: '16px',
            borderLeft: '2px solid var(--primary)',
            paddingLeft: '16px',
            lineHeight: 1.6,
          }}
        >
          {step.detail}
        </motion.p>

        {!isLast && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.4 } : {}}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex flex-col items-start gap-2 mt-12"
            aria-hidden="true"
          >
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '11px',
                letterSpacing: '0.15em',
                color: 'var(--muted)',
                textTransform: 'uppercase',
              }}
            >
              scroll
            </span>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const sectionInView = useInView(sectionRef, { amount: 0.05 })
  const { scrollYProgress } = useScroll({ target: sectionRef })
  const [activeStep, setActiveStep] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActiveStep(Math.min(Math.floor(v * 4), 3))
  })

  return (
    <section
      id="process"
      ref={sectionRef}
      style={{ position: 'relative', backgroundColor: 'var(--bg)' }}
    >
      {/* Desktop sticky stack */}
      <div className="hidden md:block">
        {steps.map((step, i) => (
          <StepPanel key={step.number} step={step} index={i} isLast={i === steps.length - 1} />
        ))}
        <ProgressIndicator
          scrollYProgress={scrollYProgress}
          activeStep={activeStep}
          sectionInView={sectionInView}
        />
      </div>

      {/* Mobile — normal flow */}
      <div className="md:hidden">
        {steps.map((step, i) => (
          <MobileStep key={step.number} step={step} index={i} isLast={i === steps.length - 1} />
        ))}
      </div>
    </section>
  )
}
