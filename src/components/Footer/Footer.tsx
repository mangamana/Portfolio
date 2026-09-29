import { ArrowUpRight } from 'lucide-react'
import { navItems } from '@/data/navigation'
import { site } from '@/data/site'
import { socialLinks } from '@/data/socials'
import { cn, scrollToSection } from '@/lib/utils'

/** Calculé une fois au chargement du module : le rendu reste pur. */
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="section-shell py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-ink">{site.name}</p>
            <p className="mt-1 font-mono text-xs tracking-[0.22em] text-primary-soft uppercase">
              IA &amp; Big Data
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.tagline}</p>
          </div>

          <nav aria-label="Navigation du pied de page">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3 md:grid-cols-2">
              {navItems.map(({ id, label }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(id)}
                    className="text-sm text-muted transition-colors duration-300 hover:text-primary-soft"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-col gap-2">
            {socialLinks.map(({ id, label, href, icon: Icon }) =>
              href ? (
                <li key={id}>
                  <a
                    href={href}
                    {...(id === 'email' ? {} : { target: '_blank', rel: 'noreferrer noopener' })}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-primary-soft"
                  >
                    <Icon size={16} />
                    {label}
                    <ArrowUpRight
                      size={13}
                      aria-hidden
                      className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ) : (
                <li key={id}>
                  {/* Lien non renseigné : il reste visible mais n'est pas cliquable. */}
                  <span
                    className={cn('inline-flex items-center gap-2 text-sm text-muted/50 italic')}
                    title="Lien à renseigner dans src/data/site.ts"
                  >
                    <Icon size={16} />
                    {label}
                  </span>
                </li>
              ),
            )}
          </ul>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-xs text-muted">
          © {CURRENT_YEAR} {site.name}. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
