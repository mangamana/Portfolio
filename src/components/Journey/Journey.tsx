import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { academicWork, formation, type JourneyEntry } from '@/data/journey'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'
import { Badge } from '@/components/UI/Badge'
import { Card } from '@/components/UI/Card'
import { Section, SectionHeading } from '@/components/UI/Section'

function TimelineItem({ entry, isLast }: { entry: JourneyEntry; isLast: boolean }) {
  const { title, organisation, location, period, description, highlights, icon: Icon } = entry

  return (
    <motion.li variants={fadeInUp} className="group relative pl-12 sm:pl-16">
      {/* Trait vertical */}
      {!isLast && (
        <span
          aria-hidden
          className="absolute top-12 bottom-0 left-[1.1875rem] w-px bg-gradient-to-b from-[var(--c-line-strong)] to-transparent sm:left-[1.4375rem]"
        />
      )}

      {/* Pastille */}
      <span
        aria-hidden
        className="absolute top-1 left-0 grid size-10 place-items-center rounded-xl border border-line bg-surface-strong text-primary-soft transition-[border-color,box-shadow] duration-300 group-hover:border-[var(--c-line-strong)] group-hover:shadow-[0_0_20px_-6px_var(--glow-strong)] sm:size-12"
      >
        <Icon size={18} />
      </span>

      <Card interactive className="p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h4 className="font-display text-lg font-semibold text-ink">{title}</h4>
          {period ? (
            <Badge tone="accent">{period}</Badge>
          ) : (
            /* Aucune date n'est affichée tant qu'elle n'est pas renseignée dans src/data/journey.ts */
            null
          )}
        </div>

        {(organisation || location) && (
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-primary-soft">
            {organisation}
            {organisation && location && (
              <span aria-hidden className="text-muted">
                ·
              </span>
            )}
            {location && (
              <span className="inline-flex items-center gap-1 text-muted">
                <MapPin size={13} aria-hidden />
                {location}
              </span>
            )}
          </p>
        )}

        <p className="mt-4 text-sm leading-relaxed text-muted">{description}</p>

        {highlights.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[0.7rem] text-muted"
              >
                {highlight}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </motion.li>
  )
}

function Timeline({ title, entries }: { title: string; entries: JourneyEntry[] }) {
  return (
    <div>
      <motion.h3
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="font-display text-xl font-semibold text-ink sm:text-2xl"
      >
        {title}
      </motion.h3>

      <motion.ol
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-8 flex flex-col gap-8"
      >
        {entries.map((entry, index) => (
          <TimelineItem key={entry.id} entry={entry} isLast={index === entries.length - 1} />
        ))}
      </motion.ol>
    </div>
  )
}

export function Journey() {
  return (
    <Section id="parcours" ariaLabel="Parcours">
      <SectionHeading
        eyebrow="Parcours"
        title="Mon parcours"
        description="Ma formation et les travaux techniques qui l’accompagnent."
      />

      <div className="mt-12 flex flex-col gap-16">
        <Timeline title="Formation" entries={formation} />
        <Timeline title="Projets académiques et techniques" entries={academicWork} />
      </div>
    </Section>
  )
}
