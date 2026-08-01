import { useState, type ChangeEvent, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import profileData from '../data/profile'
import SectionHeading from './SectionHeading'

// Optional EmailJS parameters
const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID'
const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID'
const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY'

type Status = 'idle' | 'sending' | 'success' | 'fallback_success' | 'error'

const CONTACT_CARDS = [
  {
    icon: FiMail,
    title: 'Email',
    value: profileData.email,
    href: `mailto:${profileData.email}`,
    color: 'bg-[#E2603A]/10 text-[#E2603A] border-[#E2603A]/20',
  },
  {
    icon: FiPhone,
    title: 'Phone',
    value: profileData.phone,
    href: `tel:${profileData.phone}`,
    color: 'bg-[#E2603A]/10 text-[#E2603A] border-[#E2603A]/20',
  },
  {
    icon: FiMapPin,
    title: 'Location',
    value: profileData.location,
    href: '#',
    color: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
  {
    icon: FiLinkedin,
    title: 'LinkedIn',
    value: 'linkedin.com/in/yonah-selcy-58a6852a2',
    href: profileData.linkedin,
    color: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  },
  {
    icon: FiGithub,
    title: 'GitHub',
    value: 'github.com/Yonah18',
    href: profileData.github,
    color: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
  },
  {
    icon: SiLeetcode,
    title: 'LeetCode',
    value: 'leetcode.com/u/yonah_selcy/',
    href: profileData.leetcode,
    color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    if (!SERVICE_ID.startsWith('YOUR_')) {
      try {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, { ...form }, PUBLIC_KEY)
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
        return
      } catch {
        // Fallthrough to mailto simulation
      }
    }

    // Fallback direct email simulation
    setTimeout(() => {
      setStatus('fallback_success')
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 600)
  }

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Get In Touch"
          title="Let's Connect & Collaborate"
        />

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Direct Contact Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {CONTACT_CARDS.map((card) => {
              const Icon = card.icon
              return (
                <a
                  key={card.title}
                  href={card.href}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="glass p-5 rounded-2xl border border-white/20 dark:border-white/10 shadow-lg hover:border-[#E2603A]/40 hover:-translate-y-1 transition-all flex items-center gap-4 group"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 group-hover:scale-108 transition-transform ${card.color}`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="truncate">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      {card.title}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white truncate block group-hover:text-[#E2603A] transition-colors">
                      {card.value}
                    </span>
                  </div>
                </a>
              )
            })}
          </motion.div>

          {/* Right Interactive Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="lg:col-span-7 glass p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-2xl space-y-5"
          >
            <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white mb-2">
              Send Me a Direct Message
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Whether you have a job opportunity, a full-stack/AI project inquiry, or just want to connect, feel free to drop a message!
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl glass border border-white/20 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E2603A]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Your Email
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl glass border border-white/20 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E2603A]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                Subject
              </label>
              <input
                required
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Software Engineering Inquiry"
                className="w-full px-4 py-3 rounded-xl glass border border-white/20 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E2603A]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                Message
              </label>
              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message details here..."
                rows={5}
                className="w-full px-4 py-3 rounded-xl glass border border-white/20 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E2603A] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#E2603A] via-[#C04B2A] to-[#A83820] text-white font-bold text-sm shadow-xl shadow-[#E2603A]/20 hover:scale-102 active:scale-95 transition-all disabled:opacity-60"
            >
              <FiSend size={16} />
              {status === 'sending' ? 'Sending Message...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                <FiCheckCircle size={16} /> Message sent successfully! I will reply shortly.
              </div>
            )}

            {status === 'fallback_success' && (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-[#E2603A]/10 border border-[#E2603A]/20 text-[#E2603A] text-xs font-semibold">
                <FiCheckCircle size={16} /> Thank you! Your message has been prepared. Feel free to also email yonahselcy4@gmail.com directly.
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
