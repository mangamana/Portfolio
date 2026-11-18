import type { Theme } from '@/hooks/useTheme'
import { StarField } from './StarField'

interface BackgroundProps {
  theme: Theme
}

/**
 * Décor de la page : halos violets, grille très fine et champ d'étoiles.
 * Les halos sont de simples dégradés CSS (aucun coût d'animation),
 * seul le champ d'étoiles est dessiné sur canvas.
 */
export function Background({ theme }: BackgroundProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      {/* Fond de base, pour que le canvas transparent ait toujours un support */}
      <div className="absolute inset-0 bg-canvas transition-colors duration-500" />

      {/* Grille technique, quasi imperceptible */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
        }}
      />

      {/* Halos */}
      <div className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,var(--glow-strong),transparent_65%)] blur-3xl" />
      <div className="absolute top-[45%] left-[-15%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,var(--glow-soft),transparent_65%)] blur-3xl" />
      <div className="absolute bottom-[-10%] left-1/2 h-[28rem] w-[38rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--glow-soft),transparent_70%)] blur-3xl" />

      <div className="absolute inset-0 opacity-55">
        <StarField theme={theme} />
      </div>
    </div>
  )
}
