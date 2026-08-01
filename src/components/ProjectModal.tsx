import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiGithub, FiCheckCircle, FiLayers, FiLock } from 'react-icons/fi'
import { HiCheckBadge } from 'react-icons/hi2'
import { Project } from '../data/projects'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  if (!project) return null

  const galleryImages = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image]

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl glass bg-slate-900/95 border border-slate-700/80 rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto z-10 shadow-2xl"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-[#E2603A]/10 text-[#E2603A] border border-[#E2603A]/20 text-xs font-bold uppercase tracking-wider">
                {project.category}
              </span>
              <span className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold">
                <HiCheckBadge size={14} /> {project.status}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Main Gallery Display */}
          <div className="relative w-full h-60 sm:h-80 rounded-2xl overflow-hidden mb-4 border border-white/10 bg-slate-950">
            <img
              src={galleryImages[activeImageIndex]}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Gallery Thumbnail Selector */}
          {galleryImages.length > 1 && (
            <div className="flex items-center gap-3 mb-6">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx
                      ? 'border-[#E2603A] scale-105 shadow-md shadow-[#E2603A]/20'
                      : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Title */}
          <h3 className="font-display font-extrabold text-2xl text-white mb-3">
            {project.title}
          </h3>

          {/* Detailed Description */}
          <p className="text-sm text-slate-300 leading-relaxed mb-6">
            {project.longDescription}
          </p>

          {/* Tech Stack */}
          <div className="mb-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-2">
              <FiLayers size={14} className="text-[#E2603A]" /> Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-[#E2603A]/10 text-[#E2603A] border border-[#E2603A]/20 text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="mb-8">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Key Platform Features
            </h4>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 text-xs text-slate-200"
                >
                  <FiCheckCircle size={15} className="text-[#E2603A] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-800">
            {project.confidential ? (
              <div className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-700/50 text-slate-400 font-semibold text-xs sm:text-sm border border-slate-600/50 cursor-not-allowed select-none">
                <FiLock size={16} /> Source Code Confidential
              </div>
            ) : (
              project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm border border-slate-700 transition-all"
                >
                  <FiGithub size={16} /> View Repository
                </a>
              )
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
