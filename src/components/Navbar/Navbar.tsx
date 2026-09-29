import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems, sectionIds } from '@/data/navigation'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import type { Theme } from '@/hooks/useTheme'
import { cn, scrollToSection } from '@/lib/utils'
import { ThemeToggle } from './ThemeToggle'

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const activeSection = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const goToSection = useCallback((id: string) => {
    setMenuOpen(false)
    scrollToSection(id)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-shell flex items-center justify-between gap-3 py-4 sm:py-5">
        {/* Monogramme */}
        <button
          type="button"
          onClick={() => goToSection('home')}
          className="glass-strong grid size-11 shrink-0 place-items-center rounded-full font-display text-sm font-semibold text-primary-soft transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--c-line-strong)]"
          aria-label="Retour en haut de page"
        >
          MP
        </button>

        {/* Navigation desktop */}
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul
            className={cn(
              'glass-strong flex items-center gap-1 rounded-full p-1.5 transition-shadow duration-500',
              scrolled && 'shadow-[0_18px_50px_-24px_var(--glow-strong)]',
            )}
          >
            {navItems.map(({ id, label, icon: Icon }) => {
              const isActive = activeSection === id
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => goToSection(id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium',
                      'transition-colors duration-300',
                      isActive ? 'text-primary-soft' : 'text-muted hover:text-ink',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        aria-hidden
                        transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                        className="absolute inset-0 rounded-full border border-[var(--c-line-strong)] bg-[color-mix(in_srgb,var(--c-primary)_14%,transparent)] shadow-[0_0_22px_-4px_var(--glow-strong)]"
                      />
                    )}
                    <Icon
                      size={17}
                      aria-hidden
                      className="relative shrink-0 transition-transform duration-300 group-hover:scale-110"
                    />
                    <span className="relative">{label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="glass-strong grid size-11 place-items-center rounded-full text-ink transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--c-line-strong)] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="grid place-items-center"
              >
                {menuOpen ? <X size={19} aria-hidden /> : <Menu size={19} aria-hidden />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 -z-10 bg-black/55 backdrop-blur-sm lg:hidden"
              aria-hidden
            />

            <motion.nav
              id="menu-mobile"
              aria-label="Navigation mobile"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="section-shell lg:hidden"
            >
              <ul className="glass-strong flex flex-col gap-1 rounded-3xl p-2">
                {navItems.map(({ id, label, icon: Icon }, index) => {
                  const isActive = activeSection === id
                  return (
                    <motion.li
                      key={id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index, duration: 0.25 }}
                    >
                      <button
                        type="button"
                        onClick={() => goToSection(id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors duration-300',
                          isActive
                            ? 'border border-[var(--c-line-strong)] bg-[color-mix(in_srgb,var(--c-primary)_14%,transparent)] text-primary-soft'
                            : 'border border-transparent text-muted hover:bg-surface hover:text-ink',
                        )}
                      >
                        <Icon size={18} aria-hidden className="shrink-0" />
                        {label}
                      </button>
                    </motion.li>
                  )
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
