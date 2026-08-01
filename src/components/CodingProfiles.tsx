import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiExternalLink, FiStar, FiGitBranch } from 'react-icons/fi'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'
import codingProfilesData from '../data/socials'
import SectionHeading from './SectionHeading'

export default function CodingProfiles() {
  const [ghStats, setGhStats] = useState<{ repos: number; followers: number } | null>(null)

  useEffect(() => {
    fetch('https://api.github.com/users/Yonah18')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setGhStats({
            repos: data.public_repos || 15,
            followers: data.followers || 5,
          })
        }
      })
      .catch(() => {})
  }, [])

  return (
    <section id="profiles" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Developer Ecosystem & Statistics"
          title="Coding Profiles & Contributions"
        />

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {codingProfilesData.map((profile) => {
            const isGithub = profile.id === 'github'
            const isLeetCode = profile.id === 'leetcode'
            const isLinkedIn = profile.id === 'linkedin'
            const isHackerRank = profile.id === 'hackerrank'

            let ProfileIcon = FiGithub
            if (isLeetCode) ProfileIcon = SiLeetcode
            if (isLinkedIn) ProfileIcon = FiLinkedin
            if (isHackerRank) ProfileIcon = SiHackerrank

            return (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass p-7 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl hover:border-[#E2603A]/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar: Icon, Name, Badge */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-108 transition-transform"
                        style={{ backgroundColor: profile.color }}
                      >
                        <ProfileIcon size={24} />
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                          {profile.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#E2603A]">
                          {profile.username}
                        </p>
                      </div>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700">
                      {profile.badge}
                    </span>
                  </div>

                  {/* General Stats Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {profile.stats.map((st, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/50 text-center"
                      >
                        <div className="font-display font-bold text-base text-slate-900 dark:text-white">
                          {isGithub && i === 0 && ghStats ? ghStats.repos : st.value}
                        </div>
                        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* LeetCode Custom Stats Breakdown */}
                  {isLeetCode && profile.leetcodeStats && (
                    <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 mb-6">
                      <div className="flex items-center justify-between text-xs text-slate-300 font-bold mb-3">
                        <span>Problem Solving Breakdown</span>
                        <span className="text-amber-400">{profile.leetcodeStats.ranking}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                          <div>Easy</div>
                          <div className="font-bold text-sm">{profile.leetcodeStats.easySolved}</div>
                        </div>
                        <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold">
                          <div>Medium</div>
                          <div className="font-bold text-sm">{profile.leetcodeStats.mediumSolved}</div>
                        </div>
                        <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 font-semibold">
                          <div>Hard</div>
                          <div className="font-bold text-sm">{profile.leetcodeStats.hardSolved}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* GitHub Pinned Items */}
                  {isGithub && profile.pinnedItems && (
                    <div className="mb-6 space-y-2.5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Featured Pinned Repositories
                      </div>
                      {profile.pinnedItems.map((repo, idx) => (
                        <a
                          key={idx}
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 transition-colors text-xs"
                        >
                          <div className="truncate mr-2">
                            <span className="font-bold text-slate-900 dark:text-white block truncate">
                              {repo.title}
                            </span>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate block">
                              {repo.description}
                            </span>
                          </div>
                          <span className="flex items-center gap-1 text-amber-400 font-bold shrink-0">
                            <FiStar size={13} /> {repo.stars}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Open Profile Button */}
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#E2603A] via-[#C04B2A] to-[#A83820] text-white text-xs font-bold shadow-md hover:scale-102 active:scale-95 transition-all"
                >
                  <FiExternalLink size={15} /> Open {profile.name} Profile
                </a>
              </motion.div>
            )
          })}
        </div>

        {/* GitHub Contribution Graph Visual Banner */}
        <div className="glass p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-xl text-center flex flex-col items-center">
          <div className="flex items-center gap-2 text-[#E2603A] font-bold text-xs uppercase tracking-wider mb-2">
            <FiGitBranch size={16} /> Open Source Activity
          </div>
          <h3 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white mb-4">
            GitHub Contribution Activity
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl mb-6">
            Consistent coding activity and commits across full-stack repositories, algorithm challenges, and open-source contributions.
          </p>

          <div className="w-full max-w-4xl p-4 rounded-2xl bg-slate-950/80 border border-slate-800 overflow-x-auto">
            <img
              src="https://ghchart.rshah.org/2563eb/Yonah18"
              alt="Yonah Selcy GitHub Contribution Chart"
              className="w-full min-w-[650px] mx-auto filter invert dark:invert-0"
              onError={(e) => {
                // Fallback graphic if GitHub chart service is offline
                (e.target as HTMLElement).style.display = 'none'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
