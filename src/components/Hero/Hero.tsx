import { motion } from 'framer-motion'
import { ArrowRight, FileText, MapPin, Send, Sparkles } from 'lucide-react'
import { site } from '@/data/site'
import { projects } from '@/data/projects'
import { skillGroups } from '@/data/skills'
import { services } from '@/data/services'
import { fadeInUp, scaleIn, staggerContainer } from '@/lib/motion'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { scrollToSection } from '@/lib/utils'
import { Button, LinkButton } from '@/components/UI/Button'
import { DataConstellation } from './DataConstellation'

const KEY_STACK = ['Python', 'Django', 'React', 'SQL', 'Docker', 'Linux']

/** Chiffres dérivés du contenu réel du site — rien n'est inventé ici. */
const STATS = [
  { value: projects.length, label: 'projets menés' },
  { value: skillGroups.length, label: 'domaines techniques' },
  { value: services.length, label: 'services proposés' },
] as const

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <section
      id="home"
      aria-label="Présentation"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-28 lg:pb-20"
    >
      {/* Lueur d'ambiance propre au hero : adoucit le coin supérieur gauche */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-18%] left-[-12%] -z-10 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,var(--glow-soft),transparent_70%)] blur-3xl"
      />

      <div className="section-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start"
          >
            {/* Ligne d'en-tête : spécialité + localisation */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--c-line-strong)] bg-[color-mix(in_srgb,var(--c-primary)_12%,transparent)] px-4 py-1.5 font-mono text-[0.7rem] font-medium tracking-[0.22em] text-primary-soft">
                <Sparkles size={13} aria-hidden />
                {site.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.12em] text-muted">
                <MapPin size={12} aria-hidden />
                {site.location}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="mt-7 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[4.1rem]"
            >
              <span className="mb-3 block font-mono text-[0.72rem] font-normal tracking-[0.3em] text-muted uppercase">
                Bonjour, je suis
              </span>
              <motion.span
                className="block bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(105deg, var(--c-ink) 0%, var(--c-ink) 32%, var(--c-primary-soft) 50%, var(--c-ink) 68%, var(--c-ink) 100%)',
                  backgroundSize: '220% 100%',
                }}
                initial={{ backgroundPosition: '150% 0%' }}
                animate={
                  prefersReducedMotion
                    ? { backgroundPosition: '100% 0%' }
                    : { backgroundPosition: ['150% 0%', '-50% 0%'] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 5.5, ease: 'easeInOut', repeat: Infinity, repeatDelay: 3.5 }
                }
              >
                {site.name}
              </motion.span>
            </motion.h1>

            {/* Rôle, souligné par un filet d'accent */}
            <motion.p
              variants={fadeInUp}
              className="mt-6 flex items-center gap-3 font-display text-lg font-medium text-primary-soft sm:text-xl"
            >
              <span
                aria-hidden
                className="h-px w-8 shrink-0 bg-gradient-to-r from-[var(--c-primary)] to-transparent sm:w-12"
              />
              {site.tagline}
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[1.0625rem]"
            >
              {site.intro}
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="mt-4 max-w-xl border-l border-line pl-4 text-sm leading-relaxed text-muted/80 italic"
            >
              {site.personalNote}
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap items-center gap-3">
              <Button onClick={() => scrollToSection('projets')}>
                Découvrir mes projets
                <ArrowRight
                  size={17}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Button>

              <Button variant="secondary" onClick={() => scrollToSection('contact')}>
                <Send size={16} aria-hidden />
                Me contacter
              </Button>

              {site.cvUrl ? (
                <LinkButton href={site.cvUrl} external variant="ghost" size="sm">
                  <FileText size={15} aria-hidden />
                  <span className="underline decoration-[var(--c-line-strong)] underline-offset-4">
                    Voir mon CV
                  </span>
                </LinkButton>
              ) : (
                <span className="inline-flex items-center gap-2 px-1 text-sm text-muted/60">
                  <FileText size={15} aria-hidden />
                  {/* Placeholder : renseigne `cvUrl` dans src/data/site.ts */}
                  CV bientôt disponible
                </span>
              )}
            </motion.div>

            {/* Bandeau de bas de hero : chiffres réels + stack */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 w-full border-t border-line pt-6 sm:mt-12"
            >
              <dl className="flex flex-wrap items-baseline gap-x-8 gap-y-4 sm:gap-x-12">
                {STATS.map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-2">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-display text-2xl leading-none font-semibold text-ink tabular-nums">
                      {stat.value}
                    </dd>
                    <span
                      aria-hidden
                      className="max-w-[7rem] text-xs leading-tight text-muted sm:max-w-none"
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </dl>

              <ul
                aria-label="Technologies principales"
                className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.7rem] text-muted"
              >
                {KEY_STACK.map((tech, index) => (
                  <li key={tech} className="flex items-center gap-5">
                    {index > 0 && (
                      <span aria-hidden className="size-1 rounded-full bg-[var(--c-line-strong)]" />
                    )}
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2, duration: 0.8 }}
            className="order-first lg:order-none"
          >
            <DataConstellation />
          </motion.div>
        </div>
      </div>

      {/* Invite au défilement — masquée sur les écrans courts où elle chevaucherait le contenu */}
      <button
        type="button"
        onClick={() => scrollToSection('profil')}
        className="group absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors duration-300 hover:text-ink lg:flex"
      >
        <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase">Défiler</span>
        <span
          aria-hidden
          className="relative h-9 w-px overflow-hidden bg-[var(--c-line-strong)]"
        >
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-[var(--c-primary)]"
            animate={prefersReducedMotion ? undefined : { y: ['-100%', '300%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <span className="sr-only">Aller à la section Profil</span>
      </button>
    </section>
  )
}
