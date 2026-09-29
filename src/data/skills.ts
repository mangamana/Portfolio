import {
  Brain,
  Code,
  Database,
  FileSpreadsheet,
  Layers,
  Server,
  type LucideIcon,
} from 'lucide-react'

export interface SkillGroup {
  id: string
  title: string
  description: string
  icon: LucideIcon
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programmation',
    title: 'Programmation',
    description: 'Les langages que j’utilise pour construire mes applications.',
    icon: Code,
    items: ['Python', 'PHP', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    description: 'Les outils qui structurent mes projets web.',
    icon: Layers,
    items: ['Django', 'React', 'Vite'],
  },
  {
    id: 'bases-de-donnees',
    title: 'Bases de données',
    description: 'Modélisation, requêtes et manipulation de données relationnelles.',
    icon: Database,
    items: ['MySQL', 'PostgreSQL', 'SQL'],
  },
  {
    id: 'systemes-outils',
    title: 'Systèmes & outils',
    description: 'Environnements, déploiement et supervision.',
    icon: Server,
    items: ['Linux / Debian', 'Git', 'Docker', 'Nagios', 'Virtualisation'],
  },
  {
    id: 'data-ia',
    title: 'Data & IA',
    description: 'Le cœur de ma formation : exploiter la donnée pour décider.',
    icon: Brain,
    items: ['Intelligence artificielle', 'Big Data', 'Analyse de données'],
  },
  {
    id: 'bureautique',
    title: 'Bureautique & automatisation',
    description: 'Automatiser les tâches répétitives et fiabiliser le suivi.',
    icon: FileSpreadsheet,
    items: ['Excel', 'VBA'],
  },
]
