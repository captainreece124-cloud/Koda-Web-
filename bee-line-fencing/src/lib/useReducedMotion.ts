import { useEffect, useState } from 'react'

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
}

// Returns variants only if motion is allowed; otherwise a no-op variant set
// so components can spread the same prop without branching everywhere.
export function useMotionVariants<T extends Record<string, unknown>>(variants: T): T {
  const reduced = usePrefersReducedMotion()
  if (!reduced) return variants
  const disabled = {} as T
  for (const key of Object.keys(variants)) {
    disabled[key as keyof T] = { ...(variants[key] as object), transition: { duration: 0 } } as T[keyof T]
  }
  return disabled
}
