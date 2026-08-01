import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle, FiEye, FiDownload } from 'react-icons/fi'
import experienceData, { Internship } from '../data/experience'
import SectionHeading from './SectionHeading'
import PdfModal from './PdfModal'

export default function Experience() {
  const [logoErrors, setLogoErrors] = useState<Record<string, boolean>>({})
  const [activePdf, setActivePdf] = useState<{ title: string; pdfUrl: string } | null>(null)

  return (
    <section id="internships" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Work & Industry Experience"
          title="Internship Experiences"
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Animated Timeline Stem */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-[#E2603A] via-[#C04B2A] to-[#A83820] rounded-full transform -translate-x-1/2 opacity-40" />

          <div className="space-y-12">
            {experienceData.map((item: Internship, index: number) => {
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
                  {/* Center Node Icon */}
                  <div className="absolute left-6 md:left-1/2 top-8 transform -translate-x-1/2 z-10 w-12 h-12 rounded-full bg-slate-900 border-4 border-[#E2603A] flex items-center justify-center text-[#E2603A] shadow-xl shadow-[#E2603A]/20">
                    <FiBriefcase size={18} />
                  </div>

                  {/* Card Container */}
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-8">
                    <div className="glass p-7 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl hover:border-[#E2603A]/30 transition-all group">
                      {/* Top Bar: Company Logo & Info */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-2xl p-2 flex items-center justify-center border border-white/30 shrink-0 bg-white group-hover:scale-105 transition-transform shadow-md">
                          {!logoErrors[item.id] ? (
                            <img
                              src={item.companyLogo}
                              alt={item.company}
                              className="w-full h-full object-contain"
                              onError={() =>
                                setLogoErrors((prev) => ({ ...prev, [item.id]: true }))
                              }
                            />
                          ) : (
                            <FiBriefcase className="text-[#E2603A]" size={24} />
                          )}
                        </div>

                        <div>
                          <div className="inline-block px-3 py-0.5 rounded-full bg-[#E2603A]/10 text-[#E2603A] text-xs font-bold mb-1">
                            {item.role}
                          </div>
                          <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                            {item.company}
                          </h3>
                        </div>
                      </div>

                      {/* Duration & Location */}
                      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400 pb-3 mb-4 border-b border-slate-200 dark:border-slate-800">
                        <span className="flex items-center gap-1.5 text-[#E2603A]">
                          <FiCalendar size={14} /> {item.duration}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FiMapPin size={14} /> {item.location}
                        </span>
                      </div>

                      {/* Responsibilities */}
                      <div className="mb-5">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                          Key Responsibilities
                        </div>
                        <ul className="space-y-2">
                          {item.responsibilities.map((resp, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                            >
                              <FiCheckCircle
                                className="text-[#E2603A] shrink-0 mt-0.5"
                                size={15}
                              />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies Badges */}
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-1.5">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg bg-[#E2603A]/10 text-[#E2603A] border border-[#E2603A]/20 text-xs font-semibold"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Certificate Actions: Preview & Download */}
                      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() =>
                            setActivePdf({
                              title: `${item.company} Internship Certificate`,
                              pdfUrl: item.certificateUrl,
                            })
                          }
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-[#E2603A] text-xs font-semibold border border-[#E2603A]/30 transition-all hover:scale-105"
                        >
                          <FiEye size={14} /> Preview Certificate
                        </button>
                        <a
                          href={item.certificateDownload}
                          download
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#E2603A] to-[#C04B2A] text-white text-xs font-semibold shadow-md hover:scale-105 transition-all"
                        >
                          <FiDownload size={14} /> Download Certificate
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* PDF Certificate Modal Viewer */}
      {activePdf && (
        <PdfModal
          isOpen={!!activePdf}
          onClose={() => setActivePdf(null)}
          title={activePdf.title}
          pdfUrl={activePdf.pdfUrl}
        />
      )}
    </section>
  )
}
