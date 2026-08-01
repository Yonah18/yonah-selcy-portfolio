import { motion } from 'framer-motion'
import { FiCheckCircle, FiTarget, FiCompass, FiUsers, FiCpu, FiAward } from 'react-icons/fi'
import profileData from '../data/profile'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Get To Know Me"
          title="About Yonah Selcy"
        />

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Main Content Box */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            {/* Professional Summary */}
            <div className="glass p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E2603A]/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-[#E2603A]/10 text-[#E2603A] border border-[#E2603A]/20">
                  <FiCompass size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Professional Summary
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                {profileData.summary}
              </p>
            </div>

            {/* Career Objective */}
            <div className="glass p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E2603A]/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-[#E2603A]/10 text-[#E2603A] border border-[#E2603A]/20">
                  <FiTarget size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Career Objective
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                {profileData.objective}
              </p>
            </div>

            {/* Technical Interests */}
            <div className="glass p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <FiCpu size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Technical Interests
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {profileData.technicalInterests.map((interest) => (
                  <div
                    key={interest}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium"
                  >
                    <FiCheckCircle className="text-[#E2603A] shrink-0" size={16} />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side Leadership & Focus & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass p-5 rounded-2xl border border-white/20 dark:border-white/10 text-center flex flex-col items-center">
                <span className="font-display text-3xl font-extrabold text-[#E2603A] mb-1">
                  {profileData.stats.experienceMonths}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Internship Experience
                </span>
              </div>
              <div className="glass p-5 rounded-2xl border border-white/20 dark:border-white/10 text-center flex flex-col items-center">
                <span className="font-display text-3xl font-extrabold text-[#E2603A] mb-1">
                  {profileData.stats.projectsCount}+
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Built Projects
                </span>
              </div>
              <div className="glass p-5 rounded-2xl border border-white/20 dark:border-white/10 text-center flex flex-col items-center">
                <span className="font-display text-3xl font-extrabold text-purple-400 mb-1">
                  {profileData.stats.certificationsCount}+
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Certifications
                </span>
              </div>
              <div className="glass p-5 rounded-2xl border border-white/20 dark:border-white/10 text-center flex flex-col items-center">
                <span className="font-display text-3xl font-extrabold text-amber-400 mb-1">
                  {profileData.stats.cgpa}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  B.E. CGPA (GCT)
                </span>
              </div>
            </div>

            {/* Leadership & Activities */}
            <div className="glass p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <FiUsers size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Leadership &amp; Roles
                </h3>
              </div>
              <ul className="space-y-3.5">
                {profileData.leadership.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <FiAward className="text-amber-400 shrink-0 mt-0.5" size={16} />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Current Focus */}
            <div className="glass p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl bg-gradient-to-br from-slate-900/60 to-indigo-950/40">
              <h3 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                Current Engineering Focus
              </h3>
              <div className="space-y-3">
                {profileData.currentFocus.map((focus) => (
                  <div
                    key={focus}
                    className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-200"
                  >
                    {focus}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
