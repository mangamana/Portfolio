import type { ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'
import { fadeInUp, viewportOnce } from '@/lib/motion'

interface RevealProps {
  children: ReactNode
  /** Décalage en secondes, pour échelonner une série d'éléments. */
  delay?: number
  variants?: Variants
  className?: string
}

/** Apparition au scroll, jouée une seule fois. */
export function Reveal({ children, delay = 0, variants = fadeInUp, className }: RevealProps) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
