import { motion } from 'framer-motion'
import { skillGroups } from '@/data/skills'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'
import { Card } from '@/components/UI/Card'

/**
 * Compétences techniques — volontairement sans pourcentage :
 * une barre « Python 95 % » ne veut rien dire, la liste des outils réellement
 * pratiqués est plus honnête et plus lisible pour un recruteur.
 */
export function Skills() {
  return (
    <div id="competences" className="mt-20 scroll-mt-28 sm:mt-24">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-col gap-3"
      >
        <motion.span
          variants={fadeInUp}
          className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.25em] text-primary-soft uppercase"
        >
          <span aria-hidden className="h-px w-8 bg-[var(--c-line-strong)]" />
          Stack
        </motion.span>
        <motion.h3 variants={fadeInUp} className="text-2xl sm:text-3xl">
          Compétences techniques
        </motion.h3>
        <motion.p variants={fadeInUp} className="max-w-2xl text-base leading-relaxed text-muted">
          Les langages, frameworks et outils que j’utilise au fil de ma formation et de mes projets.
        </motion.p>
      </motion.div>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map(({ id, title, description, icon: Icon, items }) => (
          <motion.li key={id} variants={fadeInUp} className="group">
            <Card interactive className="flex h-full flex-col gap-4 p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-primary-soft transition-[border-color,box-shadow] duration-300 group-hover:border-[var(--c-line-strong)] group-hover:shadow-[0_0_18px_-6px_var(--glow-strong)]"
                >
                  <Icon size={18} />
                </span>
                <h4 className="font-display text-base font-semibold text-ink">{title}</h4>
              </div>

              <p className="text-sm leading-relaxed text-muted">{description}</p>

              <ul className="mt-auto flex flex-wrap gap-2 pt-1">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[0.7rem] text-muted transition-colors duration-300 group-hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}
