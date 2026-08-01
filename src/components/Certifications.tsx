import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiAward, FiSearch, FiEye, FiDownload, FiCalendar, FiCheck } from 'react-icons/fi'
import certificatesData, { Certificate } from '../data/certificates'
import SectionHeading from './SectionHeading'
import PdfModal from './PdfModal'

const CATEGORIES = ['All', 'Web Development', 'AI & ML', 'Programming', 'Internship']

export default function Certifications() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedPdf, setSelectedPdf] = useState<{ title: string; pdfUrl: string } | null>(null)

  const filteredCertificates = certificatesData.filter((cert: Certificate) => {
    const matchesCategory =
      activeCategory === 'All' || cert.category === activeCategory
    const matchesSearch =
      cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section id="certificates" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Verified Qualifications"
          title="Certifications & Diplomas"
        />

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#E2603A] to-[#C04B2A] text-white shadow-md scale-105'
                    : 'glass text-slate-700 dark:text-slate-300 hover:text-[#E2603A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search certificates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full glass border border-white/20 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E2603A]"
            />
          </div>
        </div>

        {/* Certificates Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass p-7 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl hover:border-[#E2603A]/40 hover:-translate-y-1.5 transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Top Badge & Date */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#E2603A]/10 text-[#E2603A] border border-[#E2603A]/20 text-xs font-bold">
                      {cert.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-medium text-slate-400">
                      <FiCalendar size={13} /> {cert.issueDate}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#E2603A] to-[#C04B2A] flex items-center justify-center text-white shrink-0 shadow-md group-hover:scale-110 transition-transform">
                      <FiAward size={20} />
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white leading-snug group-hover:text-[#E2603A] transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {cert.organization}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 mb-5 leading-relaxed">
                    {cert.description}
                  </p>

                  {/* Skills Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                      >
                        <FiCheck className="text-[#E2603A]" size={12} /> {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons: View & Download */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
                  <button
                    onClick={() =>
                      setSelectedPdf({ title: cert.title, pdfUrl: cert.pdfUrl })
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-[#E2603A] text-xs font-bold border border-[#E2603A]/30 transition-all hover:scale-102"
                  >
                    <FiEye size={15} /> View PDF
                  </button>
                  <a
                    href={cert.downloadUrl}
                    download
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#E2603A] to-[#C04B2A] text-white text-xs font-bold shadow-md hover:scale-102 transition-all"
                  >
                    <FiDownload size={15} /> Download
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* PDF Modal Viewer */}
      {selectedPdf && (
        <PdfModal
          isOpen={!!selectedPdf}
          onClose={() => setSelectedPdf(null)}
          title={selectedPdf.title}
          pdfUrl={selectedPdf.pdfUrl}
        />
      )}
    </section>
  )
}
