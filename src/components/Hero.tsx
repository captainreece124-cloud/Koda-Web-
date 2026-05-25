import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import KodaMark from './KodaMark'

const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"

function smoothScroll(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

interface StageContentProps {
  headline: string
  subtext: string
  gold?: boolean
  showCTAs?: boolean
}

function StageContent({ headline, subtext, gold, showCTAs }: StageContentProps) {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1
        className={gold ? 'gold-gradient-text' : undefined}
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: gold ? 'clamp(3.2rem, 7.5vw, 6.5rem)' : 'clamp(3rem, 7vw, 6rem)',
          fontWeight: 300,
          letterSpacing: '-0.02em',
          lineHeight: 1.05,
          color: gold ? undefined : 'var(--text)',
          margin: 0,
        }}
      >
        {headline}
      </h1>
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '18px',
          color: 'var(--muted)',
          maxWidth: '560px',
          margin: '24px auto 0',
          lineHeight: 1.7,
        }}
      >
        {subtext}
      </p>
      {showCTAs && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '16px',
            marginTop: '40px',
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={() => smoothScroll('#contact')}
            style={{
              backgroundColor: 'var(--primary)',
              color: '#080808',
              padding: '14px 32px',
              fontFamily: 'var(--font-body)',
              fontSize: '0.9375rem',
              fontWeight: 500,
              border: 'none',
              borderRadius: 0,
              cursor: 'pointer',
              minHeight: '44px',
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.87' }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
          >
            Start a Project
          </button>
          <button
            onClick={() => smoothScroll('#portfolio')}
            style={{
              backgroundColor: 'transparent',
              color: 'var(--primary)',
              padding: '14px 32px',
              fontFamily: 'var(--font-body)',
              fontSize: '0.9375rem',
              fontWeight: 500,
              border: '1px solid var(--primary)',
              borderRadius: 0,
              cursor: 'pointer',
              minHeight: '44px',
              transition: 'background-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(212,175,55,0.07)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            See Our Work
          </button>
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const [isCoarse, setIsCoarse] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)')
    setIsCoarse(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setIsCoarse(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const textOpacity            = useTransform(scrollYProgress, [0.85, 1.0], [1, 0])
  const textScale              = useTransform(scrollYProgress, [0, 0.85], [1, 1.06])
  const textY                  = useTransform(scrollYProgress, [0, 0.85], [0, -40])
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])

  const shouldAnimate = !isCoarse && !reduce

  const [stage, setStage] = useState<1 | 2 | 3 | 4>(1)
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next: 1 | 2 | 3 | 4 =
      latest < 0.35 ? 1 : latest < 0.70 ? 2 : latest < 0.85 ? 3 : 4
    setStage(next)
  })

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-auto md:h-[500vh]"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Sticky viewport */}
      <div className="md:sticky md:top-0 h-auto md:h-screen overflow-hidden relative">

        {/* ── Layer 1: Animated gradient mesh ───────────────────────── */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
            background: [
              'radial-gradient(ellipse 800px 600px at 20% 50%, rgba(212,175,55,0.07) 0%, transparent 60%)',
              'radial-gradient(ellipse 600px 400px at 80% 20%, rgba(168,134,42,0.04) 0%, transparent 60%)',
              'radial-gradient(ellipse 400px 600px at 60% 80%, rgba(212,175,55,0.03) 0%, transparent 60%)',
              '#080808',
            ].join(', '),
          }}
          animate={!reduce ? {
            scale: [1, 1.05, 1.02, 1],
            x: ['0%', '2%', '-1%', '0%'],
            opacity: [0.8, 1, 0.9, 0.8],
          } : {}}
          transition={{ duration: 20, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop' }}
        />

        {/* Dark overlay — keeps text readable */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
            background: 'linear-gradient(to bottom, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.35) 50%, rgba(8,8,8,0.65) 100%)',
          }}
        />

        {/* Radial depth behind text center */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(ellipse 800px 600px at 50% 50%, rgba(8,8,8,0.4) 0%, transparent 70%)',
          }}
        />

        {/* ── Layer 2: KODA watermark — draws on load, settles at 0.05 ── */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
          initial={{ opacity: shouldAnimate ? 0 : 0.05 }}
          animate={{ opacity: 0.05 }}
          transition={shouldAnimate ? { delay: 3.0, duration: 1.2, ease: 'easeOut' } : { duration: 0 }}
        >
          <KodaMark size="min(85vw, 750px)" opacity={1} animate={shouldAnimate} />
        </motion.div>

        {/* ── Grain texture ─────────────────────────────────────────── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: GRAIN_SVG,
            backgroundSize: '200px 200px',
            opacity: 0.035,
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* ── Text content ──────────────────────────────────────────── */}
        <div
          style={{
            position: shouldAnimate ? 'absolute' : 'relative',
            top: shouldAnimate ? '50%' : undefined,
            left: shouldAnimate ? '50%' : undefined,
            transform: shouldAnimate ? 'translate(-50%, -50%)' : undefined,
            width: shouldAnimate ? 'calc(100% - 48px)' : '100%',
            maxWidth: '800px',
            margin: shouldAnimate ? undefined : '0 auto',
            textAlign: 'center',
            zIndex: 10,
          }}
        >
          {shouldAnimate ? (
            /* Desktop: scroll-animated stages */
            <motion.div
              style={{
                opacity: textOpacity,
                scale: textScale,
                y: textY,
              }}
            >
              <AnimatePresence mode="wait">
                {stage < 4 && (
                  <motion.div
                    key={stage}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 0, transition: { duration: 0.3, ease: 'easeIn' } }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    style={{ willChange: 'opacity, transform' }}
                  >
                    {stage === 1 && (
                      <StageContent
                        headline="Built Beautiful."
                        subtext="Design that commands attention from the first pixel."
                      />
                    )}
                    {stage === 2 && (
                      <StageContent
                        headline="Engineered to Perform."
                        subtext="Speed, accessibility, and conversion — built in, not bolted on."
                        gold
                      />
                    )}
                    {stage === 3 && (
                      <StageContent
                        headline="Ready to build yours?"
                        subtext="Let's create something that works as hard as you do."
                        showCTAs
                      />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* Mobile: static stacked stages */
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '48px',
                padding: '80px 24px',
              }}
            >
              <StageContent
                headline="Built Beautiful."
                subtext="Design that commands attention from the first pixel."
              />
              <StageContent
                headline="Engineered to Perform."
                subtext="Speed, accessibility, and conversion — built in, not bolted on."
                gold
              />
              <StageContent
                headline="Ready to build yours?"
                subtext="Let's create something that works as hard as you do."
                showCTAs
              />
            </div>
          )}
        </div>

        {/* ── Scroll indicator ─────────────────────────────────────── */}
        <motion.div
          className="hidden md:flex"
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            zIndex: 10,
            opacity: shouldAnimate ? scrollIndicatorOpacity : 1,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: 'var(--muted)',
            }}
          >
            SCROLL
          </span>
          <motion.div
            animate={{ height: [0, 32, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: '1px', backgroundColor: 'var(--muted)' }}
          />
        </motion.div>

      </div>
    </section>
  )
}
