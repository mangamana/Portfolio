import { ArrowUpRight, ExternalLink, Lock, Sparkles } from 'lucide-react'
import type { Project } from '@/data/projects'
import { GithubIcon } from '@/components/UI/BrandIcons'
import { Card } from '@/components/UI/Card'
import { ProjectVisual } from './ProjectVisual'
import { getProjectDomain } from './projectMeta'

interface ProjectSpotlightProps {
  project: Project
  onOpen: (project: Project) => void
}

/** Fonctionnalités mises en avant avant le repli « +n ». */
const MAX_FEATURES = 5

/**
 * Carte « projet phare » : format large, pensé comme l'ouverture d'une étude
 * de cas (contexte → problème → réponse), là où la grille reste synthétique.
 */
export function ProjectSpotlight({ project, onOpen }: ProjectSpotlightProps) {
  const { name, summary, problem, solution, features, tech, status, github, demo, icon, accent } =
    project
  const visibleFeatures = features.slice(0, MAX_FEATURES)
  const hiddenFeatures = features.length - visibleFeatures.length

  return (
    <Card interactive className="group" contentClassName="grid lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
      <ProjectVisual icon={icon} accent={accent} size="spotlight" />

      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-line-strong)] bg-[color-mix(in_srgb,var(--c-primary)_14%,transparent)] px-3 py-1 font-mono text-[0.64rem] tracking-[0.18em] text-primary-soft uppercase">
            <Sparkles size={11} aria-hidden />
            Projet phare
          </span>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[0.64rem] tracking-[0.12em] text-muted">
            {getProjectDomain(project)}
          </span>
          {status && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[0.68rem] text-muted">
              <span aria-hidden className="size-1.5 rounded-full bg-[var(--c-primary)]" />
              En développement
            </span>
          )}
        </div>

        <div>
          <h3 className="font-display text-2xl font-semibold text-ink sm:text-[1.75rem]">
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`Voir le détail du projet ${name}`}
              className="text-left transition-colors duration-300 before:absolute before:inset-0 before:content-[''] group-hover:text-primary-soft"
            >
              {name}
            </button>
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {summary}
          </p>
        </div>

        {/* Problème → réponse : la lecture attendue d'une étude de cas */}
        {(problem || solution) && (
          <dl className="grid gap-4 border-y border-line py-5 sm:grid-cols-2">
            {problem && (
              <div>
                <dt className="font-mono text-[0.62rem] tracking-[0.18em] text-primary-soft uppercase">
                  Problème
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{problem}</dd>
              </div>
            )}
            {solution && (
              <div>
                <dt className="font-mono text-[0.62rem] tracking-[0.18em] text-primary-soft uppercase">
                  Réponse
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{solution}</dd>
              </div>
            )}
          </dl>
        )}

        {visibleFeatures.length > 0 && (
          <ul aria-label="Fonctionnalités clés" className="flex flex-wrap gap-x-4 gap-y-2">
            {visibleFeatures.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-xs text-muted">
                <span aria-hidden className="size-1 rounded-full bg-[var(--c-line-strong)]" />
                {feature}
              </li>
            ))}
            {hiddenFeatures > 0 && (
              <li className="text-xs text-muted/70">+{hiddenFeatures} autres</li>
            )}
          </ul>
        )}

        <ul aria-label="Technologies utilisées" className="flex flex-wrap gap-1.5">
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[0.68rem] text-muted"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-contrast shadow-[0_10px_34px_-12px_var(--glow-strong)] transition-transform duration-300 group-hover:-translate-y-0.5">
            Lire l’étude de cas
            <ArrowUpRight
              size={16}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>

          <span className="relative z-10 flex items-center gap-2">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Code source de ${name} sur GitHub`}
                className="grid size-9 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-300 hover:border-[var(--c-line-strong)] hover:text-ink"
              >
                <GithubIcon size={16} />
              </a>
            )}
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Démonstration de ${name}`}
                className="grid size-9 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-300 hover:border-[var(--c-line-strong)] hover:text-ink"
              >
                <ExternalLink size={16} aria-hidden />
              </a>
            )}
            {!github && !demo && (
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] text-muted/60">
                <Lock size={12} aria-hidden />
                Code non publié
              </span>
            )}
          </span>
        </div>
      </div>
    </Card>
  )
}
