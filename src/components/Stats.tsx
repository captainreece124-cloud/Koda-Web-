import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

interface Stat {
  value: number
  suffix: string
  label: string
}

const stats: Stat[] = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 3, suffix: 'x', label: 'Avg. ROI Increase' },
]

function Counter({ value, suffix, label, delay }: Stat & { delay: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!inView) return

    if (reduce) {
      setCount(value)
      return
    }

    const duration = 1400
    const steps = 60
    const increment = value / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current += increment
      if (step >= steps) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [inView, value, reduce])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.55, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center py-12 px-6"
    >
      <div
        className="font-body text-5xl lg:text-6xl font-light mb-2 tabular-nums"
        style={{ color: 'var(--primary)', fontFamily: 'var(--font-body)', letterSpacing: '-0.02em' }}
      >
        {count}
        {suffix}
      </div>
      <div
        className="text-xs uppercase tracking-widest text-center"
        style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)', letterSpacing: '0.12em' }}
      >
        {label}
      </div>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section
      className="border-t"
      style={{ backgroundColor: 'var(--bg-surface)', borderTopColor: 'var(--primary)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div
          className="grid grid-cols-2 md:grid-cols-4"
          style={{ borderColor: 'var(--bg-border)' }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={i > 0 ? 'border-l' : ''}
              style={{ borderColor: 'var(--bg-border)' }}
            >
              <Counter {...stat} delay={i * 0.1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
