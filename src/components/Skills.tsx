import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCode, FiGlobe, FiCpu, FiDatabase, FiTool, FiCloud, FiHeart } from 'react-icons/fi'
import skillsData, { Skill } from '../data/skills'
import SectionHeading from './SectionHeading'

const CATEGORIES: Array<{
  id: Skill['category'] | 'All'
  label: string
  icon: React.ElementType
}> = [
  { id: 'All', label: 'All Skills', icon: FiCode },
  { id: 'Programming', label: 'Programming', icon: FiCode },
  { id: 'Web', label: 'Web Development', icon: FiGlobe },
  { id: 'AI', label: 'Artificial Intelligence', icon: FiCpu },
  { id: 'Databases', label: 'Databases', icon: FiDatabase },
  { id: 'Tools', label: 'Tools & BI', icon: FiTool },
  { id: 'Cloud', label: 'Cloud & DevOps', icon: FiCloud },
  { id: 'Soft Skills', label: 'Soft Skills', icon: FiHeart },
]

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<Skill['category'] | 'All'>('All')

  const filteredSkills =
    activeCategory === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category === activeCategory)

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Technical & Soft Skills"
          title="Skills & Expertise"
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#E2603A] to-[#C04B2A] text-white shadow-lg shadow-[#E2603A]/25 scale-105'
                    : 'glass text-slate-700 dark:text-slate-300 hover:text-[#E2603A] hover:scale-102'
                }`}
              >
                <Icon size={14} />
                <span>{cat.label}</span>
              </button>
            )
          })}
        </div>

        {/* Skill Cards Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass p-6 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg hover:border-[#E2603A]/40 hover:shadow-[#E2603A]/10 hover:-translate-y-1 transition-all group"
              >
                <div className="flex items-center mb-3">
                  <span className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-[#E2603A] transition-colors">
                    {skill.name}
                  </span>
                </div>

                {skill.description && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 min-h-[32px]">
                    {skill.description}
                  </p>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
