import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowUp } from 'react-icons/fi'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'
import profileData from '../data/profile'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Internships', href: '#internships' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Coding Profiles', href: '#profiles' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-slate-200 dark:border-slate-800/80 bg-slate-900 text-slate-300 pt-16 pb-12 overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-purple-500/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a href="#hero" className="flex items-center gap-2.5 mb-4 group">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#E2603A] via-[#C04B2A] to-[#F4845F] flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
                YS
              </span>
              <span className="font-display font-extrabold text-2xl text-white">
                {profileData.name}
              </span>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
              {profileData.tagline}
            </p>

            <a
              href={profileData.resumeFile}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E2603A] to-[#C04B2A] text-white font-semibold text-xs shadow-md hover:scale-105 active:scale-95 transition-all"
            >
              <FiDownload size={15} /> Download Official Resume
            </a>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-400 hover:text-[#E2603A] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Profiles & Back to top */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
                Connect &amp; Follow
              </h4>
              <div className="flex items-center gap-3 mb-6">
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-cyan-500/20 text-slate-300 hover:text-[#E2603A] border border-slate-700/60 flex items-center justify-center transition-all hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin size={18} />
                </a>
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-cyan-500/20 text-slate-300 hover:text-[#E2603A] border border-slate-700/60 flex items-center justify-center transition-all hover:scale-110"
                  aria-label="GitHub"
                >
                  <FiGithub size={18} />
                </a>
                <a
                  href={profileData.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-cyan-500/20 text-slate-300 hover:text-[#E2603A] border border-slate-700/60 flex items-center justify-center transition-all hover:scale-110"
                  aria-label="LeetCode"
                >
                  <SiLeetcode size={18} />
                </a>
                <a
                  href={profileData.hackerrank}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-cyan-500/20 text-slate-300 hover:text-[#E2603A] border border-slate-700/60 flex items-center justify-center transition-all hover:scale-110"
                  aria-label="HackerRank"
                >
                  <SiHackerrank size={18} />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-cyan-500/20 text-slate-300 hover:text-[#E2603A] border border-slate-700/60 flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Email"
                >
                  <FiMail size={18} />
                </a>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 self-start text-xs font-semibold text-[#E2603A] hover:text-cyan-300 transition-colors"
            >
              Back to top <FiArrowUp size={14} />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed for Microsoft, Google, OpenAI, DE Shaw, Atlassian &amp; Top Tech.
          </p>
        </div>
      </div>
    </footer>
  )
}
