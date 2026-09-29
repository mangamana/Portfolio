import { motion } from 'framer-motion'
import { services } from '@/data/services'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'
import { Card } from '@/components/UI/Card'
import { Section, SectionHeading } from '@/components/UI/Section'

export function Services() {
  return (
    <Section id="services" ariaLabel="Ce que je peux réaliser">
      <SectionHeading
        eyebrow="Services"
        title="Ce que je peux réaliser"
        description="Ce que je sais faire aujourd’hui, à mon niveau d’étudiante — et sur quoi je continue de progresser."
      />

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 grid gap-5 sm:grid-cols-2"
      >
        {services.map(({ id, title, description, icon: Icon, stack }, index) => (
          <motion.li key={id} variants={fadeInUp} className="group">
            <Card interactive className="flex h-full flex-col gap-5 p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span
                  aria-hidden
                  className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line bg-surface text-primary-soft transition-[border-color,box-shadow,transform] duration-400 group-hover:-translate-y-0.5 group-hover:border-[var(--c-line-strong)] group-hover:shadow-[0_0_24px_-8px_var(--glow-strong)]"
                >
                  <Icon size={22} />
                </span>
                <span
                  aria-hidden
                  className="font-mono text-xs text-muted/50 tabular-nums transition-colors duration-300 group-hover:text-primary-soft"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
              </div>

              <ul className="mt-auto flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[0.7rem] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
