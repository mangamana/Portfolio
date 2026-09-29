import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { site } from '@/data/site'
import { traits } from '@/data/traits'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'
import { Card } from '@/components/UI/Card'
import { Section, SectionHeading } from '@/components/UI/Section'
import { Skills } from '@/components/Skills/Skills'

export function Profile() {
  return (
    <Section id="profil" ariaLabel="Profil">
      <SectionHeading
        eyebrow="À propos"
        title="Profil"
        description="Qui je suis, ce qui m’anime et la façon dont j’aborde un projet technique."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-6"
        >
          <motion.div variants={fadeInUp}>
            <Card className="p-7 sm:p-9">
              <p className="text-base leading-relaxed text-ink sm:text-lg">
                Je suis étudiante en Licence IA &amp; Big Data, avec un intérêt particulier pour le
                développement logiciel, les bases de données, l’analyse de données et
                l’intelligence artificielle.
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted">
                Mon objectif est de continuer à développer mes compétences techniques en travaillant
                sur des projets concrets et utiles, tout en approfondissant mes connaissances dans
                les domaines de la donnée et de l’intelligence artificielle.
              </p>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp} className="grid gap-4 sm:grid-cols-2">
            <Card className="flex items-start gap-4 p-6">
              <span
                aria-hidden
                className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-primary-soft"
              >
                <GraduationCap size={20} />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-ink">Formation actuelle</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{site.role}</p>
              </div>
            </Card>

            <Card className="flex items-start gap-4 p-6">
              <span
                aria-hidden
                className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-primary-soft"
              >
                <MapPin size={20} />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-ink">Basée à</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{site.location}</p>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* Ce qui me caractérise */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-4"
        >
          <motion.h3
            variants={fadeInUp}
            className="flex items-center gap-2 font-display text-lg font-semibold text-ink"
          >
            <Sparkles size={17} aria-hidden className="text-primary-soft" />
            Ce qui me caractérise
          </motion.h3>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {traits.map(({ id, title, description, icon: Icon }) => (
              <motion.li key={id} variants={fadeInUp} className="group">
                <Card interactive className="h-full p-5">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-primary-soft transition-colors duration-300 group-hover:border-[var(--c-line-strong)]"
                    >
                      <Icon size={17} />
                    </span>
                    <p className="font-display text-sm font-semibold text-ink">{title}</p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
                </Card>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      <Skills />
    </Section>
  )
}
