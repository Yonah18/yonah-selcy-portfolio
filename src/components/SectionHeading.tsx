import { motion } from 'framer-motion'

interface Props {
  eyebrow?: string
  title: string
  subtitle?: string
}

export default function SectionHeading({ eyebrow, title, subtitle }: Props) {
  const topBadge = eyebrow || subtitle

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-14 text-center"
    >
      {topBadge && (
        <span className="inline-block text-xs tracking-[0.2em] uppercase font-bold text-[#E2603A] mb-3 px-3.5 py-1 rounded-full bg-[#E2603A]/10 border border-[#E2603A]/20">
          {topBadge}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
        {title}
      </h2>
      <div className="w-20 h-1 bg-gradient-to-r from-[#F4845F] via-[#E2603A] to-[#C04B2A] mx-auto mt-4 rounded-full" />
    </motion.div>
  )
}
