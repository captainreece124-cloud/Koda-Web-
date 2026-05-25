import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const values = [
  'No templates. No shortcuts.',
  'Built to convert, not just to impress.',
  'Performance is not optional.',
  'We stay involved after launch.',
]

export default function ValueProp() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduce = useReducedMotion()

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--primary)',
        borderBottom: '1px solid var(--primary)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-12">
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontStyle: 'italic',
            fontSize: '20px',
            color: 'var(--muted)',
            textAlign: 'center',
            marginBottom: '24px',
          }}
        >
          We build for one reason.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-y-0">
          {values.map((text, i) => (
            <div key={text} className="flex items-center">
              {i > 0 && (
                <div
                  className="hidden md:block flex-shrink-0"
                  style={{
                    width: '1px',
                    height: '40px',
                    backgroundColor: 'var(--primary)',
                    opacity: 0.4,
                  }}
                />
              )}
              <motion.p
                initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
                className="flex-1 text-center px-4"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                  color: 'var(--text)',
                  lineHeight: 1.4,
                }}
              >
                {text}
              </motion.p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
