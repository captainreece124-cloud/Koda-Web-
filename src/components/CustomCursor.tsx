import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isPointerFine, setIsPointerFine] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const x = useSpring(cursorX, { damping: 28, stiffness: 350 })
  const y = useSpring(cursorY, { damping: 28, stiffness: 350 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return
    setIsPointerFine(true)

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 10)
      cursorY.set(e.clientY - 10)
      setIsVisible(true)
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setIsHovering(
        !!(
          target.closest('[data-cursor-hover]') ||
          target.closest('a') ||
          target.closest('button')
        ),
      )
    }

    const onLeave = () => setIsVisible(false)
    const onEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
    }
  }, [cursorX, cursorY])

  if (!isPointerFine) return null

  return (
    <motion.div
      style={{ x, y, border: '1px solid var(--primary)' }}
      animate={{
        scale: isHovering ? 1.6 : 1,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ scale: { duration: 0.2 }, opacity: { duration: 0.15 } }}
      className="fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[9999]"
      aria-hidden="true"
    />
  )
}
