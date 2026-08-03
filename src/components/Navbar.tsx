import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiDownload } from 'react-icons/fi'
import ThemeToggle from './ThemeToggle'
import profileData from '../data/profile'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Internships', href: '#internships' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Coding Profiles', href: '#profiles' },
  { label: 'Cursor Arena', href: '#playground' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      // Dynamic active section detection
      const sections = NAV_LINKS.map((link) => link.href.substring(1))
      const scrollPosition = window.scrollY + 120

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const top = element.offsetTop
          const height = element.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2 bg-slate-900/80 backdrop-blur-xl shadow-lg border-b border-white/10' : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="group flex items-center gap-2 font-display font-extrabold text-xl tracking-tight"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#E2603A] via-[#C04B2A] to-[#F4845F] flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
            YS
          </span>
          <span className="text-slate-900 dark:text-white font-bold">
            Yonah<span className="text-[#E2603A] dark:text-[#E2603A]">Selcy</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1 glass px-4 py-1.5 rounded-full border border-white/20 dark:border-white/10 shadow-sm">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1)
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'text-[#E2603A] font-bold bg-[#E2603A]/10 dark:bg-cyan-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#E2603A] dark:hover:text-[#E2603A]'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Right CTA & Theme Toggle */}
        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle />
          <a
            href={profileData.resumeFile}
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#E2603A] via-[#C04B2A] to-[#A83820] text-white text-xs font-semibold shadow-md hover:shadow-[#E2603A]/25 hover:scale-105 active:scale-95 transition-all"
          >
            <FiDownload size={14} /> Resume
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile navigation menu"
            className="p-2 rounded-xl glass text-slate-700 dark:text-slate-200 hover:text-[#E2603A] transition-colors"
          >
            {mobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-2 mx-4 bg-slate-900/95 backdrop-blur-2xl rounded-2xl border border-slate-800 p-5 shadow-2xl flex flex-col gap-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-[#E2603A] hover:bg-slate-800/80 transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-800 flex justify-center">
              <a
                href={profileData.resumeFile}
                download
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E2603A] to-[#C04B2A] text-white font-semibold text-sm shadow-md"
              >
                <FiDownload size={16} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
