import type { LucideIcon } from 'lucide-react'
import type { ProjectAccent } from '@/data/projects'
import { cn } from '@/lib/utils'

/**
 * Chaque projet a une illustration générée plutôt qu'une capture d'écran :
 * aucun visuel n'est inventé, et le rendu reste net à toutes les tailles.
 */
const ACCENT_GRADIENTS: Record<ProjectAccent, string> = {
  violet: 'from-[#CB9FDC]/18 via-[#723E64]/9 to-transparent',
  indigo: 'from-[#A88FD8]/17 via-[#4B2F6E]/9 to-transparent',
  fuchsia: 'from-[#EFA6C8]/17 via-[#A03A70]/9 to-transparent',
  cyan: 'from-[#9FCBDC]/16 via-[#2F6B7A]/8 to-transparent',
  amber: 'from-[#F0B79C]/16 via-[#B4603A]/8 to-transparent',
}

interface ProjectVisualProps {
  icon: LucideIcon
  accent: ProjectAccent
  /** Capture d'écran réelle ; remplace l'illustration quand elle est fournie. */
  image?: string | null
  className?: string
  size?: 'card' | 'modal' | 'spotlight'
}

export function ProjectVisual({
  icon: Icon,
  accent,
  image,
  className,
  size = 'card',
}: ProjectVisualProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'relative overflow-hidden border-line',
        size === 'card' && 'h-40 border-b',
        size === 'modal' && 'h-44 rounded-t-[var(--radius-card)] border-b sm:h-52',
        // En vedette : le visuel occupe toute la colonne, le filet passe à droite.
        size === 'spotlight' && 'h-52 border-b lg:h-full lg:min-h-[19rem] lg:border-r lg:border-b-0',
        className,
      )}
    >
      <div className={cn('absolute inset-0 bg-gradient-to-br', ACCENT_GRADIENTS[accent])} />

      {image ? (
        <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      ) : (
        <Illustration icon={Icon} size={size} />
      )}
    </div>
  )
}

function Illustration({ icon: Icon, size }: { icon: LucideIcon; size: 'card' | 'modal' | 'spotlight' }) {
  return (
    <>

      {/* Trame de points, évoque une grille de données */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(var(--c-line-strong) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          maskImage: 'radial-gradient(ellipse 70% 70% at 30% 20%, #000, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 30% 20%, #000, transparent 75%)',
        }}
      />

      {/* Lignes de connexion */}
      {/* En vedette, le tracé reste ancré en bas : l'étirer sur toute la
          hauteur de la carte le déformerait. */}
      <svg
        viewBox="0 0 320 160"
        preserveAspectRatio="none"
        className={cn(
          'absolute inset-x-0 w-full opacity-45',
          size === 'spotlight' ? 'bottom-0 h-44' : 'inset-y-0 h-full',
        )}
      >
        <g stroke="var(--c-primary-soft)" strokeWidth="1" strokeOpacity="0.5" fill="none">
          <path d="M-10 120 L70 78 L150 104 L230 52 L330 86" />
          <path d="M-10 150 L60 128 L140 142 L220 110 L330 132" strokeOpacity="0.25" />
        </g>
        <g fill="var(--c-primary-soft)" fillOpacity="0.7">
          <circle cx="70" cy="78" r="2.5" />
          <circle cx="150" cy="104" r="2.5" />
          <circle cx="230" cy="52" r="3" />
        </g>
      </svg>

      <div className="absolute inset-0 grid place-items-center">
        <span
          className={cn(
            'grid place-items-center rounded-2xl border border-[var(--c-line-strong)] bg-[color-mix(in_srgb,var(--c-elevated)_78%,transparent)] text-primary-soft shadow-[0_0_30px_-10px_var(--glow-strong)] backdrop-blur-sm',
            size === 'spotlight' ? 'size-[4.5rem] rounded-[1.4rem]' : 'size-14',
          )}
        >
          <Icon size={size === 'spotlight' ? 30 : 24} />
        </span>
      </div>
    </>
  )
}
