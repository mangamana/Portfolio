import type { Project } from '@/data/projects'

/**
 * Domaine affiché sur les cartes. Il est *déduit* des technologies déclarées
 * dans `src/data/projects.ts` — rien n'est ajouté au contenu des projets.
 */
export type ProjectDomain =
  | 'IA & Data'
  | 'Système & Réseau'
  | 'Automatisation'
  | 'Application de bureau'
  | 'Application web'

const DOMAIN_RULES: Array<{ domain: ProjectDomain; tech: string[] }> = [
  { domain: 'IA & Data', tech: ['IA / Data', 'IA', 'Analyse de données'] },
  { domain: 'Système & Réseau', tech: ['Nagios', 'Debian', 'Réseau'] },
  { domain: 'Automatisation', tech: ['VBA', 'Excel'] },
  { domain: 'Application de bureau', tech: ['Application de bureau'] },
]

export function getProjectDomain(project: Project): ProjectDomain {
  for (const rule of DOMAIN_RULES) {
    if (rule.tech.some((item) => project.tech.includes(item))) return rule.domain
  }
  return 'Application web'
}

/** Numéro d'ordre affiché sur la carte, façon fiche de référence. */
export function formatIndex(index: number): string {
  return String(index + 1).padStart(2, '0')
}
