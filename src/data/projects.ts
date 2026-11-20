import {
  Bot,
  Brain,
  Cloud,
  Code,
  Database,
  Globe,
  Hospital,
  Layers,
  ListChecks,
  Package,
  RadioTower,
  Rocket,
  ScrollText,
  Server,
  ShoppingCart,
  Smartphone,
  Utensils,
  type LucideIcon,
} from 'lucide-react'
import rawProjects from './projects.json'

/**
 * Projets du portfolio.
 *
 * Le contenu vit dans `projects.json`. Il se modifie via l'interface
 * d'administration (`npm run dev`, puis http://localhost:5173/admin).
 *
 * ⚠️ Règles de contenu :
 *  - `github` et `demo` restent à `null` tant qu'un vrai lien n'existe pas :
 *    aucune URL fictive n'est affichée.
 *  - `role` et `status` valent `null` quand l'information n'est pas connue ;
 *    la modale affiche alors « À compléter » plutôt qu'une invention.
 */

export type ProjectAccent = 'violet' | 'indigo' | 'fuchsia' | 'cyan' | 'amber'

/** Icônes sélectionnables dans l'admin (clé = nom stocké dans le JSON). */
export const projectIcons = {
  Brain,
  Bot,
  Cloud,
  Code,
  Database,
  Globe,
  Hospital,
  Layers,
  ListChecks,
  Package,
  RadioTower,
  Rocket,
  ScrollText,
  Server,
  ShoppingCart,
  Smartphone,
  Utensils,
} satisfies Record<string, LucideIcon>

export type ProjectIconName = keyof typeof projectIcons

export const projectAccents: ProjectAccent[] = ['violet', 'indigo', 'fuchsia', 'cyan', 'amber']

/** Forme brute d'un projet, telle qu'enregistrée dans `projects.json`. */
export interface ProjectData {
  id: string
  name: string
  /** Phrase courte affichée sur la carte. */
  summary: string
  /** Cadre du projet (affiché dans la modale). */
  context: string | null
  /** Problème adressé. */
  problem: string | null
  /** Réponse apportée. */
  solution: string | null
  features: string[]
  tech: string[]
  /** Rôle tenu sur le projet — `null` si non précisé. */
  role: string | null
  /** État d'avancement — `null` si non précisé. */
  status: string | null
  github: string | null
  demo: string | null
  icon: ProjectIconName
  accent: ProjectAccent
  /** Chemin d'une capture d'écran (ex. `/projects/impayai.png`) — `null` sinon. */
  image: string | null
  /** Captures supplémentaires, affichées dans la modale du projet. */
  gallery: string[]
}

export interface Project extends Omit<ProjectData, 'icon'> {
  icon: LucideIcon
}

export const projects: Project[] = (rawProjects as ProjectData[]).map((project) => ({
  ...project,
  gallery: project.gallery ?? [],
  icon: projectIcons[project.icon] ?? Code,
}))

/** Filtres proposés au-dessus de la grille de projets. */
export const projectFilters = [
  { id: 'tous', label: 'Tous' },
  { id: 'Python', label: 'Python' },
  { id: 'IA / Data', label: 'IA / Data' },
  { id: 'Excel', label: 'Excel / VBA' },
] as const
