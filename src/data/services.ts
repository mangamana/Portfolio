import { Brain, Database, LayoutDashboard, MonitorCog, type LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  title: string
  description: string
  icon: LucideIcon
  stack: string[]
}

export const services: Service[] = [
  {
    id: 'web',
    title: 'Développement Web',
    description:
      'Création d’applications web modernes avec HTML, CSS, JavaScript, PHP et Django.',
    icon: MonitorCog,
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Django'],
  },
  {
    id: 'gestion',
    title: 'Applications de gestion',
    description:
      'Conception d’applications permettant de gérer des données, des utilisateurs, des stocks ou des processus métier.',
    icon: LayoutDashboard,
    stack: ['Django', 'PHP', 'JavaScript'],
  },
  {
    id: 'bdd',
    title: 'Bases de données',
    description:
      'Conception et manipulation de bases de données relationnelles avec SQL, MySQL et PostgreSQL.',
    icon: Database,
    stack: ['SQL', 'MySQL', 'PostgreSQL'],
  },
  {
    id: 'data-ia',
    title: 'Solutions Data & IA',
    description:
      'Exploration de solutions utilisant les données et l’intelligence artificielle pour répondre à des problématiques concrètes.',
    icon: Brain,
    stack: ['Python', 'Analyse de données', 'IA'],
  },
]
