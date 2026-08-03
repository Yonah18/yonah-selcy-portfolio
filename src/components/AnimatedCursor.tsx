import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

interface CursorSettings {
  mode: 'classic' | 'liquid' | 'neon' | 'trail' | 'none'
  color: string
  magneticEnabled: boolean
  simulatedPointer: {
    x: number
    y: number
    isVisible: boolean
    isClicking: boolean
    hoverText?: string
  } | null
}

export default function AnimatedCursor() {
  const [settings, setSettings] = useState<CursorSettings>({
    mode: 'classic',
    color: '#E2603A',
    magneticEnabled: true,
    simulatedPointer: null,
  })

  const [isVisible, setIsVisible] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [cursorText, setCursorText] = useState('')
  const [snappedElement, setSnappedElement] = useState<HTMLElement | null>(null)
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; color: string }[]>([])

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Spring animations for trailing/smooth behaviors
  const springX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.6 })
  const springY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.6 })

  // Extra chain springs for the 'trail' mode
  const trailX1 = useSpring(mouseX, { stiffness: 160, damping: 18, mass: 0.2 })
  const trailY1 = useSpring(mouseY, { stiffness: 160, damping: 18, mass: 0.2 })
  const trailX2 = useSpring(trailX1, { stiffness: 130, damping: 20, mass: 0.25 })
  const trailY2 = useSpring(trailY1, { stiffness: 130, damping: 20, mass: 0.25 })
  const trailX3 = useSpring(trailX2, { stiffness: 100, damping: 22, mass: 0.3 })
  const trailY3 = useSpring(trailY2, { stiffness: 100, damping: 22, mass: 0.3 })
  const trailX4 = useSpring(trailX3, { stiffness: 80, damping: 24, mass: 0.35 })
  const trailY4 = useSpring(trailY3, { stiffness: 80, damping: 24, mass: 0.35 })
  const trailX5 = useSpring(trailX4, { stiffness: 60, damping: 26, mass: 0.4 })
  const trailY5 = useSpring(trailY4, { stiffness: 60, damping: 26, mass: 0.4 })

  // Listen to mouse coordinates & custom events
  useEffect(() => {
    // If simulation is active, let simulation control coordinates
    if (settings.simulatedPointer) {
      const sim = settings.simulatedPointer
      mouseX.set(sim.x)
      mouseY.set(sim.y)
      setIsVisible(sim.isVisible)
      setIsClicking(sim.isClicking)
      setCursorText(sim.hoverText || '')
      return
    }

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const onMouseDown = (e: MouseEvent) => {
      setIsClicking(true)
      addRipple(e.clientX, e.clientY)
    }
    const onMouseUp = () => setIsClicking(false)

    const onMouseEnterInteractive = (e: MouseEvent) => {
      const target = e.target as Element
      const interactiveEl = target.closest('a, button, [role="button"], input, textarea, select, label, [tabindex]')
      if (interactiveEl) {
        setIsHovering(true)
      }

      // Check for magnetic elements
      if (settings.magneticEnabled) {
        const magEl = target.closest('[data-magnetic], .cursor-magnetic') as HTMLElement | null
        if (magEl) {
          setSnappedElement(magEl)
        }
      }

      // Check for custom cursor text
      const textEl = target.closest('[data-cursor-text]') as HTMLElement | null
      if (textEl) {
        setCursorText(textEl.getAttribute('data-cursor-text') || '')
      }
    }

    const onMouseLeaveInteractive = (e: MouseEvent) => {
      const target = e.target as Element
      const interactiveEl = target.closest('a, button, [role="button"], input, textarea, select, label, [tabindex]')
      if (interactiveEl) {
        const relatedTarget = e.relatedTarget as Element
        if (!relatedTarget || !relatedTarget.closest('a, button, [role="button"], input, textarea, select, label, [tabindex]')) {
          setIsHovering(false)
        }
      }

      // Reset snapped and text elements
      const relatedTarget = e.relatedTarget as Element
      if (!relatedTarget || !relatedTarget.closest('[data-magnetic], .cursor-magnetic')) {
        setSnappedElement(null)
      }
      if (!relatedTarget || !relatedTarget.closest('[data-cursor-text]')) {
        setCursorText('')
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
  }, [mouseX, mouseY, isVisible, settings.magneticEnabled, settings.simulatedPointer])

  // Custom listener for settings updates from the playground
  useEffect(() => {
    const handleUpdate = (e: CustomEvent<Partial<CursorSettings>>) => {
      setSettings((prev) => {
        const newSettings = { ...prev, ...e.detail }
        // If simulated cursor is triggered clicking, add a ripple at simulated location
        if (e.detail.simulatedPointer?.isClicking && !prev.simulatedPointer?.isClicking) {
          addRipple(e.detail.simulatedPointer.x, e.detail.simulatedPointer.y)
        }
        return newSettings
      })
    }

    window.addEventListener('update-cursor-settings' as any, handleUpdate)
    return () => {
      window.removeEventListener('update-cursor-settings' as any, handleUpdate)
    }
  }, [])

  const addRipple = (x: number, y: number) => {
    const id = Math.random()
    setRipples((prev) => [...prev, { id, x, y, color: settings.color }])
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 600)
  }

  // Hide on touch devices (but keep simulation active for desktop testing/recording checks)
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  if (isTouch && !settings.simulatedPointer) {
    return null
  }

  if (settings.mode === 'none') {
    return null
  }

  const isSnapped = snappedElement !== null && !settings.simulatedPointer
  let snapStyles = {}
  if (isSnapped && snappedElement) {
    const rect = snappedElement.getBoundingClientRect()
    snapStyles = {
      left: rect.left + rect.width / 2,
      top: rect.top + rect.height / 2,
      width: rect.width + 16,
      height: rect.height + 16,
      borderRadius: window.getComputedStyle(snappedElement).borderRadius || '8px',
      x: '-50%',
      y: '-50%',
    }
  }

  return (
    <>
      {/* Hide standard cursor inside styling */}
      <style>{`
        body, a, button, input, textarea, select, [role="button"], label {
          cursor: none !important;
        }
      `}</style>

      {/* SVG Liquid Goo Filter */}
      <svg className="absolute w-0 h-0 hidden pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      {/* Click Ripples */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{ opacity: 0.6, scale: 0.1 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              left: ripple.x,
              top: ripple.y,
              borderColor: ripple.color,
              x: '-50%',
              y: '-50%',
            }}
            className="fixed z-[9999] pointer-events-none w-10 h-10 rounded-full border-2"
          />
        ))}
      </AnimatePresence>

      {/* CLASSIC / LIQUID / NEON Modes */}
      {settings.mode === 'classic' && (
        <>
          {/* Inner Dot */}
          <motion.div
            style={{
              left: mouseX,
              top: mouseY,
              opacity: isVisible ? 1 : 0,
              x: '-50%',
              y: '-50%',
              backgroundColor: settings.color,
            }}
            animate={{
              scale: isClicking ? 0.6 : isHovering ? 0 : 1,
            }}
            transition={{ duration: 0.12 }}
            className="fixed z-[9999] pointer-events-none w-2.5 h-2.5 rounded-full mix-blend-difference"
          />

          {/* Outer Ring */}
          <motion.div
            style={
              isSnapped
                ? snapStyles
                : {
                    left: springX,
                    top: springY,
                    x: '-50%',
                    y: '-50%',
                    opacity: isVisible ? 1 : 0,
                    borderColor: settings.color,
                  }
            }
            animate={{
              scale: isSnapped ? 1 : isClicking ? 0.7 : isHovering ? (cursorText ? 4.5 : 1.8) : 1,
              backgroundColor: isHovering && !cursorText ? `${settings.color}15` : 'transparent',
              borderColor: isHovering ? settings.color : `${settings.color}80`,
            }}
            transition={isSnapped ? { type: 'spring', stiffness: 200, damping: 25 } : { duration: 0.2 }}
            className="fixed z-[9998] pointer-events-none w-9 h-9 rounded-full border-2 flex items-center justify-center overflow-hidden"
          >
            {cursorText && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ color: settings.color }}
                className="text-[8px] font-extrabold uppercase tracking-widest text-center"
              >
                {cursorText}
              </motion.span>
            )}
          </motion.div>
        </>
      )}

      {settings.mode === 'liquid' && (
        <div style={{ filter: 'url(#liquid-goo)' }} className="fixed inset-0 z-[9999] pointer-events-none">
          {/* Goo Leader */}
          <motion.div
            style={{
              left: mouseX,
              top: mouseY,
              opacity: isVisible ? 1 : 0,
              x: '-50%',
              y: '-50%',
              backgroundColor: settings.color,
            }}
            animate={{
              scale: isClicking ? 1.4 : isHovering ? 2.0 : 1.0,
            }}
            className="fixed w-4 h-4 rounded-full"
          />
          {/* Goo Follower */}
          <motion.div
            style={{
              left: springX,
              top: springY,
              opacity: isVisible ? 1 : 0,
              x: '-50%',
              y: '-50%',
              backgroundColor: settings.color,
            }}
            animate={{
              scale: isClicking ? 1.8 : isHovering ? 2.5 : 1.6,
            }}
            className="fixed w-6 h-6 rounded-full"
          />
        </div>
      )}

      {settings.mode === 'neon' && (
        <>
          {/* Vert Crosshair */}
          <motion.div
            style={{ left: mouseX, opacity: isVisible ? 0.35 : 0 }}
            className="fixed top-0 bottom-0 w-[1px] bg-slate-400 dark:bg-slate-500 pointer-events-none z-[9997]"
          />
          {/* Horiz Crosshair */}
          <motion.div
            style={{ top: mouseY, opacity: isVisible ? 0.35 : 0 }}
            className="fixed left-0 right-0 h-[1px] bg-slate-400 dark:bg-slate-500 pointer-events-none z-[9997]"
          />

          {/* Reticle box */}
          <motion.div
            style={{
              left: mouseX,
              top: mouseY,
              x: '-50%',
              y: '-50%',
              opacity: isVisible ? 1 : 0,
              borderColor: settings.color,
            }}
            animate={{
              rotate: isHovering ? 90 : 45,
              scale: isClicking ? 0.7 : isHovering ? 1.5 : 1,
            }}
            transition={{ type: 'spring', stiffness: 180, damping: 15 }}
            className="fixed z-[9999] pointer-events-none w-6 h-6 border border-dashed flex items-center justify-center"
          >
            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: settings.color }} />
          </motion.div>
        </>
      )}

      {settings.mode === 'trail' && (
        <div className="fixed inset-0 z-[9999] pointer-events-none">
          {/* Multiple chain circles */}
          {[
            { x: mouseX, y: mouseY, size: 8, opacity: 1 },
            { x: trailX1, y: trailY1, size: 7, opacity: 0.8 },
            { x: trailX2, y: trailY2, size: 6, opacity: 0.65 },
            { x: trailX3, y: trailY3, size: 5, opacity: 0.5 },
            { x: trailX4, y: trailY4, size: 4, opacity: 0.35 },
            { x: trailX5, y: trailY5, size: 3, opacity: 0.2 },
          ].map((pt, i) => (
            <motion.div
              key={i}
              style={{
                left: pt.x,
                top: pt.y,
                x: '-50%',
                y: '-50%',
                opacity: isVisible ? pt.opacity : 0,
                width: pt.size,
                height: pt.size,
                backgroundColor: settings.color,
                boxShadow: `0 0 10px ${settings.color}`,
              }}
              animate={{
                scale: isClicking ? 0.6 : 1,
              }}
              className="fixed rounded-full"
            />
          ))}
        </div>
      )}
    </>
  )
}
