import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center text-center px-6 bg-grad-radial">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="font-display text-7xl font-extrabold gradient-text mb-4">404</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">This page wandered off. Let's get you back.</p>
        <Link to="/" className="inline-flex px-6 py-3 rounded-full bg-grad-primary text-white font-semibold hover:scale-105 transition-transform">
          Back to Home
        </Link>
      </motion.div>
    </div>
  )
}
