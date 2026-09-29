import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface SectionProps {
  id: string
  /** Titre lisible par les lecteurs d'écran, relié via aria-labelledby. */
  ariaLabel: string
  children: ReactNode
  className?: string
}

export function Section({ id, ariaLabel, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn('relative scroll-mt-28 py-20 sm:py-24 lg:py-28', className)}
    >
      <div className="section-shell">{children}</div>
    </section>
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      <motion.span
        variants={fadeInUp}
        className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.25em] text-primary-soft uppercase"
      >
        <span aria-hidden className="h-px w-8 bg-[var(--c-line-strong)]" />
        {eyebrow}
      </motion.span>

      <motion.h2
        variants={fadeInUp}
        className="text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeInUp}
          className={cn('max-w-2xl text-base leading-relaxed text-muted', align === 'center' && 'mx-auto')}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
