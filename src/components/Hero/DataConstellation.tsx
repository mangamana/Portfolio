import { motion } from 'framer-motion'
import { Brain, Database, Network, Terminal } from 'lucide-react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/** Nœuds du graphe, en coordonnées du viewBox 0→400. */
const NODES = [
  { id: 'n1', x: 200, y: 60, r: 5 },
  { id: 'n2', x: 320, y: 130, r: 4 },
  { id: 'n3', x: 335, y: 262, r: 6 },
  { id: 'n4', x: 200, y: 340, r: 4.5 },
  { id: 'n5', x: 66, y: 262, r: 5.5 },
  { id: 'n6', x: 80, y: 130, r: 4 },
  { id: 'n7', x: 200, y: 200, r: 9 },
  { id: 'n8', x: 262, y: 176, r: 3 },
  { id: 'n9', x: 140, y: 236, r: 3 },
] as const

type NodeId = (typeof NODES)[number]['id']

const LINKS: Array<[NodeId, NodeId]> = [
  ['n1', 'n7'],
  ['n2', 'n7'],
  ['n3', 'n7'],
  ['n4', 'n7'],
  ['n5', 'n7'],
  ['n6', 'n7'],
  ['n1', 'n2'],
  ['n2', 'n3'],
  ['n3', 'n4'],
  ['n4', 'n5'],
  ['n5', 'n6'],
  ['n6', 'n1'],
  ['n8', 'n2'],
  ['n9', 'n5'],
]

const nodeById = new Map(NODES.map((node) => [node.id, node]))

/** Graduations de l'anneau extérieur : donne l'allure d'un cadran d'instrument. */
const TICKS = Array.from({ length: 48 }, (_, index) => index * (360 / 48))

/** Cartes flottantes autour du graphe : programmation, données, réseau. */
const FLOATING_CARDS = [
  {
    id: 'code',
    icon: Terminal,
    label: 'model.fit(X, y)',
    className: 'left-0 top-[12%] sm:-left-6',
    /** Décalage de la boucle de flottement, pour désynchroniser les cartes. */
    float: 0,
    /** Ordre d'apparition. */
    enter: 0.45,
  },
  {
    id: 'data',
    icon: Database,
    label: 'SELECT * FROM factures',
    className: 'right-0 top-[41%] sm:-right-8',
    float: 0.9,
    enter: 0.6,
  },
  {
    id: 'network',
    icon: Network,
    label: 'pipeline · données',
    className: 'bottom-[9%] left-[2%] sm:-left-4',
    float: 1.8,
    enter: 0.75,
  },
] as const

/**
 * Composition graphique du hero : un réseau de nœuds qui évoque à la fois
 * un graphe de données et une architecture de modèle, entouré de fragments
 * de code et de requêtes.
 */
export function DataConstellation() {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[27rem]">
      {/* Halo central, en deux couches pour un dégradé plus profond */}
      <div
        aria-hidden
        className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,var(--glow-strong),transparent_62%)] blur-3xl"
      />
      <div
        aria-hidden
        className="absolute inset-[26%] rounded-full bg-[radial-gradient(circle,var(--glow-strong),transparent_68%)] blur-2xl"
      />

      <svg
        viewBox="0 0 400 400"
        className="relative h-full w-full overflow-visible"
        role="img"
        aria-label="Illustration abstraite d'un réseau de données et de nœuds interconnectés"
      >
        <defs>
          <radialGradient id="core-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--c-primary-soft)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--c-primary)" stopOpacity="0.15" />
          </radialGradient>
          <linearGradient id="pulse-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--c-primary)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--c-primary-soft)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--c-primary)" stopOpacity="0" />
          </linearGradient>
          {/* Les liens s'estompent vers les bords : le regard reste sur le noyau */}
          <radialGradient id="link-fade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--c-primary)" stopOpacity="0.85" />
            <stop offset="65%" stopColor="var(--c-primary)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--c-primary)" stopOpacity="0.15" />
          </radialGradient>
          <filter id="node-glow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Anneau extérieur gradué, en rotation très lente */}
        <motion.g
          style={{ transformOrigin: '200px 200px' }}
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="200"
            cy="200"
            r="182"
            fill="none"
            stroke="var(--c-primary)"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          {TICKS.map((angle) => (
            <line
              key={angle}
              x1="200"
              y1="12"
              x2="200"
              y2={angle % 90 === 0 ? 26 : 19}
              stroke="var(--c-primary)"
              strokeOpacity={angle % 90 === 0 ? 0.5 : 0.22}
              strokeWidth="1.2"
              strokeLinecap="round"
              transform={`rotate(${angle} 200 200)`}
            />
          ))}
        </motion.g>

        {/* Anneaux intérieurs en rotation lente */}
        {[150, 118, 86].map((radius, index) => (
          <motion.circle
            key={radius}
            cx="200"
            cy="200"
            r={radius}
            fill="none"
            stroke="var(--c-primary)"
            strokeOpacity={0.3 - index * 0.05}
            strokeWidth="1"
            strokeDasharray={index === 1 ? '4 10' : '2 14'}
            style={{ transformOrigin: '200px 200px' }}
            animate={prefersReducedMotion ? undefined : { rotate: index % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 70 + index * 25, repeat: Infinity, ease: 'linear' }}
          />
        ))}

        {/* Satellite : un point qui parcourt l'anneau médian */}
        {!prefersReducedMotion && (
          <motion.g
            style={{ transformOrigin: '200px 200px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="200" cy="82" r="2.6" fill="var(--c-primary-soft)" filter="url(#node-glow)" />
          </motion.g>
        )}

        {/* Liens */}
        <g stroke="url(#link-fade)" strokeWidth="1.1">
          {LINKS.map(([from, to]) => {
            const a = nodeById.get(from)
            const b = nodeById.get(to)
            if (!a || !b) return null
            return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
          })}
        </g>

        {/* Impulsions parcourant deux trajets */}
        {!prefersReducedMotion &&
          [
            { d: 'M80 130 L200 200 L335 262', duration: 5.5, delay: 0 },
            { d: 'M200 60 L200 200 L200 340', duration: 6.5, delay: 1.6 },
            { d: 'M66 262 L200 200 L320 130', duration: 7.5, delay: 3.2 },
          ].map((pulse) => (
            <motion.path
              key={pulse.d}
              d={pulse.d}
              fill="none"
              stroke="url(#pulse-gradient)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="40 320"
              initial={{ strokeDashoffset: 360 }}
              animate={{ strokeDashoffset: -40 }}
              transition={{
                duration: pulse.duration,
                delay: pulse.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}

        {/* Nœuds */}
        {NODES.map((node, index) => (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill={node.id === 'n7' ? 'url(#core-gradient)' : 'var(--c-primary-soft)'}
            filter={node.r >= 4.5 ? 'url(#node-glow)' : undefined}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: node.id === 'n7' ? 1 : 0.9, scale: 1 }}
            transition={{ delay: 0.15 + index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          />
        ))}

        {/* Pulsations du nœud central, décalées pour former deux ondes */}
        {!prefersReducedMotion &&
          [0, 1.5].map((delay) => (
            <motion.circle
              key={delay}
              cx="200"
              cy="200"
              r="9"
              fill="none"
              stroke="var(--c-primary-soft)"
              strokeWidth="1.5"
              style={{ transformOrigin: '200px 200px' }}
              animate={{ scale: [1, 2.8], opacity: [0.75, 0] }}
              transition={{ duration: 3, delay, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}
      </svg>

      {/* Noyau : icône centrale */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-1/2 left-1/2 grid size-[4.25rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[1.4rem] border border-[var(--c-line-strong)] bg-[color-mix(in_srgb,var(--c-elevated)_88%,transparent)] text-primary-soft shadow-[0_0_0_1px_var(--c-line),0_18px_50px_-10px_var(--glow-strong)] backdrop-blur-sm"
      >
        <Brain size={28} />
      </motion.div>

      {/* Cartes flottantes : l'apparition est séparée de la boucle de flottement */}
      {FLOATING_CARDS.map(({ id, icon: Icon, label, className, float, enter }) => (
        <motion.div
          key={id}
          aria-hidden
          className={`absolute ${className}`}
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: enter, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="glass-strong flex items-center gap-2 rounded-xl px-3 py-2 font-mono text-[0.68rem] whitespace-nowrap text-muted shadow-[0_18px_40px_-22px_var(--glow-strong)]"
            animate={prefersReducedMotion ? undefined : { y: [0, -9, 0] }}
            transition={{ duration: 6, delay: float, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icon size={13} className="shrink-0 text-primary-soft" />
            {label}
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
