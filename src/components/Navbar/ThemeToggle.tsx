import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import type { Theme } from '@/hooks/useTheme'

interface ThemeToggleProps {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
      aria-pressed={!isDark}
      title={isDark ? 'Mode clair' : 'Mode sombre'}
      className="glass-strong relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full text-primary-soft transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--c-line-strong)] hover:shadow-[0_10px_28px_-12px_var(--glow-strong)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="grid place-items-center"
        >
          {isDark ? <Moon size={18} aria-hidden /> : <Sun size={18} aria-hidden />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
