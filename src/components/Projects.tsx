import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiMaximize2, FiCheckCircle, FiLock } from 'react-icons/fi'
import { HiCheckBadge } from 'react-icons/hi2'
import projectsData, { Project } from '../data/projects'
import SectionHeading from './SectionHeading'
import ProjectModal from './ProjectModal'

const CATEGORIES = ['All', 'AI / ML', 'Full Stack', 'Data Analytics']

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p: Project) => p.category === activeCategory)

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Featured Engineering Works"
          title="Projects & Innovations"
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#E2603A] to-[#C04B2A] text-white shadow-lg shadow-[#E2603A]/25 scale-105'
                  : 'glass text-slate-700 dark:text-slate-300 hover:text-[#E2603A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-3xl border border-white/20 dark:border-white/10 shadow-xl overflow-hidden flex flex-col justify-between hover:border-[#E2603A]/40 hover:-translate-y-2 transition-all group"
              >
                <div>
                  {/* Top Image Box */}
                  <div className="relative w-full h-52 overflow-hidden bg-slate-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />

                    {/* Category Tag */}
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-[#E2603A] text-xs font-bold">
                      {project.category}
                    </span>

                    {/* Completed Badge */}
                    <span className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                      <HiCheckBadge size={14} /> {project.status}
                    </span>

                    {/* Quick View Button */}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-slate-900/80 hover:bg-[#E2603A] text-white backdrop-blur-md border border-white/20 transition-all opacity-0 group-hover:opacity-100 shadow-md"
                      title="View Details"
                    >
                      <FiMaximize2 size={16} />
                    </button>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6">
                    <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white mb-2 group-hover:text-[#E2603A] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Features (First 2) */}
                    <div className="space-y-1.5 mb-5">
                      {project.features.slice(0, 2).map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <FiCheckCircle size={13} className="text-[#E2603A] shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                  {project.confidential ? (
                    <div className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-700/60 text-slate-400 text-xs font-semibold border border-slate-600/50 cursor-not-allowed select-none">
                      <FiLock size={14} /> Confidential
                    </div>
                  ) : (
                    project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-all"
                      >
                        <FiGithub size={15} /> View Repository
                      </a>
                    )
                  )}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="p-2.5 rounded-xl glass text-[#E2603A] hover:bg-[#E2603A]/10 transition-colors"
                    title="Full Specs"
                  >
                    <FiMaximize2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
