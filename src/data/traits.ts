import { HeartHandshake, Repeat, Search, Target, type LucideIcon } from 'lucide-react'

export interface Trait {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export const traits: Trait[] = [
  {
    id: 'curiosite',
    title: 'Curiosité',
    description:
      'J’aime comprendre comment les choses fonctionnent et explorer de nouveaux outils avant d’en avoir besoin.',
    icon: Search,
  },
  {
    id: 'equipe',
    title: 'Esprit d’équipe',
    description:
      'Je progresse plus vite en échangeant : partager une idée, confronter une approche, avancer ensemble.',
    icon: HeartHandshake,
  },
  {
    id: 'perseverance',
    title: 'Persévérance',
    description:
      'Un bug ou un problème complexe ne me décourage pas : je décompose jusqu’à trouver la cause réelle.',
    icon: Target,
  },
  {
    id: 'apprentissage',
    title: 'Apprentissage continu',
    description:
      'La donnée et l’IA évoluent vite. J’apprends en continu, surtout à travers des projets concrets.',
    icon: Repeat,
  },
]
