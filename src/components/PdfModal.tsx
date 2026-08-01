import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiDownload, FiExternalLink } from 'react-icons/fi'

interface PdfModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  pdfUrl: string
  downloadUrl?: string
}

export default function PdfModal({
  isOpen,
  onClose,
  title,
  pdfUrl,
  downloadUrl
}: PdfModalProps) {
  if (!isOpen) return null

  const targetDownload = downloadUrl || pdfUrl

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl h-[85vh] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md">
            <h3 className="font-display font-semibold text-lg text-white truncate max-w-[70%]">
              {title}
            </h3>
            <div className="flex items-center gap-3">
              <a
                href={targetDownload}
                download
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-[#E2603A] border border-[#E2603A]/30 text-sm font-medium transition-colors"
              >
                <FiDownload size={16} /> Download
              </a>
              <a
                href={targetDownload}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors"
                title="Open in new tab"
              >
                <FiExternalLink size={16} />
              </a>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>
            </div>
          </div>

          {/* PDF Viewer Body */}
          <div className="flex-1 bg-slate-950 p-2 relative">
            <iframe
              src={`${pdfUrl}#toolbar=1&navpanes=0`}
              title={title}
              className="w-full h-full rounded-lg border-0"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
