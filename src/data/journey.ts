import { Boxes, GraduationCap, Server, Wrench, type LucideIcon } from 'lucide-react'

export type JourneyCategory = 'formation' | 'projet'

export interface JourneyEntry {
  id: string
  category: JourneyCategory
  title: string
  /** Établissement, environnement ou cadre du travail. */
  organisation: string | null
  location: string | null
  /** Volontairement libre : aucune date n'est inventée. */
  period: string | null
  description: string
  highlights: string[]
  icon: LucideIcon
}

/**
 * ⚠️ Les périodes sont à `null` tant que les dates exactes ne sont pas fournies :
 * la timeline s'affiche sans date plutôt qu'avec une date inventée.
 */
export const formation: JourneyEntry[] = [
  {
    id: 'licence-ia-big-data',
    category: 'formation',
    title: 'Licence Intelligence Artificielle & Big Data',
    organisation: 'Collège de Paris Supérieur / Ascencia Keyce',
    location: 'Lomé, Togo',
    period: null,
    description:
      'Formation centrée sur l’intelligence artificielle, le Big Data et l’analyse de données, complétée par le développement logiciel, les bases de données et les systèmes informatiques.',
    highlights: [
      'Intelligence artificielle',
      'Big Data',
      'Analyse de données',
      'Développement logiciel',
      'Bases de données',
      'Systèmes & réseaux',
    ],
    icon: GraduationCap,
  },
]

export const academicWork: JourneyEntry[] = [
  {
    id: 'travaux-web',
    category: 'projet',
    title: 'Applications web et applications de gestion',
    organisation: null,
    location: null,
    period: null,
    description:
      'Conception d’applications de gestion couvrant la scolarité, une clinique, un restaurant et un gestionnaire de tâches, avec des back-ends Python/Django et PHP reliés à des bases de données relationnelles.',
    highlights: ['Django', 'PHP', 'MySQL', 'JavaScript'],
    icon: Wrench,
  },
  {
    id: 'travaux-data-ia',
    category: 'projet',
    title: 'Travaux orientés données et intelligence artificielle',
    organisation: null,
    location: null,
    period: null,
    description:
      'Projet IMpayAI : une solution pensée pour aider les PME à suivre leurs créances et anticiper les retards de paiement, en combinant une application de gestion et une approche orientée IA.',
    highlights: ['Python', 'Analyse de données', 'IA', 'PostgreSQL'],
    icon: Boxes,
  },
  {
    id: 'travaux-systemes',
    category: 'projet',
    title: 'Systèmes, réseaux et supervision',
    organisation: null,
    location: null,
    period: null,
    description:
      'Mise en place d’une supervision Nagios sur Debian pour surveiller des équipements et des services, avec un travail sur la virtualisation et les environnements Linux.',
    highlights: ['Debian', 'Nagios', 'Linux', 'Virtualisation'],
    icon: Server,
  },
]
