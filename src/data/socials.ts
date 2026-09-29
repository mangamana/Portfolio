import type { ComponentType } from 'react'
import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/UI/BrandIcons'
import { site } from './site'

export interface SocialLink {
  id: string
  label: string
  /** Libellé affiché : soit la valeur réelle, soit un placeholder explicite. */
  value: string
  /** `null` tant que le lien n'est pas renseigné dans `site.ts` — rien n'est inventé. */
  href: string | null
  icon: ComponentType<{ size?: number; className?: string }>
}

function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '')
}

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    value: site.email ?? 'à renseigner',
    href: site.email ? `mailto:${site.email}` : null,
    icon: Mail,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: site.github ? stripProtocol(site.github) : 'à renseigner',
    href: site.github,
    icon: GithubIcon,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: site.linkedin ? stripProtocol(site.linkedin) : 'à renseigner',
    href: site.linkedin,
    icon: LinkedinIcon,
  },
]
