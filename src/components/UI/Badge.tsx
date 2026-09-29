import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: ReactNode
  /** `accent` met en avant un élément clé (statut, catégorie). */
  tone?: 'default' | 'accent'
  className?: string
}

export function Badge({ children, tone = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium',
        'transition-colors duration-300',
        tone === 'accent'
          ? 'border-[var(--c-line-strong)] bg-[color-mix(in_srgb,var(--c-primary)_16%,transparent)] text-primary-soft'
          : 'border-line bg-surface text-muted',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Petite étiquette technologique, volontairement plus dense que `Badge`. */
export function TechChip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[0.7rem] tracking-tight text-muted">
      {children}
    </span>
  )
}
