import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiArrowRight, FiMapPin, FiMail, FiGithub, FiLinkedin, FiAward } from 'react-icons/fi'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'
import profileData from '../data/profile'
import TypingRole from './TypingRole'

const SOCIAL_LINKS = [
  { icon: FiLinkedin, href: profileData.linkedin, label: 'LinkedIn', color: 'hover:text-blue-400 hover:border-blue-400/40' },
  { icon: FiGithub, href: profileData.github, label: 'GitHub', color: 'hover:text-purple-400 hover:border-purple-400/40' },
  { icon: SiLeetcode, href: profileData.leetcode, label: 'LeetCode', color: 'hover:text-amber-400 hover:border-amber-400/40' },
  { icon: SiHackerrank, href: profileData.hackerrank, label: 'HackerRank', color: 'hover:text-emerald-400 hover:border-emerald-400/40' },
  { icon: FiMail, href: `mailto:${profileData.email}`, label: 'Email', color: 'hover:text-[#E2603A] hover:border-cyan-400/40' },
]

export default function Hero() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Animated Blobs & Radial Glow */}
      <div className="absolute inset-0 -z-10 bg-grad-radial opacity-70 dark:opacity-90" />
      <div className="absolute -top-32 -left-20 w-96 h-96 bg-cyan-500/20 dark:bg-cyan-500/30 rounded-full blur-3xl animate-blob -z-10" />
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-indigo-500/20 dark:bg-indigo-500/30 rounded-full blur-3xl animate-blob -z-10" style={{ animationDelay: '3s' }} />
      <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-purple-500/20 dark:bg-purple-500/20 rounded-full blur-3xl animate-blob -z-10" style={{ animationDelay: '6s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column Text & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E2603A]/10 border border-[#E2603A]/30 text-[#E2603A] text-xs font-semibold mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Available for Full-time Roles &amp; Engineering Teams</span>
          </div>

          {/* Name & Headline */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-4">
            Hi, I'm <span className="bg-gradient-to-r from-[#F4845F] via-[#E2603A] to-[#C04B2A] bg-clip-text text-transparent">{profileData.name}</span>
          </h1>

          {/* Typing Roles */}
          <div className="font-display text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-300 h-10 mb-6 flex items-center">
            <span className="text-slate-400 dark:text-slate-500 mr-2">I am a</span>
            <TypingRole roles={profileData.roles} />
          </div>

          {/* Tagline */}
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            {profileData.tagline}
          </p>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
            <a
              href={profileData.resumeFile}
              download
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#E2603A] via-[#C04B2A] to-[#A83820] text-white font-semibold text-sm shadow-xl shadow-[#E2603A]/20 hover:shadow-[#E2603A]/35 hover:scale-105 active:scale-95 transition-all"
            >
              <FiDownload size={18} /> Download Resume
            </a>
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full glass text-slate-800 dark:text-slate-100 font-semibold text-sm hover:border-cyan-400/50 hover:scale-105 active:scale-95 transition-all"
            >
              Explore Projects <FiArrowRight size={18} />
            </a>
          </div>

          {/* Social Links & Location */}
          <div className="flex flex-wrap items-center justify-between gap-6 w-full pt-6 border-t border-slate-200 dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className={`w-11 h-11 rounded-xl glass flex items-center justify-center text-slate-600 dark:text-slate-300 ${social.color} hover:scale-110 active:scale-95 transition-all shadow-md`}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/60 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700/50">
              <FiMapPin className="text-[#E2603A]" size={14} />
              <span>{profileData.location}</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column Profile Picture Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-72 h-72 sm:w-88 sm:h-88 lg:w-96 lg:h-96">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#E2603A] via-[#C04B2A] to-[#A83820] blur-2xl opacity-50 animate-pulse" />
            
            {/* Card Frame */}
            <div className="relative w-full h-full rounded-3xl glass p-3 border-2 border-white/40 dark:border-white/10 shadow-2xl overflow-hidden flex items-center justify-center">
              {!imgError ? (
                <img
                  src={profileData.profilePicture}
                  alt={profileData.name}
                  className="w-full h-full object-cover rounded-2xl shadow-inner transform hover:scale-105 transition-transform duration-700"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-6 text-center">
                  <span className="font-display text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-2">
                    YS
                  </span>
                  <span className="text-sm font-semibold text-slate-300">{profileData.name}</span>
                </div>
              )}

              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-900/85 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#E2603A] to-[#C04B2A] flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0">
                  <FiAward size={20} />
                </div>
                <div>
                  <div className="text-xs text-[#E2603A] font-bold uppercase tracking-wider">Education</div>
                  <div className="text-xs font-semibold text-white truncate">Government College of Technology</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
