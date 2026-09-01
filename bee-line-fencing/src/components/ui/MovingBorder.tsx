import { useRef, type ReactNode, type ElementType, type ComponentPropsWithoutRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from 'framer-motion'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

// Adapted from Aceternity UI's "Moving Border" pattern: a shape traces the
// border path via SVG offset-path, rendered underneath the button content.
function MovingBorderPath({
  duration = 3000,
  rx = '12%',
  ry = '30%',
}: {
  duration?: number
  rx?: string
  ry?: string
}) {
  const pathRef = useRef<SVGRectElement>(null)
  const progress = useMotionValue<number>(0)
  const reduced = usePrefersReducedMotion()

  useAnimationFrame((time) => {
    if (reduced) return
    const length = pathRef.current?.getTotalLength()
    if (length) {
      const pxPerMillisecond = length / duration
      progress.set((time * pxPerMillisecond) % length)
    }
  })

  const x = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).x ?? 0)
  const y = useTransform(progress, (val) => pathRef.current?.getPointAtLength(val).y ?? 0)
  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`

  return (
    <>
      <svg className="absolute h-full w-full" width="100%" height="100%">
        <rect fill="none" width="100%" height="100%" rx={rx} ry={ry} ref={pathRef} />
      </svg>
      <motion.div
        style={{ position: 'absolute', top: 0, left: 0, display: 'inline-block', transform }}
      >
        <div className="h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(var(--accent)_40%,transparent_60%)] opacity-90" />
      </motion.div>
    </>
  )
}

interface MovingBorderButtonProps {
  as?: ElementType
  children: ReactNode
  className?: string
  containerClassName?: string
  borderClassName?: string
  duration?: number
  [key: string]: unknown
}

export default function MovingBorderButton({
  as: Component = 'button',
  children,
  className = '',
  containerClassName = '',
  duration = 2600,
  ...rest
}: MovingBorderButtonProps & ComponentPropsWithoutRef<'button'>) {
  return (
    <Component
      className={`relative overflow-hidden bg-transparent p-[2px] ${containerClassName}`}
      {...rest}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <MovingBorderPath duration={duration} />
      </div>
      <div className={className}>{children}</div>
    </Component>
  )
}
