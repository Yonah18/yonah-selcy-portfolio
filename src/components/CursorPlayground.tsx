import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlay, FiCompass, FiLayers, FiSliders, FiEdit2 } from 'react-icons/fi'
import SectionHeading from './SectionHeading'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  alpha: number
  decay: number
}

const COLOR_PALETTE = [
  { name: 'Accent', hex: '#E2603A' },
  { name: 'Cyan', hex: '#06B6D4' },
  { name: 'Purple', hex: '#A855F7' },
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Amber', hex: '#F59E0B' },
]

export default function CursorPlayground() {
  const [cursorMode, setCursorMode] = useState<'classic' | 'liquid' | 'neon' | 'trail' | 'none'>('classic')
  const [cursorColor, setCursorColor] = useState('#E2603A')
  const [magneticEnabled, setMagneticEnabled] = useState(true)
  const [mockInputValue, setMockInputValue] = useState('')
  const [isTourRunning, setIsTourRunning] = useState(false)
  const [tourMessage, setTourMessage] = useState('Standby — Ready to run simulated tour.')

  // Refs for elements to locate coordinates
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])

  // Helper function to sleep/wait
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

  // Utility to find element center absolute coordinates
  const getElementCenter = (selector: string) => {
    const el = document.querySelector(selector)
    if (el) {
      const rect = el.getBoundingClientRect()
      return {
        x: rect.left + window.scrollX + rect.width / 2,
        y: rect.top + window.scrollY + rect.height / 2,
      }
    }
    return null
  }

  // Get screen-relative coordinates for mouse movements
  const getElementCenterViewport = (selector: string) => {
    const el = document.querySelector(selector)
    if (el) {
      const rect = el.getBoundingClientRect()
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      }
    }
    return null
  }

  // Dispatch settings to AnimatedCursor
  const dispatchSettings = (settings: any) => {
    const event = new CustomEvent('update-cursor-settings', { detail: settings })
    window.dispatchEvent(event)
  }

  // Easing function for smooth virtual cursor movements (cubic ease-in-out)
  const easeInOutCubic = (t: number) => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  }

  // Smooth cursor glide animation
  const animateCursorTo = (
    startX: number,
    startY: number,
    endX: number,
    endY: number,
    durationMs: number,
    onUpdate: (x: number, y: number) => void
  ) => {
    return new Promise<void>((resolve) => {
      const startTime = performance.now()
      const tick = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / durationMs, 1)
        const t = easeInOutCubic(progress)
        const x = startX + (endX - startX) * t
        const y = startY + (endY - startY) * t
        onUpdate(x, y)
        if (progress < 1) {
          requestAnimationFrame(tick)
        } else {
          resolve()
        }
      }
      requestAnimationFrame(tick)
    })
  }

  // Canvas paint integration
  const paintAtCoord = (x: number, y: number, burst = false) => {
    const event = new CustomEvent('simulated-paint', { detail: { x, y, burst } })
    window.dispatchEvent(event)
  }

  // Effect to update settings globally on user change
  useEffect(() => {
    if (!isTourRunning) {
      dispatchSettings({
        mode: cursorMode,
        color: cursorColor,
        magneticEnabled,
        simulatedPointer: null,
      })
    }
  }, [cursorMode, cursorColor, magneticEnabled, isTourRunning])

  // Canvas drawing logic loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas dimensions
    const resizeCanvas = () => {
      const parent = canvas.parentElement
      if (parent) {
        canvas.width = parent.clientWidth
        canvas.height = parent.clientHeight || 200
      }
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    let animationId: number
    const updateAndDraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const particles = particlesRef.current
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.alpha -= p.decay

        if (p.alpha <= 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.shadowBlur = 8
        ctx.shadowColor = p.color
        ctx.fill()
        ctx.restore()
      }

      animationId = requestAnimationFrame(updateAndDraw)
    }
    animationId = requestAnimationFrame(updateAndDraw)

    const spawnParticlesLocal = (lx: number, ly: number) => {
      for (let i = 0; i < 2; i++) {
        particlesRef.current.push({
          x: lx,
          y: ly,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          size: Math.random() * 3 + 2,
          color: cursorColor,
          alpha: 1,
          decay: Math.random() * 0.02 + 0.01,
        })
      }
    }

    const spawnBurstLocal = (lx: number, ly: number) => {
      for (let i = 0; i < 25; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 3.5 + 1
        particlesRef.current.push({
          x: lx,
          y: ly,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 4 + 2,
          color: cursorColor,
          alpha: 1,
          decay: Math.random() * 0.025 + 0.01,
        })
      }
    }

    // Handles external/simulated paints
    const handleSimPaint = (e: any) => {
      const rect = canvas.getBoundingClientRect()
      const localX = e.detail.x - rect.left
      const localY = e.detail.y - rect.top

      if (e.detail.burst) {
        spawnBurstLocal(localX, localY)
      } else {
        spawnParticlesLocal(localX, localY)
      }
    }

    window.addEventListener('simulated-paint' as any, handleSimPaint)

    // Local canvas listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const lx = e.clientX - rect.left
      const ly = e.clientY - rect.top
      spawnParticlesLocal(lx, ly)
    }

    const handleMouseDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const lx = e.clientX - rect.left
      const ly = e.clientY - rect.top
      spawnBurstLocal(lx, ly)
    }

    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mousedown', handleMouseDown)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('simulated-paint' as any, handleSimPaint)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mousedown', handleMouseDown)
    }
  }, [cursorColor])

  // Card dynamic tilt state and logic
  const [tiltRotate, setTiltRotate] = useState({ x: 0, y: 0 })
  const [tiltSpotlight, setTiltSpotlight] = useState({ x: 0, y: 0 })
  const [isTiltHovered, setIsTiltHovered] = useState(false)

  const handleTiltMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = -(y - centerY) / 8
    const rotateY = (x - centerX) / 8

    setTiltRotate({ x: rotateX, y: rotateY })
    setTiltSpotlight({ x, y })
  }

  const handleTiltMouseLeave = () => {
    setTiltRotate({ x: 0, y: 0 })
    setIsTiltHovered(false)
  }

  // Magnetic button hover logic
  const handleMagneticMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!magneticEnabled) return
    const btn = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const btnCenterX = rect.left + rect.width / 2
    const btnCenterY = rect.top + rect.height / 2
    const distanceX = e.clientX - btnCenterX
    const distanceY = e.clientY - btnCenterY
    const pullX = distanceX * 0.38
    const pullY = distanceY * 0.38

    btn.style.transform = `translate(${pullX}px, ${pullY}px)`
  }

  const handleMagneticMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = 'translate(0px, 0px)'
  }

  // Run the Automated Tour Sequence
  const runTourSequence = async () => {
    if (isTourRunning) return
    setIsTourRunning(true)
    setMockInputValue('')

    // Reset settings config to start fresh
    dispatchSettings({
      mode: 'classic',
      color: cursorColor,
      magneticEnabled: true,
    })
    setCursorMode('classic')

    setTourMessage('Spawning simulated pointer...')
    await sleep(600)

    const tourBtnPos = getElementCenterViewport('#tour-btn')
    if (!tourBtnPos) {
      setIsTourRunning(false)
      setTourMessage('Error: Could not locate tour button center.')
      return
    }

    let currentX = tourBtnPos.x
    let currentY = tourBtnPos.y

    // Initialize simulated pointer coordinates at button
    dispatchSettings({
      simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: false },
    })

    // Step 1: Slide to Settings "Liquid Blob" button and click it
    setTourMessage('Tour: Gliding to settings to change cursor mode to Liquid Blob...')
    const liquidBtnPos = getElementCenterViewport('[data-tour="liquid-btn"]')
    if (liquidBtnPos) {
      await animateCursorTo(currentX, currentY, liquidBtnPos.x, liquidBtnPos.y, 1100, (x, y) => {
        currentX = x
        currentY = y
        dispatchSettings({ simulatedPointer: { x, y, isVisible: true, isClicking: false } })
      })

      // Click
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: true } })
      setCursorMode('liquid')
      dispatchSettings({ mode: 'liquid' })
      await sleep(150)
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: false } })
    }
    await sleep(700)

    // Step 2: Move to the 3D Tilt Card and perform a dynamic trace
    setTourMessage('Tour: Moving to 3D Tilt Card to trigger hover tilt & spotlight path...')
    const tiltCardPos = getElementCenterViewport('[data-tour="tilt-card"]')
    if (tiltCardPos) {
      await animateCursorTo(currentX, currentY, tiltCardPos.x, tiltCardPos.y, 1300, (x, y) => {
        currentX = x
        currentY = y
        dispatchSettings({ simulatedPointer: { x, y, isVisible: true, isClicking: false, hoverText: 'tilt' } })

        // Programmatically update the card's tilt coordinates relative to its box
        const card = document.querySelector('[data-tour="tilt-card"]')
        if (card) {
          const rect = card.getBoundingClientRect()
          const localX = x - rect.left
          const localY = y - rect.top
          setTiltRotate({ x: -(localY - rect.height / 2) / 6, y: (localX - rect.width / 2) / 6 })
          setTiltSpotlight({ x: localX, y: localY })
          setIsTiltHovered(true)
        }
      })

      // Hover circle movement pattern around the card
      const radius = 40
      const startTime = performance.now()
      await new Promise<void>((resolve) => {
        const circle = (now: number) => {
          const elapsed = now - startTime
          const progress = Math.min(elapsed / 1200, 1)
          const angle = progress * Math.PI * 2
          const cx = tiltCardPos.x + Math.cos(angle) * radius
          const cy = tiltCardPos.y + Math.sin(angle) * radius

          currentX = cx
          currentY = cy
          dispatchSettings({ simulatedPointer: { x: cx, y: cy, isVisible: true, isClicking: false, hoverText: 'tilt' } })

          const card = document.querySelector('[data-tour="tilt-card"]')
          if (card) {
            const rect = card.getBoundingClientRect()
            const localX = cx - rect.left
            const localY = cy - rect.top
            setTiltRotate({ x: -(localY - rect.height / 2) / 6, y: (localX - rect.width / 2) / 6 })
            setTiltSpotlight({ x: localX, y: localY })
          }

          if (progress < 1) {
            requestAnimationFrame(circle)
          } else {
            resolve()
          }
        }
        requestAnimationFrame(circle)
      })

      // Leave card
      setTiltRotate({ x: 0, y: 0 })
      setIsTiltHovered(false)
    }
    await sleep(700)

    // Step 3: Glide back to settings, change to Neon Crosshair
    setTourMessage('Tour: Changing cursor to Neon Crosshair mode...')
    const neonBtnPos = getElementCenterViewport('[data-tour="neon-btn"]')
    if (neonBtnPos) {
      await animateCursorTo(currentX, currentY, neonBtnPos.x, neonBtnPos.y, 1100, (x, y) => {
        currentX = x
        currentY = y
        dispatchSettings({ simulatedPointer: { x, y, isVisible: true, isClicking: false } })
      })

      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: true } })
      setCursorMode('neon')
      dispatchSettings({ mode: 'neon' })
      await sleep(150)
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: false } })
    }
    await sleep(700)

    // Step 4: Move to magnetic button and snap onto it
    setTourMessage('Tour: Approaching Magnetic target button to see snap pulling physics...')
    const magneticBtnPos = getElementCenterViewport('[data-tour="magnetic-btn"]')
    if (magneticBtnPos) {
      await animateCursorTo(currentX, currentY, magneticBtnPos.x, magneticBtnPos.y, 1200, (x, y) => {
        currentX = x
        currentY = y
        dispatchSettings({ simulatedPointer: { x, y, isVisible: true, isClicking: false } })

        // Apply magnetic attraction to button programmatically
        const btn = document.querySelector('[data-tour="magnetic-btn"]') as HTMLButtonElement
        if (btn) {
          const rect = btn.getBoundingClientRect()
          const centerX = rect.left + rect.width / 2
          const centerY = rect.top + rect.height / 2
          const localDistX = x - centerX
          const localDistY = y - centerY
          btn.style.transform = `translate(${localDistX * 0.4}px, ${localDistY * 0.4}px)`
        }
      })

      // Click on snapped button
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: true } })
      await sleep(150)
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: false } })

      // Release button translate
      const btn = document.querySelector('[data-tour="magnetic-btn"]') as HTMLButtonElement
      if (btn) btn.style.transform = 'translate(0px, 0px)'
    }
    await sleep(800)

    // Step 5: Glide to Settings "Trail" button and click it
    setTourMessage('Tour: Activating glowing Particle Trail mode...')
    const trailBtnPos = getElementCenterViewport('[data-tour="trail-btn"]')
    if (trailBtnPos) {
      await animateCursorTo(currentX, currentY, trailBtnPos.x, trailBtnPos.y, 1100, (x, y) => {
        currentX = x
        currentY = y
        dispatchSettings({ simulatedPointer: { x, y, isVisible: true, isClicking: false } })
      })

      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: true } })
      setCursorMode('trail')
      dispatchSettings({ mode: 'trail' })
      await sleep(150)
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: false } })
    }
    await sleep(700)

    // Step 6: Move to canvas paint and trace a beautiful sine wave
    setTourMessage('Tour: Tracing dynamic particle waves inside Canvas Paint zone...')
    const canvasEl = document.querySelector('[data-tour="paint-canvas"]')
    if (canvasEl) {
      const rect = canvasEl.getBoundingClientRect()
      const startDrawX = rect.left + 20
      const centerDrawY = rect.top + rect.height / 2
      const width = rect.width - 40

      await animateCursorTo(currentX, currentY, startDrawX, centerDrawY, 900, (x, y) => {
        currentX = x
        currentY = y
        dispatchSettings({ simulatedPointer: { x, y, isVisible: true, isClicking: false } })
      })

      // Trace sine wave painting particles
      const paintDuration = 1800
      const startTime = performance.now()
      await new Promise<void>((resolve) => {
        const sine = (now: number) => {
          const elapsed = now - startTime
          const progress = Math.min(elapsed / paintDuration, 1)
          const px = startDrawX + width * progress
          const py = centerDrawY + Math.sin(progress * Math.PI * 4.5) * (rect.height / 3.5)

          currentX = px
          currentY = py
          dispatchSettings({ simulatedPointer: { x: px, y: py, isVisible: true, isClicking: false } })
          paintAtCoord(px, py)

          if (progress < 1) {
            requestAnimationFrame(sine)
          } else {
            resolve()
          }
        }
        requestAnimationFrame(sine)
      })

      // Click burst
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: true } })
      paintAtCoord(currentX, currentY, true)
      await sleep(150)
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: false } })
    }
    await sleep(800)

    // Step 7: Glide back to Settings "Classic" and click it
    setTourMessage('Tour: Restoring cursor back to Classic Dot & Ring...')
    const classicBtnPos = getElementCenterViewport('[data-tour="classic-btn"]')
    if (classicBtnPos) {
      await animateCursorTo(currentX, currentY, classicBtnPos.x, classicBtnPos.y, 1100, (x, y) => {
        currentX = x
        currentY = y
        dispatchSettings({ simulatedPointer: { x, y, isVisible: true, isClicking: false } })
      })

      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: true } })
      setCursorMode('classic')
      dispatchSettings({ mode: 'classic' })
      await sleep(150)
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: false } })
    }
    await sleep(700)

    // Step 8: Move to input field, hover click, and type text
    setTourMessage('Tour: Gliding to input box to simulate typing interactions...')
    const inputPos = getElementCenterViewport('[data-tour="mock-input"]')
    if (inputPos) {
      await animateCursorTo(currentX, currentY, inputPos.x, inputPos.y, 1200, (x, y) => {
        currentX = x
        currentY = y
        dispatchSettings({ simulatedPointer: { x, y, isVisible: true, isClicking: false } })
      })

      // Click to focus
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: true } })
      await sleep(150)
      dispatchSettings({ simulatedPointer: { x: currentX, y: currentY, isVisible: true, isClicking: false } })

      // Simulate typing text
      const typeText = 'Animated Cursor Journey Completed!'
      for (let i = 1; i <= typeText.length; i++) {
        setMockInputValue(typeText.substring(0, i))
        await sleep(65)
      }
    }
    await sleep(1000)

    // Step 9: Return to Autoplay button
    setTourMessage('Tour: Complete! Returning simulated pointer control...')
    const finalTourBtnPos = getElementCenterViewport('#tour-btn')
    if (finalTourBtnPos) {
      await animateCursorTo(currentX, currentY, finalTourBtnPos.x, finalTourBtnPos.y, 1200, (x, y) => {
        currentX = x
        currentY = y
        dispatchSettings({ simulatedPointer: { x, y, isVisible: true, isClicking: false } })
      })
    }

    // Clean up simulated cursor control
    dispatchSettings({ simulatedPointer: null })
    setIsTourRunning(false)
    setTourMessage('Standby — Ready to run simulated tour.')
  }

  return (
    <section id="playground" className="py-20 relative overflow-hidden bg-gradient-to-b from-[#1A0F0A]/10 to-[#1A0F0A]/60 dark:from-[#1A0F0A]/40 dark:to-bg-dark border-t border-slate-200 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Cursor Arena"
          title="Interactive Cursor Playground"
        />

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Config & Console logs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Settings Card */}
            <div className="glass p-6 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-grad-primary opacity-60" />
              
              <div>
                <div className="flex items-center gap-2 mb-6 text-slate-800 dark:text-slate-200">
                  <FiSliders className="text-[#E2603A]" size={20} />
                  <h3 className="font-display font-bold text-lg">Cursor Customization</h3>
                </div>

                {/* Mode Selectors */}
                <div className="mb-6">
                  <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                    Cursor Style Mode
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'classic', label: 'Classic Dot', tour: 'classic-btn' },
                      { id: 'liquid', label: 'Liquid Blob', tour: 'liquid-btn' },
                      { id: 'neon', label: 'Neon Scope', tour: 'neon-btn' },
                      { id: 'trail', label: 'Magic Trail', tour: 'trail-btn' },
                      { id: 'none', label: 'Default Sys', tour: 'none-btn' },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        data-tour={mode.tour}
                        onClick={() => !isTourRunning && setCursorMode(mode.id as any)}
                        disabled={isTourRunning}
                        className={`px-3 py-2 text-xs font-semibold rounded-xl transition-all ${
                          cursorMode === mode.id
                            ? 'bg-[#E2603A] text-white shadow-md shadow-[#E2603A]/20 scale-102'
                            : 'bg-slate-100 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800/60'
                        } ${isTourRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                <div className="mb-6">
                  <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                    Theme Color
                  </span>
                  <div className="flex items-center gap-3">
                    {COLOR_PALETTE.map((color) => (
                      <button
                        key={color.hex}
                        onClick={() => !isTourRunning && setCursorColor(color.hex)}
                        disabled={isTourRunning}
                        aria-label={`Set cursor color to ${color.name}`}
                        style={{ backgroundColor: color.hex }}
                        className={`w-7 h-7 rounded-full transition-transform hover:scale-110 relative ${
                          cursorColor === color.hex ? 'scale-115 ring-2 ring-offset-2 ring-slate-400 dark:ring-offset-slate-900' : ''
                        } ${isTourRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {cursorColor === color.hex && (
                          <span className="absolute inset-0 rounded-full border-2 border-white scale-75" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Snap toggle */}
                <div className="mb-6 flex items-center justify-between p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/20 border border-slate-200/50 dark:border-slate-800/50">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Magnetic Snap Attraction</span>
                    <span className="text-[10px] text-slate-500">Cursor warps around buttons automatically</span>
                  </div>
                  <button
                    onClick={() => !isTourRunning && setMagneticEnabled(!magneticEnabled)}
                    disabled={isTourRunning}
                    className={`w-12 h-6.5 rounded-full p-1 transition-colors duration-200 ${
                      magneticEnabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-800'
                    } ${isTourRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div
                      className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform transition-transform duration-200 ${
                        magneticEnabled ? 'translate-x-5.5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Autoplay Section */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800/60 flex flex-col gap-4">
                <button
                  id="tour-btn"
                  onClick={runTourSequence}
                  disabled={isTourRunning}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#E2603A] via-[#C04B2A] to-[#A83820] text-white font-bold text-sm shadow-xl shadow-[#E2603A]/20 hover:shadow-[#E2603A]/30 hover:scale-[1.02] active:scale-98 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiPlay fill="currentColor" size={16} />
                  <span>{isTourRunning ? 'Running Tour Demo...' : 'Autoplay Cursor Tour'}</span>
                </button>

                {/* Tour Console Monitor */}
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[10px] text-slate-400 h-16 flex items-center">
                  <div className="flex gap-2 items-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shrink-0" />
                    <span className="leading-normal">{tourMessage}</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Column 2: Sandbox Area */}
          <div className="lg:col-span-7 grid md:grid-cols-2 gap-6">

            {/* Sandbox element 1: 3D Spotlight Card */}
            <div
              data-tour="tilt-card"
              data-cursor-text="tilt"
              onMouseMove={handleTiltMouseMove}
              onMouseLeave={handleTiltMouseLeave}
              onMouseEnter={() => setIsTiltHovered(true)}
              style={{
                transform: `perspective(1000px) rotateX(${tiltRotate.x}deg) rotateY(${tiltRotate.y}deg)`,
                transition: isTiltHovered ? 'none' : 'transform 0.5s ease',
              }}
              className="glass p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-lg hover:border-[#E2603A]/30 transition-colors flex flex-col justify-between min-h-[220px] relative overflow-hidden cursor-none"
            >
              {/* Dynamic spotlight gradient */}
              <div
                style={{
                  background: `radial-gradient(circle at ${tiltSpotlight.x}px ${tiltSpotlight.y}px, ${cursorColor}15 0%, transparent 65%)`,
                  opacity: isTiltHovered ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                }}
                className="absolute inset-0 pointer-events-none"
              />

              <div className="relative pointer-events-none flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 dark:bg-white/5 flex items-center justify-center text-[#E2603A]">
                  <FiLayers size={18} />
                </div>
                <h4 className="font-display font-extrabold text-slate-800 dark:text-slate-200">
                  3D Tilt &amp; Spotlight
                </h4>
              </div>

              <div className="relative pointer-events-none mt-6">
                <p className="text-xs text-slate-500 leading-relaxed mb-3">
                  This card tilts based on your cursor coordinates, casting a dynamic gradient spotlight overlay.
                </p>
                <div className="text-[10px] text-slate-400 font-mono">
                  Rotate X: {tiltRotate.x.toFixed(1)}° | Y: {tiltRotate.y.toFixed(1)}°
                </div>
              </div>
            </div>

            {/* Sandbox element 2: Magnetic Button snap */}
            <div className="glass p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-lg flex flex-col justify-between min-h-[220px] items-start relative overflow-hidden">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 dark:bg-white/5 flex items-center justify-center text-[#E2603A]">
                  <FiCompass size={18} />
                </div>
                <h4 className="font-display font-extrabold text-slate-800 dark:text-slate-200">
                  Magnetic Pulling
                </h4>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed mt-4 mb-6">
                Hover close to the button. It warps toward your cursor dynamically using distance vector pulling.
              </p>

              <button
                data-tour="magnetic-btn"
                data-magnetic
                data-cursor-text="snap"
                onMouseMove={handleMagneticMouseMove}
                onMouseLeave={handleMagneticMouseLeave}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border-2 border-[#E2603A]/30 text-slate-800 dark:text-slate-200 hover:text-[#E2603A] dark:hover:text-white font-bold text-xs hover:border-[#E2603A] hover:bg-[#E2603A]/5 transition-colors cursor-none"
              >
                Snap Target Element
              </button>
            </div>

            {/* Sandbox element 3: Canvas Paint Zone */}
            <div className="glass rounded-3xl border border-white/20 dark:border-white/10 shadow-lg overflow-hidden md:col-span-2 min-h-[200px] flex flex-col relative">
              <div className="p-5 border-b border-slate-200 dark:border-slate-800/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <FiEdit2 className="text-[#E2603A]" size={16} />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Canvas Particle Trail Board</span>
                </div>
                <span className="text-[10px] text-slate-400">Move mouse to paint, click to explode</span>
              </div>

              <div data-tour="paint-canvas" className="flex-1 w-full bg-slate-900/10 dark:bg-slate-950/20 relative cursor-none h-44">
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
              </div>
            </div>

            {/* Sandbox element 4: Mock input keyboard */}
            <div className="glass p-6 rounded-3xl border border-white/20 dark:border-white/10 shadow-lg md:col-span-2 flex flex-col justify-between">
              <div className="flex flex-col gap-1 mb-4">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Interactive Inputs &amp; Focus</span>
                <span className="text-[10px] text-slate-500">Test how the custom cursor scales up during input focuses</span>
              </div>

              <input
                type="text"
                data-tour="mock-input"
                data-cursor-text="type"
                value={mockInputValue}
                onChange={(e) => setMockInputValue(e.target.value)}
                placeholder="Click here to type or see autoplay typing animation..."
                className="w-full px-5 py-3.5 rounded-2xl glass border border-slate-300 dark:border-slate-800/80 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#E2603A] text-xs focus:ring-1 focus:ring-[#E2603A]/30 cursor-none transition-all"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
