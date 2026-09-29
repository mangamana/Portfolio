import {
  GitBranch,
  History,
  House,
  Send,
  User,
  Zap,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  /** id de la <section> correspondante dans le DOM */
  id: string
  label: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'profil', label: 'Profil', icon: User },
  { id: 'parcours', label: 'Parcours', icon: History },
  { id: 'services', label: 'Services', icon: Zap },
  { id: 'projets', label: 'Projets', icon: GitBranch },
  { id: 'contact', label: 'Contact', icon: Send },
]

export const sectionIds = navItems.map((item) => item.id)
