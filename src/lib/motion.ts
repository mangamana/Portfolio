import type { Transition, Variants } from 'framer-motion'

/** Courbe d'accélération commune : douce, sans rebond. */
export const easeOutSoft = [0.22, 1, 0.36, 1] as const

export const baseTransition: Transition = {
  duration: 0.6,
  ease: easeOutSoft,
}

/** Conteneur qui décale l'apparition de ses enfants. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

/** Apparition vers le haut — utilisée pour la majorité des blocs. */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: baseTransition },
}

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: baseTransition },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: baseTransition },
}

/** Réglage partagé de `whileInView` : une seule fois, un peu avant l'entrée. */
export const viewportOnce = { once: true, amount: 0.2, margin: '0px 0px -80px 0px' } as const
