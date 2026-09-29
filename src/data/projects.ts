import {
  Brain,
  Hospital,
  ListChecks,
  Package,
  RadioTower,
  ScrollText,
  Utensils,
  type LucideIcon,
} from 'lucide-react'

/**
 * Projets du portfolio.
 *
 * ⚠️ Règles de contenu :
 *  - `github` et `demo` restent à `null` tant qu'un vrai lien n'existe pas :
 *    aucune URL fictive n'est affichée.
 *  - `role` et `status` valent `null` quand l'information n'est pas connue ;
 *    la modale affiche alors « À compléter » plutôt qu'une invention.
 */

export type ProjectAccent = 'violet' | 'indigo' | 'fuchsia' | 'cyan' | 'amber'

export interface Project {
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
  featured: boolean
  icon: LucideIcon
  accent: ProjectAccent
}

export const projects: Project[] = [
  {
    id: 'impayai',
    name: 'IMpayAI',
    summary:
      'Solution intelligente destinée à aider les PME à mieux gérer leurs factures impayées, suivre leurs créances et anticiper les risques de retard de paiement.',
    context:
      'Projet orienté data et intelligence artificielle appliqué à la gestion financière des petites et moyennes entreprises.',
    problem:
      'Les PME manquent souvent d’outils pour suivre précisément leurs créances : les retards de paiement sont détectés tard et les relances se font au cas par cas.',
    solution:
      'Une application qui centralise clients, factures et paiements, met en évidence les retards, et explore une approche orientée IA pour analyser le comportement de paiement et anticiper les risques.',
    features: [
      'Gestion des clients',
      'Gestion des factures',
      'Suivi des créances',
      'Suivi des paiements',
      'Détection des retards',
      'Rappels de paiement',
      'Analyse du comportement de paiement',
      'Approche orientée IA',
    ],
    tech: ['Python', 'Django', 'React', 'PostgreSQL', 'Docker', 'IA / Data'],
    role: null,
    status: 'En développement — toutes les fonctionnalités ne sont pas encore finalisées.',
    github: null,
    demo: null,
    featured: true,
    icon: Brain,
    accent: 'violet',
  },
  {
    id: 'scolarite',
    name: 'Application de gestion de la scolarité',
    summary:
      'Application de gestion permettant de centraliser les informations relatives aux élèves, aux paiements et à la gestion de la scolarité.',
    context: 'Application de gestion web développée avec Python et Django.',
    problem:
      'Les informations sur les élèves et leurs paiements sont souvent réparties entre plusieurs supports, ce qui complique le suivi.',
    solution:
      'Une application unique qui regroupe les données des élèves, le suivi des paiements et la gestion courante de la scolarité.',
    features: [
      'Gestion des élèves',
      'Suivi des paiements',
      'Centralisation des informations de scolarité',
    ],
    tech: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'Base de données'],
    role: null,
    status: null,
    github: null,
    demo: null,
    featured: true,
    icon: ScrollText,
    accent: 'indigo',
  },
  {
    id: 'clinique',
    name: 'Application de gestion de clinique',
    summary:
      'Application développée en PHP pour faciliter la gestion des informations et des opérations d’une clinique.',
    context: 'Application web de gestion développée en PHP avec une base de données MySQL.',
    problem:
      'La gestion des informations et des opérations quotidiennes d’une clinique demande un outil structuré et fiable.',
    solution:
      'Une application web reliée à une base MySQL via PDO, qui organise les informations et les opérations de la clinique.',
    features: [
      'Gestion des informations',
      'Gestion des opérations de la clinique',
      'Accès aux données via PDO',
    ],
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'PDO'],
    role: null,
    status: null,
    github: null,
    demo: null,
    featured: true,
    icon: Hospital,
    accent: 'fuchsia',
  },
  {
    id: 'restaurant',
    name: 'Application de gestion de restaurant',
    summary: 'Application web permettant de gérer et présenter les informations d’un restaurant.',
    context: 'Application web front-end réalisée en JavaScript, HTML et CSS.',
    problem:
      'Un restaurant a besoin de présenter ses informations de façon claire et de les gérer simplement.',
    solution:
      'Une interface web qui affiche et organise les informations du restaurant côté navigateur.',
    features: ['Présentation des informations', 'Gestion des contenus du restaurant'],
    tech: ['JavaScript', 'HTML', 'CSS'],
    role: null,
    status: null,
    github: null,
    demo: null,
    featured: false,
    icon: Utensils,
    accent: 'amber',
  },
  {
    id: 'todo',
    name: 'Application To-Do',
    summary:
      'Application web de gestion de tâches avec stockage des données dans une base de données.',
    context: 'Application web PHP connectée à une base MySQL.',
    problem: 'Suivre ses tâches suppose de les conserver durablement, au-delà du navigateur.',
    solution:
      'Une application de gestion de tâches dont les données sont enregistrées dans une base MySQL.',
    features: ['Création de tâches', 'Suivi des tâches', 'Persistance en base de données'],
    tech: ['PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    role: null,
    status: null,
    github: null,
    demo: null,
    featured: false,
    icon: ListChecks,
    accent: 'cyan',
  },
  {
    id: 'stock',
    name: 'Application de gestion de stock',
    summary: 'Application Excel/VBA permettant de suivre les entrées et sorties de stock.',
    context: 'Automatisation bureautique réalisée sous Excel avec VBA.',
    problem: 'Le suivi manuel des entrées et sorties de stock est long et source d’erreurs.',
    solution:
      'Un classeur Excel piloté par des macros VBA qui enregistre et suit les mouvements de stock.',
    features: ['Suivi des entrées', 'Suivi des sorties', 'Automatisation via VBA'],
    tech: ['Excel', 'VBA'],
    role: null,
    status: null,
    github: null,
    demo: null,
    featured: false,
    icon: Package,
    accent: 'indigo',
  },
  {
    id: 'nagios',
    name: 'Supervision avec Nagios',
    summary:
      'Projet de supervision réalisé sur Debian permettant de surveiller des équipements et services.',
    context: 'Projet système et réseau mis en place sur un environnement Debian.',
    problem:
      'Une panne d’équipement ou de service passe inaperçue tant qu’aucune supervision n’est en place.',
    solution:
      'Une installation Nagios sur Debian configurée pour surveiller des équipements et des services du réseau.',
    features: [
      'Surveillance d’équipements',
      'Surveillance de services',
      'Configuration sous Debian',
    ],
    tech: ['Debian', 'Nagios', 'Linux', 'Réseau'],
    role: null,
    status: null,
    github: null,
    demo: null,
    featured: false,
    icon: RadioTower,
    accent: 'violet',
  },
]

/** Filtres proposés au-dessus de la grille de projets. */
export const projectFilters = [
  { id: 'tous', label: 'Tous' },
  { id: 'Python', label: 'Python' },
  { id: 'Django', label: 'Django' },
  { id: 'PHP', label: 'PHP' },
  { id: 'JavaScript', label: 'JavaScript' },
  { id: 'IA / Data', label: 'IA / Data' },
] as const
