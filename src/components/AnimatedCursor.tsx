import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function AnimatedCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Smooth spring for the outer ring — lags slightly behind cursor
  const springX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.6 })
  const springY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.6 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const onMouseDown = () => setIsClicking(true)
    const onMouseUp = () => setIsClicking(false)

    const onMouseEnterInteractive = (e: MouseEvent) => {
      const target = e.target as Element
      if (
        target.closest('a, button, [role="button"], input, textarea, select, label, [tabindex]')
      ) {
        setIsHovering(true)
      }
    }
    const onMouseLeaveInteractive = (e: MouseEvent) => {
      const target = e.target as Element
      if (
        target.closest('a, button, [role="button"], input, textarea, select, label, [tabindex]')
      ) {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    window.addEventListener('mouseover', onMouseEnterInteractive)
    window.addEventListener('mouseout', onMouseLeaveInteractive)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('mouseover', onMouseEnterInteractive)
      window.removeEventListener('mouseout', onMouseLeaveInteractive)
    }
  }, [mouseX, mouseY, isVisible])

  // Hide on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      {/* Dot — follows cursor exactly */}
      <motion.div
        style={{
          left: mouseX,
          top: mouseY,
          opacity: isVisible ? 1 : 0,
          x: '-50%',
          y: '-50%',
        }}
        animate={{
          scale: isClicking ? 0.6 : isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed z-[9999] pointer-events-none w-2.5 h-2.5 rounded-full bg-[#E2603A] mix-blend-difference"
      />

      {/* Outer ring — spring-lagged behind cursor */}
      <motion.div
        style={{
          left: springX,
          top: springY,
          x: '-50%',
          y: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          scale: isClicking ? 0.7 : isHovering ? 1.8 : 1,
          borderColor: isHovering ? '#E2603A' : 'rgba(226,96,58,0.5)',
          backgroundColor: isHovering ? 'rgba(226,96,58,0.08)' : 'transparent',
        }}
        transition={{ duration: 0.2 }}
        className="fixed z-[9998] pointer-events-none w-9 h-9 rounded-full border-2 border-[#E2603A]/50"
      />
    </>
  )
}
