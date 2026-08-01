import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiBookOpen, FiAward, FiMapPin, FiCalendar, FiCheckCircle } from 'react-icons/fi'
import educationData from '../data/education'
import SectionHeading from './SectionHeading'

export default function EducationTimeline() {
  const [logoErrors, setLogoErrors] = useState<Record<string, boolean>>({})

  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Academic Background"
          title="Education Journey"
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Timeline Bar */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-[#E2603A] via-[#C04B2A] to-[#A83820] rounded-full transform -translate-x-1/2 opacity-40" />

          <div className="space-y-12">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node Badge */}
                  <div className="absolute left-6 md:left-1/2 top-6 transform -translate-x-1/2 z-10 w-12 h-12 rounded-full bg-slate-900 border-4 border-cyan-400 flex items-center justify-center text-[#E2603A] shadow-xl shadow-[#E2603A]/20">
                    <FiBookOpen size={18} />
                  </div>

                  {/* Content Card */}
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-8">
                    <div className="glass p-7 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl hover:border-[#E2603A]/30 transition-all group">
                      {/* Top Header: Logo + Degree */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-2xl glass p-2 flex items-center justify-center border border-white/30 shrink-0 group-hover:scale-105 transition-transform bg-white/10">
                          {!logoErrors[item.id] ? (
                            <img
                              src={item.institutionLogo}
                              alt={item.institution}
                              className="w-full h-full object-contain"
                              onError={() =>
                                setLogoErrors((prev) => ({ ...prev, [item.id]: true }))
                              }
                            />
                          ) : (
                            <FiAward className="text-[#E2603A]" size={24} />
                          )}
                        </div>

                        <div>
                          <div className="inline-block px-3 py-1 rounded-full bg-[#E2603A]/10 text-[#E2603A] text-xs font-bold mb-1">
                            {item.level}
                          </div>
                          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white leading-snug">
                            {item.degree}
                          </h3>
                          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                            {item.institution}
                          </p>
                        </div>
                      </div>

                      {/* Score Badge & Duration */}
                      <div className="flex flex-wrap items-center gap-3 py-3 border-y border-slate-200 dark:border-slate-800/80 mb-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <FiAward size={14} /> {item.scoreLabel}: {item.score}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FiCalendar size={14} /> {item.duration}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FiMapPin size={14} /> {item.location}
                        </span>
                      </div>

                      {/* Graduation Year Notice */}
                      <p className="text-xs font-bold text-[#E2603A] mb-4">
                        {item.graduationYear}
                      </p>

                      {/* Highlights */}
                      {item.highlights.length > 0 && (
                        <div className="mb-4 space-y-2">
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            Highlights &amp; Achievements
                          </div>
                          <ul className="space-y-1.5">
                            {item.highlights.map((h, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                              >
                                <FiCheckCircle
                                  className="text-[#E2603A] shrink-0 mt-0.5"
                                  size={13}
                                />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Coursework Chips */}
                      {item.coursework.length > 0 && (
                        <div>
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            Key Coursework
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {item.coursework.map((c) => (
                              <span
                                key={c}
                                className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
