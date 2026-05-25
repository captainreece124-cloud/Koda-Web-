import { motion, useReducedMotion } from 'framer-motion'

interface KodaMarkProps {
  size: string
  opacity?: number
  animate?: boolean
  className?: string
}

const STROKE = {
  fill: 'none' as const,
  stroke: 'var(--primary)',
  strokeWidth: 2,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  vectorEffect: 'non-scaling-stroke' as const,
}

function drawProps(delay: number, active: boolean) {
  if (!active) return {}
  return {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { delay, duration: 0.6, ease: 'easeInOut' as const },
  }
}

export default function KodaMark({
  size,
  opacity = 1,
  animate: animateDraw = false,
  className,
}: KodaMarkProps) {
  const reduce = useReducedMotion()
  const shouldDraw = animateDraw && !reduce

  return (
    <motion.svg
      viewBox="0 0 560 110"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      style={{ width: size, height: 'auto', display: 'block', flexShrink: 0 }}
      animate={{ opacity }}
      transition={{ duration: 0 }}
    >
      {/* K */}
      <motion.path d="M 6 6 L 6 104" style={STROKE} {...drawProps(0, shouldDraw)} />
      <motion.path d="M 6 55 L 80 6" style={STROKE} {...drawProps(0, shouldDraw)} />
      <motion.path d="M 6 55 L 80 104" style={STROKE} {...drawProps(0, shouldDraw)} />

      {/* O */}
      <motion.path
        d="M 144 55 a 56 49 0 1 0 112 0 a 56 49 0 1 0 -112 0"
        style={STROKE}
        {...drawProps(0.8, shouldDraw)}
      />

      {/* D */}
      <motion.path d="M 312 6 L 312 104" style={STROKE} {...drawProps(1.6, shouldDraw)} />
      <motion.path
        d="M 312 6 L 360 6 A 50 49 0 0 1 360 104 L 312 104"
        style={STROKE}
        {...drawProps(1.6, shouldDraw)}
      />

      {/* A — open, no crossbar */}
      <motion.path d="M 468 104 L 514 6" style={STROKE} {...drawProps(2.4, shouldDraw)} />
      <motion.path d="M 514 6 L 554 104" style={STROKE} {...drawProps(2.4, shouldDraw)} />
    </motion.svg>
  )
}
