import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import achievementsData from '../data/achievements'
import SectionHeading from './SectionHeading'

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Beyond The Code"
          title="Leadership & Key Achievements"
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {achievementsData.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass p-7 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl hover:border-[#E2603A]/40 hover:-translate-y-1 transition-all flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E2603A] to-[#C04B2A] flex items-center justify-center text-white shrink-0 shadow-md group-hover:scale-108 transition-transform">
                <FiAward size={22} />
              </div>
              <div>
                <span className="px-3 py-1 rounded-full bg-[#E2603A]/10 text-[#E2603A] text-xs font-bold uppercase tracking-wider">
                  {a.category}
                </span>
                <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white mt-2 mb-1 group-hover:text-[#E2603A] transition-colors">
                  {a.title}
                </h3>
                <p className="text-xs font-semibold text-slate-400 mb-2">
                  {a.organization} • {a.duration}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {a.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
