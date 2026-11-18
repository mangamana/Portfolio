import { ArrowUpRight, ExternalLink } from 'lucide-react'
import type { Project } from '@/data/projects'
import { GithubIcon } from '@/components/UI/BrandIcons'
import { Card } from '@/components/UI/Card'
import { ProjectVisual } from './ProjectVisual'
import { formatIndex, getProjectDomain } from './projectMeta'

interface ProjectCardProps {
  project: Project
  index: number
  onOpen: (project: Project) => void
}

/** Nombre de technologies listées avant le repli « +n ». */
const MAX_TECH = 4

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const { name, summary, tech, status, github, demo, icon, accent, image } = project
  const titleId = `projet-${project.id}-titre`
  const visibleTech = tech.slice(0, MAX_TECH)
  const hiddenTech = tech.length - visibleTech.length

  return (
    <Card interactive className="group h-full" contentClassName="flex h-full flex-col">
      <div className="relative">
        <ProjectVisual icon={icon} accent={accent} image={image} />

        {/* Repères de fiche : numéro à gauche, domaine à droite */}
        <span className="absolute top-3 left-4 font-mono text-[0.68rem] tracking-[0.2em] text-muted/70">
          {formatIndex(index)}
        </span>
        <span className="absolute top-3 right-3 rounded-full border border-line bg-[color-mix(in_srgb,var(--c-elevated)_80%,transparent)] px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.12em] text-muted backdrop-blur-sm">
          {getProjectDomain(project)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 id={titleId} className="font-display text-lg leading-snug font-semibold text-ink">
            {/* La carte entière est cliquable via ce lien étiré. */}
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`Voir le détail du projet ${name}`}
              className="text-left transition-colors duration-300 before:absolute before:inset-0 before:content-[''] group-hover:text-primary-soft"
            >
              {name}
            </button>
          </h3>

          {status && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--c-line-strong)] bg-[color-mix(in_srgb,var(--c-primary)_14%,transparent)] px-2.5 py-1 text-[0.68rem] font-medium whitespace-nowrap text-primary-soft">
              <span aria-hidden className="size-1.5 rounded-full bg-[var(--c-primary)]" />
              En cours
            </span>
          )}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">{summary}</p>

        <ul aria-label="Technologies utilisées" className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[0.68rem] text-muted"
            >
              {item}
            </li>
          ))}
          {hiddenTech > 0 && (
            <li className="rounded-md px-1.5 py-1 font-mono text-[0.68rem] text-muted/70">
              +{hiddenTech}
            </li>
          )}
        </ul>

        {/* Pied de carte aligné sur toutes les cartes de la grille */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
            Étude de cas
            <ArrowUpRight
              size={15}
              aria-hidden
              className="text-primary-soft transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>

          <span className="relative z-10 flex items-center gap-1.5">
            {/* Les liens ne s'affichent que s'ils existent réellement. */}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Code source de ${name} sur GitHub`}
                className="grid size-8 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-300 hover:border-[var(--c-line-strong)] hover:text-ink"
              >
                <GithubIcon size={15} />
              </a>
            )}

            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Démonstration de ${name}`}
                className="grid size-8 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-300 hover:border-[var(--c-line-strong)] hover:text-ink"
              >
                <ExternalLink size={15} aria-hidden />
              </a>
            )}
          </span>
        </div>
      </div>
    </Card>
  )
}
