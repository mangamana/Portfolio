import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projectFilters, projects, type Project } from '@/data/projects'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { Section, SectionHeading } from '@/components/UI/Section'
import { ProjectCard } from './ProjectCard'
import { ProjectSpotlight } from './ProjectSpotlight'
import { ProjectModal } from './ProjectModal'
import { getProjectDomain } from './projectMeta'

type FilterId = (typeof projectFilters)[number]['id']

/** Le projet phare ouvre la section ; les autres alimentent la grille. */
const spotlightProject = projects.find((project) => project.featured) ?? projects[0]

/** Répartition par domaine, calculée une fois à partir des données réelles. */
const DOMAIN_SUMMARY = Object.entries(
  projects.reduce<Record<string, number>>((acc, project) => {
    const domain = getProjectDomain(project)
    acc[domain] = (acc[domain] ?? 0) + 1
    return acc
  }, {}),
).sort((a, b) => b[1] - a[1])

function countForFilter(id: FilterId): number {
  if (id === 'tous') return projects.length
  return projects.filter((project) => project.tech.includes(id)).length
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('tous')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'tous') {
      // Le projet phare est déjà présenté au-dessus : on ne le répète pas.
      return projects.filter((project) => project.id !== spotlightProject.id)
    }
    return projects.filter((project) => project.tech.includes(activeFilter))
  }, [activeFilter])

  const matchCount =
    activeFilter === 'tous' ? projects.length : visibleProjects.length
  const closeModal = useCallback(() => setSelectedProject(null), [])

  return (
    <Section id="projets" ariaLabel="Projets">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Réalisations"
          title="Projets"
          description="Des applications de gestion aux projets data et système : ce que j’ai construit, et comment."
        />

        {/* Répartition du portfolio, dérivée des technologies de chaque projet */}
        <motion.dl
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex shrink-0 flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
        >
          {DOMAIN_SUMMARY.map(([domain, count]) => (
            <div key={domain} className="flex items-baseline gap-2">
              <dt className="sr-only">{domain}</dt>
              <dd className="font-display text-xl leading-none font-semibold text-ink tabular-nums">
                {count}
              </dd>
              <span aria-hidden className="text-xs text-muted">
                {domain}
              </span>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Projet phare */}
      {activeFilter === 'tous' && (
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12"
        >
          <ProjectSpotlight project={spotlightProject} onOpen={setSelectedProject} />
        </motion.div>
      )}

      {/* Filtres par technologie */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 flex flex-wrap items-center justify-between gap-4"
      >
        <div
          role="group"
          aria-label="Filtrer les projets par technologie"
          className="flex flex-wrap gap-2"
        >
          {projectFilters.map(({ id, label }) => {
            const isActive = activeFilter === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveFilter(id)}
                aria-pressed={isActive}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5',
                  isActive
                    ? 'border-[var(--c-line-strong)] bg-[color-mix(in_srgb,var(--c-primary)_16%,transparent)] text-primary-soft'
                    : 'border-line bg-surface text-muted hover:text-ink',
                )}
              >
                {label}
                <span
                  aria-hidden
                  className={cn(
                    'font-mono text-[0.66rem] tabular-nums',
                    isActive ? 'text-primary-soft/70' : 'text-muted/60',
                  )}
                >
                  {countForFilter(id)}
                </span>
              </button>
            )
          })}
        </div>

        <p aria-live="polite" className="font-mono text-xs text-muted">
          {matchCount} projet{matchCount > 1 ? 's' : ''}
          {activeFilter !== 'tous' && ` · ${activeFilter}`}
        </p>
      </motion.div>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.li
              key={project.id}
              layout
              variants={fadeInUp}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <ProjectCard
                project={project}
                index={projects.indexOf(project)}
                onOpen={setSelectedProject}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visibleProjects.length === 0 && (
        <p className="mt-10 text-sm text-muted">Aucun projet ne correspond à ce filtre.</p>
      )}

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </Section>
  )
}
