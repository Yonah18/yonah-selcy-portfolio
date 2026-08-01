import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface Props {
  value: number
  suffix?: string
  label: string
  decimals?: number
}

export default function AnimatedCounter({ value, suffix = '', label, decimals = 0 }: Props) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1200
    const startTime = performance.now()
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      setCount(progress * value)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="font-display text-3xl md:text-4xl font-bold gradient-text">
        {count.toFixed(decimals)}
        {suffix}
      </div>
      <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{label}</div>
    </motion.div>
  )
}
