import { socialLinks } from '@/data/socials'
import { cn } from '@/lib/utils'

const rowClass =
  'flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 transition-[border-color,transform,box-shadow] duration-300'

export function SocialLinks() {
  return (
    <ul className="flex flex-col gap-3">
      {socialLinks.map(({ id, label, value, href, icon: Icon }) => {
        const content = (
          <>
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-strong text-primary-soft"
            >
              <Icon size={18} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-ink">{label}</span>
              <span
                className={cn('block truncate text-sm', href ? 'text-muted' : 'text-muted/60 italic')}
              >
                {value}
              </span>
            </span>
          </>
        )

        return (
          <li key={id}>
            {href ? (
              <a
                href={href}
                {...(id === 'email' ? {} : { target: '_blank', rel: 'noreferrer noopener' })}
                className={cn(
                  rowClass,
                  'hover:-translate-y-0.5 hover:border-[var(--c-line-strong)] hover:shadow-[0_14px_34px_-22px_var(--glow-strong)]',
                )}
              >
                {content}
              </a>
            ) : (
              /* Placeholder : renseigne le lien dans src/data/site.ts */
              <div className={cn(rowClass, 'border-dashed')} title="Lien à renseigner">
                {content}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
