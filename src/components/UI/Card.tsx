import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  /** Ajoute l'élévation et la lueur violette au survol. */
  interactive?: boolean
  /**
   * Classes appliquées au conteneur interne — utile quand le contenu doit
   * lui-même être une grille ou occuper toute la hauteur de la carte.
   */
  contentClassName?: string
}

/**
 * Carte glassmorphism de base. Le halo est un pseudo-calque en `::before`
 * animé en opacité uniquement, pour rester fluide au survol.
 */
export function Card({ children, className, interactive = false, contentClassName }: CardProps) {
  return (
    <div
      className={cn(
        'glass relative overflow-hidden rounded-[var(--radius-card)]',
        'transition-[transform,border-color,box-shadow] duration-400 ease-out',
        interactive &&
          'hover:-translate-y-1 hover:border-[var(--c-line-strong)] hover:shadow-[0_24px_60px_-28px_var(--glow-strong)]',
        className,
      )}
    >
      {/* Dégradé de lumière très discret, révélé au survol */}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500',
          'bg-[radial-gradient(120%_80%_at_50%_0%,var(--glow-soft),transparent_70%)]',
          interactive && 'group-hover:opacity-100',
        )}
      />
      <div className={cn('relative', contentClassName)}>{children}</div>
    </div>
  )
}
