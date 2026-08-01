import { motion } from 'framer-motion'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="relative w-14 h-8 rounded-full glass flex items-center px-1"
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="w-6 h-6 rounded-full bg-grad-primary grid place-items-center text-white"
        style={{ marginLeft: theme === 'dark' ? '1.5rem' : '0rem' }}
      >
        {theme === 'dark' ? <FiMoon size={13} /> : <FiSun size={13} />}
      </motion.span>
    </button>
  )
}
